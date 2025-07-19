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

export const createTestPeerConnection = () => {
  const pc = new RTCPeerConnection();
  
  // Add event listeners for debugging
  pc.onconnectionstatechange = () => {
    console.log('Test PC - Connection state changed:', pc.connectionState);
  };
  
  pc.oniceconnectionstatechange = () => {
    console.log('Test PC - ICE connection state:', pc.iceConnectionState);
  };
  
  pc.onicegatheringstatechange = () => {
    console.log('Test PC - ICE gathering state:', pc.iceGatheringState);
  };
  
  pc.onsignalingstatechange = () => {
    console.log('Test PC - Signaling state:', pc.signalingState);
  };
  
  return pc;
}; 

export const testBackendWebRTCEndpoint = async (backendUrl: string) => {
  try {
    console.log('Testing backend WebRTC endpoint...');
    
    // Test basic connectivity
    const healthResponse = await fetch(`${backendUrl}/api/v1/healthy`, {
      method: 'GET',
      signal: AbortSignal.timeout(5000)
    });
    
    console.log('Health check response:', {
      status: healthResponse.status,
      ok: healthResponse.ok
    });
    
    // Test WebRTC endpoint with a simple request
    const testOffer = {
      sdp: 'v=0\r\no=- 1234567890 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\na=group:BUNDLE 0\r\na=msid-semantic: WMS\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\nc=IN IP4 0.0.0.0\r\na=ice-ufrag:test\r\na=ice-pwd:test\r\na=ice-options:trickle\r\na=fingerprint:sha-256 test\r\na=setup:actpass\r\na=mid:0\r\na=sctp-port:5000\r\na=max-message-size:262144\r\n',
      type: 'offer',
      webrtc_id: 'test-connection'
    };
    
    const webrtcResponse = await fetch(`${backendUrl}/webrtc/offer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testOffer),
      signal: AbortSignal.timeout(10000)
    });
    
    console.log('WebRTC endpoint test response:', {
      status: webrtcResponse.status,
      ok: webrtcResponse.ok,
      statusText: webrtcResponse.statusText
    });
    
    if (webrtcResponse.ok) {
      const responseData = await webrtcResponse.json();
      console.log('WebRTC endpoint response data:', responseData);
      return {
        success: true,
        healthCheck: healthResponse.ok,
        webrtcEndpoint: webrtcResponse.ok,
        responseData
      };
    } else {
      const errorText = await webrtcResponse.text();
      console.error('WebRTC endpoint error:', errorText);
      return {
        success: false,
        healthCheck: healthResponse.ok,
        webrtcEndpoint: false,
        error: errorText
      };
    }
    
  } catch (error) {
    console.error('Backend WebRTC endpoint test failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}; 

export const testTurnServerConnectivity = async () => {
  try {
    console.log('=== Testing TURN Server Connectivity ===');
    
    // Generate TURN credentials from backend
    console.log('Generating TURN credentials from backend...');
    const credentials = await generateTurnCredentials(900);
    console.log('TURN credentials generated:', credentials);
    
    // Create test peer connection with TURN servers
    const pc = new RTCPeerConnection({
      iceServers: credentials.iceServers
    });
    
    // Add event listeners for debugging
    pc.oniceconnectionstatechange = () => {
      console.log('TURN Test - ICE connection state:', pc.iceConnectionState);
    };
    
    pc.onicegatheringstatechange = () => {
      console.log('TURN Test - ICE gathering state:', pc.iceGatheringState);
    };
    
    pc.onconnectionstatechange = () => {
      console.log('TURN Test - Connection state:', pc.connectionState);
    };
    
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        console.log('TURN Test - ICE candidate:', {
          type: event.candidate.type,
          protocol: event.candidate.protocol,
          address: event.candidate.address,
          port: event.candidate.port
        });
      }
    };
    
    // Create a data channel to trigger ICE gathering
    const dataChannel = pc.createDataChannel('test');
    
    dataChannel.onopen = () => {
      console.log('TURN Test - Data channel opened successfully');
    };
    
    dataChannel.onclose = () => {
      console.log('TURN Test - Data channel closed');
    };
    
    dataChannel.onerror = (error) => {
      console.error('TURN Test - Data channel error:', error);
    };
    
    // Create offer to start ICE gathering
    console.log('Creating offer to test TURN connectivity...');
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    
    // Monitor the connection for a period
    const testDuration = 30000; // 30 seconds
    const startTime = Date.now();
    
    const monitorInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      console.log(`TURN Test - Status at ${elapsed}ms:`, {
        iceConnectionState: pc.iceConnectionState,
        iceGatheringState: pc.iceGatheringState,
        connectionState: pc.connectionState,
        dataChannelState: dataChannel.readyState
      });
      
      // Check if we have any ICE candidates
      if (pc.iceGatheringState === 'complete') {
        console.log('TURN Test - ICE gathering completed');
      }
      
      // Check if connection is established
      if (pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed') {
        console.log('TURN Test - ICE connection established successfully');
        clearInterval(monitorInterval);
        clearTimeout(testTimeout);
        
        // Clean up
        setTimeout(() => {
          pc.close();
          console.log('TURN Test - Connection closed');
        }, 2000);
      }
    }, 2000);
    
    // Timeout the test
    const testTimeout = setTimeout(() => {
      clearInterval(monitorInterval);
      console.log('TURN Test - Test completed (timeout)');
      console.log('Final TURN Test Results:', {
        iceConnectionState: pc.iceConnectionState,
        iceGatheringState: pc.iceGatheringState,
        connectionState: pc.connectionState,
        dataChannelState: dataChannel.readyState
      });
      
      pc.close();
    }, testDuration);
    
    return {
      success: true,
      credentials: credentials,
      message: 'TURN server test started - check console for results'
    };
    
  } catch (error) {
    console.error('TURN server test failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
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