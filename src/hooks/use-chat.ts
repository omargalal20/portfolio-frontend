import { useState, useEffect, useRef, useCallback } from 'react';
import { BACKEND_CONFIG } from '@/config/backend';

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
    
    try {
      setConversationState('connecting');
      setError(null);
      
      // Add timeout for connection setup
      connectionTimeout = setTimeout(() => {
        if (conversationState === 'connecting') {
          console.error('WebRTC connection timeout');
          setError('Connection timeout - please try again');
          setConversationState('error');
          disconnect();
        }
      }, 30000); // 30 second timeout

      // Create peer connection
      const pc = new RTCPeerConnection();
      peerConnectionRef.current = pc;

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

      dataChannel.onopen = () => {
        console.log('Data channel opened');
        clearTimeout(connectionTimeout);
        setIsConnected(true);
        setConversationState('idle');
      };

      dataChannel.onclose = () => {
        console.log('Data channel closed');
        setIsConnected(false);
        setConversationState('idle');
      };

      // Handle incoming audio tracks
      pc.ontrack = (event) => {
        if (audioElementRef?.current && audioElementRef.current.srcObject !== event.streams[0]) {
          audioElementRef.current.srcObject = event.streams[0];
        }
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
          
          // Reset to idle after a delay
          setTimeout(() => {
            setConversationState('idle');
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
    
    setIsConnected(false);
    setConversationState('idle');
    setError(null);
  };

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
    disconnect
  };
}; 