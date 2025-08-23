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
  const mediaStreamRef = useRef<MediaStream | null>(null);
  
  // Timeout refs for proper cleanup
  const connectionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sessionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dataChannelTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const stateTransitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  const clearAllTimeouts = () => {
    if (connectionTimeoutRef.current) {
      clearTimeout(connectionTimeoutRef.current);
      connectionTimeoutRef.current = null;
    }
    if (sessionTimeoutRef.current) {
      clearTimeout(sessionTimeoutRef.current);
      sessionTimeoutRef.current = null;
    }
    if (dataChannelTimeoutRef.current) {
      clearTimeout(dataChannelTimeoutRef.current);
      dataChannelTimeoutRef.current = null;
    }
    if (stateTransitionTimeoutRef.current) {
      clearTimeout(stateTransitionTimeoutRef.current);
      stateTransitionTimeoutRef.current = null;
    }
  };

  const setupWebRTC = useCallback(async (): Promise<void> => {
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
      } catch (error) {
        console.error('Network connectivity issue:', error);
        setError('Cannot reach server - refresh the page and try again in 30 seconds until server reboots');
        setConversationState('error');
        return;
      }
      
      // Add timeout for connection setup
      connectionTimeoutRef.current = setTimeout(() => {
        if (conversationState === 'connecting') {
          console.error('WebRTC connection timeout');
          setError('Connection timeout - please try again in 30 seconds until server reboots');
          setConversationState('error');
          disconnect();
        }
      }, 30000); // 30 second timeout

      // Add session timeout to match FastRTC session time limit (900 seconds = 15 minutes)
      sessionTimeoutRef.current = setTimeout(() => {
        setError('Session time limit reached - please reconnect in 30 seconds until server reboots');
        setConversationState('error');
        disconnect();
      }, 900000); // 15 minutes

      // Create peer connection
      const iceServers = await generateTurnServerConfig();
      const pc = new RTCPeerConnection({ iceServers });
      peerConnectionRef.current = pc;

      // Monitor connection state changes
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed') {
          console.error('WebRTC connection failed');
          setError('Connection failed - please try again in 30 seconds until server reboots');
          setConversationState('error');
          disconnect();
        } else if (pc.connectionState === 'disconnected') {
          setIsConnected(false);
          setConversationState('idle');
        }
      };

      // Monitor ICE connection state
      pc.oniceconnectionstatechange = () => {
        if (pc.iceConnectionState === 'failed') {
          console.error('ICE connection failed');
          setError('Network connection failed - please check your internet connection and try again in 30 seconds until server reboots');
          setConversationState('error');
        } else if (pc.iceConnectionState === 'disconnected') {
          setIsConnected(false);
          setConversationState('idle');
        }
      };

      // Get audio stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream; // Store for cleanup
      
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
      dataChannelTimeoutRef.current = setTimeout(() => {
        if (dataChannel.readyState !== 'open') {
          console.error('Data channel failed to open within timeout');
          console.error('Current data channel state:', dataChannel.readyState);
          console.error('Current ICE connection state:', pc.iceConnectionState);
          console.error('Current connection state:', pc.connectionState);
          console.error('Current signaling state:', pc.signalingState);
          setError('Data channel timeout - connection may be blocked by firewall or network issues. Try again in 30 seconds until server reboots');
          setConversationState('error');
          disconnect();
        }
      }, 30000); // Extended to 30 seconds for slower networks

      // Clear data channel timeout when it opens
      dataChannel.onopen = () => {
        if (dataChannelTimeoutRef.current) {
          clearTimeout(dataChannelTimeoutRef.current);
          dataChannelTimeoutRef.current = null;
        }
        if (connectionTimeoutRef.current) {
          clearTimeout(connectionTimeoutRef.current);
          connectionTimeoutRef.current = null;
        }
        setIsConnected(true);
        setConversationState('idle');
      };

      dataChannel.onclose = () => {
        setIsConnected(false);
        setConversationState('idle');
        wasListeningRef.current = false;
      };

      dataChannel.onerror = (error) => {
        console.error('Data channel error:', error);
        setError('Data channel error - please try again in 30 seconds until server reboots');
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
        const receivedDataChannel = event.channel;
        
        receivedDataChannel.onopen = () => {
          dataChannelRef.current = receivedDataChannel;
          if (dataChannelTimeoutRef.current) {
            clearTimeout(dataChannelTimeoutRef.current);
            dataChannelTimeoutRef.current = null;
          }
          if (connectionTimeoutRef.current) {
            clearTimeout(connectionTimeoutRef.current);
            connectionTimeoutRef.current = null;
          }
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
          setIsConnected(false);
          setConversationState('idle');
          wasListeningRef.current = false;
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
          // If remote description is not set yet, buffer the candidate
          if (!remoteDescriptionSetRef.current) {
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
      await pc.setRemoteDescription(serverResponse);
      
      // Mark that remote description is set
      remoteDescriptionSetRef.current = true;
      
      // Send any buffered ICE candidates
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
        } catch (error) {
          console.error('Error sending buffered ICE candidate:', error);
        }
      }
      
      // Clear the buffer
      pendingIceCandidatesRef.current = [];

    } catch (error) {
      console.error('WebRTC setup error:', error);
      clearAllTimeouts();
      const errorMessage = error instanceof Error ? error.message : 'Failed to establish connection';
      setError(`${errorMessage} - try again in 30 seconds until server reboots`);
      setConversationState('error');
      disconnect();
    }
  }, [backendUrl, conversationState]);

  const handleServerMessage = (message: WebRTCMessage) => {
    // Clear any existing state transition timeout
    if (stateTransitionTimeoutRef.current) {
      clearTimeout(stateTransitionTimeoutRef.current);
      stateTransitionTimeoutRef.current = null;
    }
    
    switch (message.type) {
      case 'send_input':
        // Server is asking for input - we can send additional data here
        break;
        
      case 'fetch_output':
        // Server is sending output data
        if (typeof message.data === 'string') {
          const agentMessage: Message = {
            id: Date.now().toString(),
            type: 'agent',
            text: message.data,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, agentMessage]);
          setConversationState('speaking');
          
          // After speaking, transition to appropriate state
          stateTransitionTimeoutRef.current = setTimeout(() => {
            if (wasListeningRef.current) {
              setConversationState('listening');
            } else {
              setConversationState('idle');
            }
          }, 1000); // Reduced timeout for better responsiveness
        }
        break;
        
      case 'stopword':
        setConversationState('processing');
        break;
        
              case 'error': {
          console.error('Server error:', message.data);
          const serverErrorMessage = typeof message.data === 'string' ? message.data : 'Server error';
          setError(`${serverErrorMessage} - try again in 30 seconds until server reboots`);
          setConversationState('error');
          break;
        }
        
      case 'warning':
        console.warn('Server warning:', message.data);
        break;
        
      case 'log':
        if (message.data === 'pause_detected') {
          setConversationState('processing');
        } else if (message.data === 'response_starting') {
          setConversationState('speaking');
        } else if (message.data === 'started_talking') {
          setConversationState('listening');
        } else if (message.data === 'response_ended') {
          // Return to listening if user was listening, otherwise idle
          if (wasListeningRef.current) {
            setConversationState('listening');
          } else {
            setConversationState('idle');
          }
        } else if (message.data === 'session_timeout') {
          setError('Session timeout - please reconnect in 30 seconds until server reboots');
          setConversationState('error');
          disconnect();
        } else if (message.data === 'speech_detected') {
          // User is speaking, transition to processing
          setConversationState('processing');
        } else if (message.data === 'silence_detected') {
          // After silence, return to listening if user was listening
          if (wasListeningRef.current) {
            setConversationState('listening');
          } else {
            setConversationState('idle');
          }
        }
        break;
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
    wasListeningRef.current = false;
  };

  const disconnect = () => {
    // Clear all timeouts first
    clearAllTimeouts();
    
    // Stop all media tracks to release microphone
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
      } catch (error) {
        console.error('Error stopping media tracks:', error);
      }
      mediaStreamRef.current = null;
    }
    
    // Close data channel
    if (dataChannelRef.current) {
      try {
        dataChannelRef.current.close();
      } catch (error) {
        console.error('Error closing data channel:', error);
      }
      dataChannelRef.current = null;
    }
    
    // Close peer connection
    if (peerConnectionRef.current) {
      try {
        peerConnectionRef.current.close();
      } catch (error) {
        console.error('Error closing peer connection:', error);
      }
      peerConnectionRef.current = null;
    }
    
    // Clear audio element
    if (audioElementRef?.current) {
      try {
        audioElementRef.current.srcObject = null;
      } catch (error) {
        console.error('Error clearing audio element:', error);
      }
    }
    
    // Reset all refs
    pendingIceCandidatesRef.current = [];
    remoteDescriptionSetRef.current = false;
    wasListeningRef.current = false;
    webrtcIdRef.current = '';
    
    // Reset state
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
      console.log('Signaling State:', peerConnectionRef.current.signalingState);
      
      if (dataChannelRef.current) {
        console.log('Data Channel State:', dataChannelRef.current.readyState);
      }
      
      console.log('Is Connected State:', isConnected);
      console.log('Conversation State:', conversationState);
      console.log('Was Listening:', wasListeningRef.current);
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