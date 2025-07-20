import { useState, useEffect, useRef, useCallback } from 'react';
import { BACKEND_CONFIG } from '@/services/v1/common/backend';
import { generateTurnServerConfig } from '@/utils/webrtc-debug';

type ConversationState = 'idle' | 'listening' | 'processing' | 'speaking' | 'connecting' | 'error';

interface Message {
  id: string;
  type: 'user' | 'agent';
  text: string;
  timestamp: Date;
}

interface WebRTCMessage {
  type: 'send_input' | 'fetch_output' | 'stopword' | 'error' | 'warning' | 'log';
  data: string | object;
}

interface UseChatReturn {
  // State
  conversationState: ConversationState;
  messages: Message[];
  isConnected: boolean;
  hasPermission: boolean | null;
  error: string | null;
  
  // Actions
  startListening: () => Promise<void>;
  stopListening: () => void;
  sendMessage: (text: string) => void;
  clearConversation: () => void;
  requestPermission: () => Promise<void>;
  disconnect: () => void;
  debugConnectionStatus: () => void;
}

export const useChat = (
  backendUrl: string = BACKEND_CONFIG.BASE_URL,
  audioElementRef?: React.RefObject<HTMLAudioElement>
): UseChatReturn => {
  const [conversationState, setConversationState] = useState<ConversationState>('idle');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const dataChannelRef = useRef<RTCDataChannel | null>(null);
  const webrtcIdRef = useRef<string>('');
  const pendingIceCandidatesRef = useRef<RTCIceCandidate[]>([]);
  const remoteDescriptionSetRef = useRef<boolean>(false);
  const wasListeningRef = useRef<boolean>(false);

  // Check microphone permission on mount
  useEffect(() => {
    checkMicrophonePermission();
    return () => {
      disconnect();
    };
  }, []);

  const checkMicrophonePermission = async () => {
    try {
      const result = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      setHasPermission(result.state === 'granted');
      
      result.addEventListener('change', () => {
        setHasPermission(result.state === 'granted');
      });
    } catch (error) {
      console.log('Permission API not supported');
      setHasPermission(null);
    }
  };

  const requestPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasPermission(true);
      setError(null);
    } catch (error) {
      console.error('Microphone permission denied:', error);
      setHasPermission(false);
      setError('Microphone permission denied');
    }
  };

  const setupWebRTC = useCallback(async (): Promise<void> => {
    let connectionTimeout: NodeJS.Timeout;
    let sessionTimeout: NodeJS.Timeout;
    
    try {
      setConversationState('connecting');
      setError(null);
      
      // Check network connectivity first
      try {
        const networkTest = await fetch(`${backendUrl}${BACKEND_CONFIG.HEALTH_ENDPOINT}`, {
          method: 'GET',
          signal: AbortSignal.timeout(5000) // 5 second timeout
        });
        if (!networkTest.ok) {
          throw new Error(`Backend health check failed: ${networkTest.status}`);
        }
        console.log('Network connectivity confirmed');
      } catch (error) {
        console.error('Network connectivity issue:', error);
        setError('Cannot reach server - please check your internet connection');
        setConversationState('error');
        return;
      }
      
      // Add timeout for connection setup
      connectionTimeout = setTimeout(() => {
        if (conversationState === 'connecting') {
          console.error('WebRTC connection timeout');
          setError('Connection timeout - please try again');
          setConversationState('error');
          disconnect();
        }
      }, 30000); // 30 second timeout

      // Add session timeout to match FastRTC session time limit (900 seconds = 15 minutes)
      sessionTimeout = setTimeout(() => {
        console.log('Session time limit reached (15 minutes)');
        setError('Session time limit reached - please reconnect');
        setConversationState('error');
        disconnect();
      }, 900000); // 15 minutes

      // Create peer connection
      const iceServers = await generateTurnServerConfig();
      console.log('Using ICE servers:', iceServers);
      
      const pc = new RTCPeerConnection({ iceServers });
      peerConnectionRef.current = pc;

      // Monitor connection state changes
      pc.onconnectionstatechange = () => {
        console.log('Connection state changed:', pc.connectionState);
        if (pc.connectionState === 'failed') {
          console.error('WebRTC connection failed');
          setError('Connection failed - please try again');
          setConversationState('error');
          disconnect();
        }
      };

      // Monitor ICE connection state
      pc.oniceconnectionstatechange = () => {
        console.log('ICE connection state:', pc.iceConnectionState);
        if (pc.iceConnectionState === 'failed') {
          console.error('ICE connection failed');
          setError('Network connection failed - please check your internet connection');
          setConversationState('error');
        }
      };

      // Monitor ICE gathering state
      pc.onicegatheringstatechange = () => {
        // Log only when gathering is complete
        if (pc.iceGatheringState === 'complete') {
          console.log('ICE gathering completed');
        }
      };

      // Monitor signaling state
      pc.onsignalingstatechange = () => {
        // Log only when signaling is stable
        if (pc.signalingState === 'stable') {
          console.log('Signaling stable');
        }
      };

      // Get audio stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Add audio tracks to peer connection
      stream.getTracks().forEach((track) => {
        pc.addTrack(track, stream);
      });

      // Create data channel
      const dataChannel = pc.createDataChannel("text");
      dataChannelRef.current = dataChannel;

      // Handle incoming messages
      dataChannel.onmessage = (event) => {
        try {
          const message: WebRTCMessage = JSON.parse(event.data);
          handleServerMessage(message);
        } catch (error) {
          console.error('Error parsing server message:', error);
        }
      };

      // Add data channel timeout
      const dataChannelTimeout = setTimeout(() => {
        if (dataChannel.readyState !== 'open') {
          console.error('Data channel failed to open within timeout');
          console.error('Current data channel state:', dataChannel.readyState);
          console.error('Current ICE connection state:', pc.iceConnectionState);
          console.error('Current connection state:', pc.connectionState);
          console.error('Current signaling state:', pc.signalingState);
          setError('Data channel timeout - connection may be blocked by firewall or network issues');
          setConversationState('error');
          disconnect();
        }
      }, 30000); // Extended to 30 seconds for slower networks

      // Clear data channel timeout when it opens
      dataChannel.onopen = () => {
        console.log('Data channel opened');
        clearTimeout(dataChannelTimeout);
        clearTimeout(connectionTimeout);
        // Don't clear sessionTimeout - let it run for the full 15 minutes
        setIsConnected(true);
        setConversationState('idle');
      };

      dataChannel.onclose = () => {
        console.log('Data channel closed');
        setIsConnected(false);
        setConversationState('idle');
      };

      dataChannel.onerror = (error) => {
        console.error('Data channel error:', error);
        setError('Data channel error - please try again');
        setConversationState('error');
      };

      // Handle incoming audio tracks
      pc.ontrack = (event) => {
        if (audioElementRef?.current && audioElementRef.current.srcObject !== event.streams[0]) {
          audioElementRef.current.srcObject = event.streams[0];
        }
      };

      // Handle incoming data channels (in case backend creates the data channel)
      pc.ondatachannel = (event) => {
        console.log('Received data channel from backend:', event.channel.label);
        const receivedDataChannel = event.channel;
        
        receivedDataChannel.onopen = () => {
          console.log('Received data channel opened');
          dataChannelRef.current = receivedDataChannel;
          clearTimeout(dataChannelTimeout);
          clearTimeout(connectionTimeout);
          setIsConnected(true);
          setConversationState('idle');
        };
        
        receivedDataChannel.onmessage = (event) => {
          try {
            const message: WebRTCMessage = JSON.parse(event.data);
            handleServerMessage(message);
          } catch (error) {
            console.error('Error parsing server message:', error);
          }
        };
        
        receivedDataChannel.onclose = () => {
          console.log('Received data channel closed');
          setIsConnected(false);
          setConversationState('idle');
        };
        
        receivedDataChannel.onerror = (error) => {
          console.error('Received data channel error:', error);
        };
      };

      // Generate WebRTC ID
      webrtcIdRef.current = Math.random().toString(36).substring(7);

      // Handle ICE candidates
      pc.onicecandidate = async ({ candidate }) => {
        if (candidate) {
          console.debug("ICE candidate generated", candidate);
          
          // If remote description is not set yet, buffer the candidate
          if (!remoteDescriptionSetRef.current) {
            console.debug("Buffering ICE candidate - remote description not set yet");
            pendingIceCandidatesRef.current.push(candidate);
            return;
          }
          
          // Send the candidate to the backend
          try {
            const response = await fetch(`${backendUrl}${BACKEND_CONFIG.WEBRTC_OFFER_ENDPOINT}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                candidate: candidate.toJSON(),
                webrtc_id: webrtcIdRef.current,
                type: "ice-candidate",
              })
            });
            
            if (!response.ok) {
              console.error('Failed to send ICE candidate:', response.status, response.statusText);
            }
          } catch (error) {
            console.error('Error sending ICE candidate:', error);
          }
        }
      };

      // Create and send offer
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      console.log('Sending WebRTC offer to backend...');
      const response = await fetch(`${backendUrl}${BACKEND_CONFIG.WEBRTC_OFFER_ENDPOINT}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sdp: offer.sdp,
          type: offer.type,
          webrtc_id: webrtcIdRef.current
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Backend error response:', errorData);
        if (errorData.status === 'failed' && errorData.meta?.error === 'concurrency_limit_reached') {
          throw new Error(`Server is at capacity (limit: ${errorData.meta.limit})`);
        }
        throw new Error(`Failed to establish connection: ${response.statusText}`);
      }

      const serverResponse = await response.json();
      console.log('Received server response, setting remote description...');
      await pc.setRemoteDescription(serverResponse);
      
      // Mark that remote description is set
      remoteDescriptionSetRef.current = true;
      console.log('Remote description set, ICE candidates can now be sent');
      
      // Send any buffered ICE candidates
      console.debug(`Sending ${pendingIceCandidatesRef.current.length} buffered ICE candidates`);
      for (const candidate of pendingIceCandidatesRef.current) {
        try {
          await fetch(`${backendUrl}${BACKEND_CONFIG.WEBRTC_OFFER_ENDPOINT}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              candidate: candidate.toJSON(),
              webrtc_id: webrtcIdRef.current,
              type: "ice-candidate",
            })
          });
          console.debug('Successfully sent buffered ICE candidate');
        } catch (error) {
          console.error('Error sending buffered ICE candidate:', error);
        }
      }
      
      // Clear the buffer
      pendingIceCandidatesRef.current = [];
      console.log('WebRTC connection setup completed successfully');

    } catch (error) {
      console.error('WebRTC setup error:', error);
      clearTimeout(connectionTimeout);
      clearTimeout(sessionTimeout);
      setError(error instanceof Error ? error.message : 'Failed to establish connection');
      setConversationState('error');
      disconnect();
    }
  }, [backendUrl]);

  const handleServerMessage = (message: WebRTCMessage) => {
    switch (message.type) {
      case 'send_input':
        // Server is asking for input - we can send additional data here
        console.log('Server requesting input:', message.data);
        break;
        
      case 'fetch_output':
        // Server is sending output data
        console.log('Server output:', message.data);
        if (typeof message.data === 'string') {
          const agentMessage: Message = {
            id: Date.now().toString(),
            type: 'agent',
            text: message.data,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, agentMessage]);
          setConversationState('speaking');
          
          // Reset to listening if user was listening, otherwise idle
          setTimeout(() => {
            setConversationState(wasListeningRef.current ? 'listening' : 'idle');
          }, 2000);
        }
        break;
        
      case 'stopword':
        console.log('Stopword detected:', message.data);
        setConversationState('processing');
        break;
        
      case 'error':
        console.error('Server error:', message.data);
        setError(typeof message.data === 'string' ? message.data : 'Server error');
        setConversationState('error');
        break;
        
      case 'warning':
        console.warn('Server warning:', message.data);
        break;
        
      case 'log':
        console.log('Server log:', message.data);
        if (message.data === 'pause_detected') {
          setConversationState('processing');
        } else if (message.data === 'response_starting') {
          setConversationState('speaking');
        } else if (message.data === 'started_talking') {
          setConversationState('speaking');
        } else if (message.data === 'response_ended') {
          // Return to listening if user was listening, otherwise idle
          setConversationState(wasListeningRef.current ? 'listening' : 'idle');
        } else if (message.data === 'session_timeout') {
          console.log('FastRTC session timeout detected');
          setError('Session timeout - please reconnect');
          setConversationState('error');
          disconnect();
        } else if (message.data === 'speech_detected') {
          console.log('FastRTC speech detected');
        } else if (message.data === 'silence_detected') {
          console.log('FastRTC silence detected');
        }
        break;
        
      default:
        console.log('Unknown message type:', message);
    }
  };

  const startListening = async () => {
    if (hasPermission === false) {
      await requestPermission();
      return;
    }

    if (!isConnected) {
      await setupWebRTC();
      return;
    }

    setConversationState('listening');
    wasListeningRef.current = true;
    
    // Send a message to indicate we're listening
    if (dataChannelRef.current?.readyState === 'open') {
      dataChannelRef.current.send(JSON.stringify({
        type: 'listening_started',
        data: 'User started listening'
      }));
    }
  };

  const stopListening = () => {
    setConversationState('idle');
    wasListeningRef.current = false;
    
    if (dataChannelRef.current?.readyState === 'open') {
      dataChannelRef.current.send(JSON.stringify({
        type: 'listening_stopped',
        data: 'User stopped listening'
      }));
    }
  };

  const sendMessage = (text: string) => {
    if (!text.trim() || !isConnected) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);

    // Send message to server via data channel
    if (dataChannelRef.current?.readyState === 'open') {
      dataChannelRef.current.send(JSON.stringify({
        type: 'user_input',
        data: text
      }));
    }

    setConversationState('processing');
  };

  const clearConversation = () => {
    setMessages([]);
    setConversationState('idle');
  };

  const disconnect = () => {
    if (dataChannelRef.current) {
      dataChannelRef.current.close();
      dataChannelRef.current = null;
    }
    
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    
    if (audioElementRef?.current) {
      audioElementRef.current.srcObject = null;
    }
    
    // Reset ICE candidate state
    pendingIceCandidatesRef.current = [];
    remoteDescriptionSetRef.current = false;
    wasListeningRef.current = false;
    
    // Clear any pending timeouts
    // Note: sessionTimeout is not accessible here, but it will be cleared when the component unmounts
    
    setIsConnected(false);
    setConversationState('idle');
    setError(null);
  };

  // Debug function to check connection status
  const debugConnectionStatus = () => {
    if (peerConnectionRef.current) {
      console.log('=== WebRTC Connection Debug ===');
      console.log('Connection State:', peerConnectionRef.current.connectionState);
      console.log('ICE Connection State:', peerConnectionRef.current.iceConnectionState);
      console.log('ICE Gathering State:', peerConnectionRef.current.iceGatheringState);
      console.log('Signaling State:', peerConnectionRef.current.signalingState);
      
      if (dataChannelRef.current) {
        console.log('Data Channel State:', dataChannelRef.current.readyState);
        console.log('Data Channel Buffered Amount:', dataChannelRef.current.bufferedAmount);
      }
      
      console.log('Is Connected State:', isConnected);
      console.log('Conversation State:', conversationState);
      console.log('==============================');
    }
  };

  // Add debug logging to useEffect
  useEffect(() => {
    if (peerConnectionRef.current) {
      debugConnectionStatus();
    }
  }, [isConnected, conversationState]);

  return {
    // State
    conversationState,
    messages,
    isConnected,
    hasPermission,
    error,
    
    // Actions
    startListening,
    stopListening,
    sendMessage,
    clearConversation,
    requestPermission,
    disconnect,
    debugConnectionStatus
  };
}; 