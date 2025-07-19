// WebRTC Debug Utilities

import { generateTurnCredentials } from '@/services/v1/portfolio-agent/routes';
import { BACKEND_CONFIG } from '@/services/v1/common/backend';

export const checkWebRTCSupport = () => {
  const support = {
    RTCPeerConnection: typeof RTCPeerConnection !== 'undefined',
    RTCDataChannel: typeof RTCDataChannel !== 'undefined',
    getUserMedia: typeof navigator.mediaDevices?.getUserMedia !== 'undefined',
    WebRTC: typeof RTCPeerConnection !== 'undefined' && typeof RTCDataChannel !== 'undefined'
  };

  console.log('WebRTC Support Check:', support);
  return support;
};

export const testNetworkConnectivity = async (backendUrl: string) => {
  try {
    const start = Date.now();
    const response = await fetch(`${backendUrl}/api/v1/healthy`, {
      method: 'GET',
      signal: AbortSignal.timeout(10000)
    });
    const end = Date.now();
    
    console.log('Network Test Results:', {
      status: response.status,
      ok: response.ok,
      latency: `${end - start}ms`,
      url: backendUrl
    });
    
    return {
      success: response.ok,
      latency: end - start,
      status: response.status
    };
  } catch (error) {
    console.error('Network connectivity test failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

export const logConnectionDetails = (pc: RTCPeerConnection, dataChannel?: RTCDataChannel) => {
  console.log('=== WebRTC Connection Details ===');
  console.log('Connection State:', pc.connectionState);
  console.log('ICE Connection State:', pc.iceConnectionState);
  console.log('ICE Gathering State:', pc.iceGatheringState);
  console.log('Signaling State:', pc.signalingState);
  
  if (dataChannel) {
    console.log('Data Channel State:', dataChannel.readyState);
    console.log('Data Channel Buffered Amount:', dataChannel.bufferedAmount);
  }
  
  // Log local and remote descriptions
  if (pc.localDescription) {
    console.log('Local Description Type:', pc.localDescription.type);
    console.log('Local Description SDP Length:', pc.localDescription.sdp?.length || 0);
  }
  
  if (pc.remoteDescription) {
    console.log('Remote Description Type:', pc.remoteDescription.type);
    console.log('Remote Description SDP Length:', pc.remoteDescription.sdp?.length || 0);
  }
  
  console.log('================================');
};

export const generateTurnServerConfig = async () => {
  try {
    console.log('Generating TURN server credentials from backend...');
    const response = await generateTurnCredentials(900); // 15 minutes TTL
    console.log('TURN server credentials received:', response);
    return response.iceServers;
    
  } catch (error) {
    console.error('Failed to generate TURN server config from backend:', error);
    // Fallback to basic STUN servers
    return [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ];
  }
}; 