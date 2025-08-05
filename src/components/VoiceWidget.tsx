import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Mic, MicOff, MessageCircle, X, AlertCircle, Bug } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useChat } from '@/hooks/use-chat';
import { BACKEND_CONFIG } from '@/services/v1/common/backend';


export const VoiceWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioElementRef = useRef<HTMLAudioElement>(null);
  
  // Use the WebRTC chat hook
  const {
    conversationState,
    messages,
    isConnected,
    hasPermission,
    error,
    startListening,
    stopListening,
    sendMessage,
    clearConversation,
    requestPermission,
    disconnect,
    debugConnectionStatus
  } = useChat(BACKEND_CONFIG.BASE_URL, audioElementRef);

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);




  const getStateColor = () => {
    switch (conversationState) {
      case 'listening': return 'text-blue-500';
      case 'processing': return 'text-yellow-500';
      case 'speaking': return 'text-green-500';
      case 'connecting': return 'text-purple-500';
      case 'error': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStateText = () => {
    switch (conversationState) {
      case 'listening': return 'Listening...';
      case 'processing': return 'Processing...';
      case 'speaking': return 'Speaking...';
      case 'connecting': return 'Connecting...';
      case 'error': return 'Error';
      default: return isConnected ? 'Connected' : 'Ready';
    }
  };

  const getButtonText = () => {
    if (!isConnected) {
      return 'Connect';
    }
    
    switch (conversationState) {
      case 'listening': return 'Stop Listening';
      default: return 'Press to Talk';
    }
  };

  const handleMainButtonClick = async () => {
    if (!isConnected) {
      // Connect to WebRTC
      await startListening();
    } else if (conversationState === 'listening') {
      // Stop listening
      stopListening();
    } else {
      // Start listening
      await startListening();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300"
          size="icon"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Hidden audio element for WebRTC */}
      <audio ref={audioElementRef} autoPlay />
      
      <Card className="w-80 shadow-2xl border-2">
        <CardContent className="p-0">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-primary/5">
            <div className="flex items-center space-x-2">
              <div className={cn("w-3 h-3 rounded-full", {
                'bg-gray-400': conversationState === 'idle',
                'bg-blue-500 animate-pulse': conversationState === 'listening',
                'bg-yellow-500 animate-pulse': conversationState === 'processing',
                'bg-green-500 animate-pulse': conversationState === 'speaking',
                'bg-purple-500 animate-pulse': conversationState === 'connecting',
                'bg-red-500': conversationState === 'error'
              })} />
              <span className={cn("text-sm font-medium", getStateColor())}>
                {getStateText()}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Experimental Notice */}
          <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 border-b border-purple-200">
            <div className="flex items-center space-x-2 text-purple-800">
              <Bug className="w-4 h-4" />
              <div className="text-sm">
                <p className="font-medium">🤖 Experimental AI Agent</p>
                <p className="text-xs opacity-80">I'm still improving! Responses might take a moment, but I'm doing my best to keep up! 🚀</p>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="p-3 bg-red-50 border-b border-red-200">
              <div className="flex items-center space-x-2 text-red-800">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}

          {/* Chat Messages */}
          <ScrollArea className="h-64 p-4">
            <div className="space-y-3">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 text-sm">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Hi! I'm Omar's AI assistant.</p>
                  <p>{isConnected ? 'Click Press to Talk to start a conversation!' : 'Click Connect to start a conversation!'}</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn("flex", {
                      'justify-end': message.type === 'user',
                      'justify-start': message.type === 'agent'
                    })}
                  >
                    <div
                      className={cn("max-w-[80%] p-3 rounded-lg text-sm", {
                        'bg-primary text-primary-foreground': message.type === 'user',
                        'bg-gray-100 text-gray-900': message.type === 'agent'
                      })}
                    >
                      {message.text}
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>



          {/* Controls */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex space-x-2">
              <Button
                variant={conversationState === 'listening' ? "default" : "outline"}
                size="sm"
                onClick={handleMainButtonClick}
                disabled={conversationState === 'processing' || conversationState === 'speaking' || conversationState === 'connecting' || conversationState === 'error'}
                className={
                  conversationState === 'listening' 
                    ? "bg-red-500 hover:bg-red-600" 
                    : !isConnected 
                    ? "bg-blue-500 hover:bg-blue-600 text-white" 
                    : ""
                }
              >
                {conversationState === 'listening' ? (
                  <MicOff className="w-4 h-4 mr-2" />
                ) : (
                  <Mic className="w-4 h-4 mr-2" />
                )}
                {getButtonText()}
              </Button>

              {isConnected && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={disconnect}
                  disabled={conversationState === 'connecting'}
                >
                  Disconnect
                </Button>
              )}

              {/* Debug button for development */}
              {process.env.NODE_ENV === 'development' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={debugConnectionStatus}
                  title="Debug connection status"
                >
                  <Bug className="w-3 h-3" />
                </Button>
              )}
            </div>

            {messages.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearConversation}
                disabled={conversationState !== 'idle'}
              >
                Clear
              </Button>
            )}
          </div>

          {/* Permission Warning */}
          {hasPermission === false && (
            <div className="p-3 bg-yellow-50 border-t text-sm text-yellow-800">
              <p>Microphone access is required for voice chat.</p>
              <Button
                variant="link"
                className="p-0 h-auto text-yellow-800 underline"
                onClick={requestPermission}
              >
                Grant permission
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
