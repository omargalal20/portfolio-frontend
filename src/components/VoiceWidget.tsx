import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Mic, MicOff, Volume2, VolumeX, MessageCircle, X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

type ConversationState = 'idle' | 'listening' | 'processing' | 'speaking';

interface Message {
  id: string;
  type: 'user' | 'agent';
  text: string;
  timestamp: Date;
}

export const VoiceWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState>('idle');
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentUserInput, setCurrentUserInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulated responses for demo
  const simulatedResponses = {
    "hello": "Hello! I'm Omar's AI assistant. I can help you learn about his background, skills, and projects. What would you like to know?",
    "experience": "Omar has over 3 years of experience in software engineering, with expertise in full-stack development, machine learning, and cloud technologies. He's worked on projects ranging from healthcare applications to e-commerce platforms.",
    "skills": "Omar's key skills include React, TypeScript, Python, AWS, machine learning, and full-stack development. He's also experienced with databases, DevOps, and has certifications in AWS and Machine Learning.",
    "projects": "Omar has worked on several notable projects including a Heart Arrhythmia Detection System using ML, a Medical Q&A Assistant, and various e-commerce and healthcare applications. Would you like to know more about any specific project?",
    "education": "Omar is currently pursuing a Master's in Computer Science at Cal State Long Beach and holds a Bachelor's degree from German University in Cairo. He also studied abroad at UC Irvine and in Berlin.",
    "contact": "You can reach Omar through his portfolio contact form, LinkedIn, or email. He's always open to discussing new opportunities and collaborations!",
    "default": "That's a great question! Omar has extensive experience in software development and would be happy to discuss this further. You can find more details in his portfolio or reach out directly."
  };

  // Check microphone permission on component mount
  useEffect(() => {
    checkMicrophonePermission();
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

  const requestMicrophonePermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasPermission(true);
    } catch (error) {
      console.error('Microphone permission denied:', error);
      setHasPermission(false);
    }
  };

  const startListening = async () => {
    if (hasPermission === false) {
      await requestMicrophonePermission();
      return;
    }

    setConversationState('listening');
    
    // Simulate listening for 3 seconds
    setTimeout(() => {
      setConversationState('processing');
      
      // Simulate processing for 1 second
      setTimeout(() => {
        handleSimulatedResponse();
      }, 1000);
    }, 3000);
  };

  const stopListening = () => {
    setConversationState('idle');
  };

  const handleSimulatedResponse = () => {
    // Add user message (simulated)
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: currentUserInput || "Tell me about Omar's experience",
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);

    // Generate response based on keywords
    const input = (currentUserInput || userMessage.text).toLowerCase();
    let response = simulatedResponses.default;
    
    for (const [keyword, reply] of Object.entries(simulatedResponses)) {
      if (input.includes(keyword)) {
        response = reply;
        break;
      }
    }

    setConversationState('speaking');

    // Simulate speaking time based on response length
    const speakingTime = Math.max(2000, response.length * 50);
    
    setTimeout(() => {
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        text: response,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, agentMessage]);
      setConversationState('idle');
    }, speakingTime);
  };

  const handleSendMessage = () => {
    if (currentUserInput.trim()) {
      // Clear input immediately after user submits
      const userInput = currentUserInput;
      setCurrentUserInput('');
      
      // Add user message
      const userMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        text: userInput,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);

      // Generate response based on keywords
      const input = userInput.toLowerCase();
      let response = simulatedResponses.default;
      
      for (const [keyword, reply] of Object.entries(simulatedResponses)) {
        if (input.includes(keyword)) {
          response = reply;
          break;
        }
      }

      setConversationState('speaking');

      // Simulate speaking time based on response length
      const speakingTime = Math.max(2000, response.length * 50);
      
      setTimeout(() => {
        const agentMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'agent',
          text: response,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, agentMessage]);
        setConversationState('idle');
      }, speakingTime);
    }
  };

  const clearConversation = () => {
    setMessages([]);
    setConversationState('idle');
  };

  const getStateColor = () => {
    switch (conversationState) {
      case 'listening': return 'text-blue-500';
      case 'processing': return 'text-yellow-500';
      case 'speaking': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getStateText = () => {
    switch (conversationState) {
      case 'listening': return 'Listening...';
      case 'processing': return 'Processing...';
      case 'speaking': return 'Speaking...';
      default: return 'Ready';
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
      <Card className="w-80 shadow-2xl border-2">
        <CardContent className="p-0">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-primary/5">
            <div className="flex items-center space-x-2">
              <div className={cn("w-3 h-3 rounded-full", {
                'bg-gray-400': conversationState === 'idle',
                'bg-blue-500 animate-pulse': conversationState === 'listening',
                'bg-yellow-500 animate-pulse': conversationState === 'processing',
                'bg-green-500 animate-pulse': conversationState === 'speaking'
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

          {/* Chat Messages */}
          <ScrollArea className="h-64 p-4">
            <div className="space-y-3">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 text-sm">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Hi! I'm Omar's AI assistant.</p>
                  <p>Click the microphone to start talking!</p>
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

          {/* Demo Input (for testing) */}
          <div className="p-4 border-t border-b bg-gray-50">
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Type a question for demo..."
                value={currentUserInput}
                onChange={(e) => setCurrentUserInput(e.target.value)}
                className="flex-1 p-2 text-sm border rounded"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage();
                  }
                }}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!currentUserInput.trim() || conversationState !== 'idle'}
                size="sm"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Controls */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex space-x-2">
              <Button
                variant={conversationState === 'listening' ? "default" : "outline"}
                size="sm"
                onClick={conversationState === 'listening' ? stopListening : startListening}
                disabled={conversationState === 'processing' || conversationState === 'speaking'}
              >
                {conversationState === 'listening' ? (
                  <MicOff className="w-4 h-4 mr-2" />
                ) : (
                  <Mic className="w-4 h-4 mr-2" />
                )}
                {conversationState === 'listening' ? 'Stop' : 'Talk'}
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={conversationState !== 'idle'}
              >
                {conversationState === 'speaking' ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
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
                onClick={requestMicrophonePermission}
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
