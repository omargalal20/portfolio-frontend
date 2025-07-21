# Omar's Portfolio Frontend

A modern, interactive portfolio website built with React and TypeScript, featuring a voice-powered AI assistant that demonstrates real-time WebRTC communication.

## 🎯 Project Overview

This portfolio showcases my experience, projects, and technical skills while providing visitors with an innovative way to interact through voice chat. The voice widget uses WebRTC technology to enable real-time audio communication with an AI assistant, demonstrating advanced frontend capabilities.

## 🚀 Key Features

### Voice-Powered AI Assistant

- **Real-time Voice Communication**: Built with WebRTC for low-latency audio streaming
- **Push-to-Talk Interface**: Intuitive microphone controls for seamless interaction
- **Live Audio Processing**: Streams audio directly to the backend for AI processing
- **Responsive Design**: Works across all devices with proper mobile support

### Portfolio Sections

- **Hero Section**: Introduction and call-to-action
- **About**: Personal background and expertise
- **Experience**: Professional work history
- **Projects**: Showcase of technical projects
- **Skills**: Technical competencies and tools
- **Education**: Academic background
- **Contact**: Professional contact information

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: shadcn/ui components
- **Styling**: Tailwind CSS
- **WebRTC**: Custom implementation for real-time audio
- **TURN Servers**: Cloudflare TURN for NAT traversal
- **Service Architecture**: Structured API services with TypeScript interfaces
- **Deployment**: Vercel (Frontend), EC2 + Cloudflared (Backend)

## 🎤 Voice Widget Architecture

The voice widget implements a sophisticated WebRTC connection system:

### WebRTC Flow

1. **TURN Authentication**: Backend generates short-lived TURN credentials
2. **Connection Setup**: Establishes peer-to-peer connection with TURN servers
3. **Audio Streaming**: Captures microphone input and streams to server
4. **Real-time Processing**: Backend processes audio and returns AI responses
5. **Bidirectional Communication**: Both audio and text data channels

### Technical Implementation

- **TURN Server Integration**: Dynamic credential generation and authentication
- **Service Architecture**: Organized API calls with TypeScript interfaces
- **ICE Candidate Management**: Proper buffering and timing for connection establishment
- **Data Channels**: Text-based messaging for UI updates
- **Audio Tracks**: Real-time audio streaming for voice interaction
- **Error Handling**: Comprehensive error management and timeout protection
- **Session Management**: 15-minute session limits with automatic cleanup

## 🔧 Recent Technical Challenge & Solution

### Issue 1: WebRTC Connection Failures

During deployment, we encountered a critical WebRTC connection issue where the frontend was sending ICE candidates to the backend before the backend had processed the SDP offer, resulting in "unknown connection" errors.

#### Root Cause - ICE Candidate Timing

The problem was in the ICE candidate handling sequence:

- ICE candidates were generated and sent immediately
- Backend hadn't processed the SDP offer yet
- FastRTC couldn't associate candidates with the correct connection
- Connection establishment failed

#### Solution Implemented

1. **ICE Candidate Buffering**: Candidates are now buffered until `setRemoteDescription()` is called
2. **Proper Timing Control**: Added state tracking to ensure correct sequence
3. **Enhanced Error Handling**: 30-second timeout and detailed error messages
4. **Improved Logging**: Comprehensive console logging for debugging

#### Code Changes

```typescript
// Before: Immediate ICE candidate sending
pc.onicecandidate = async ({ candidate }) => {
  if (candidate) {
    // Send immediately - caused "unknown connection" errors
    await sendIceCandidate(candidate);
  }
};

// After: Buffered ICE candidate sending
pc.onicecandidate = async ({ candidate }) => {
  if (candidate) {
    if (!remoteDescriptionSetRef.current) {
      // Buffer until remote description is set
      pendingIceCandidatesRef.current.push(candidate);
      return;
    }
    // Send only after proper setup
    await sendIceCandidate(candidate);
  }
};
```

### Issue 2: Data Channel Not Opening - TURN Server Authentication

After resolving the ICE candidate timing issue, we faced another critical problem where the WebRTC data channel would not open, causing the connection to hang indefinitely.

#### Root Cause - TURN Server Authentication

The issue was related to TURN server authentication:

- Frontend was using hardcoded STUN servers only
- No TURN server credentials for NAT traversal
- Firewalls and network restrictions blocked direct connections
- Cloudflare TURN servers required proper authentication

#### Solution Implemented - TURN Server Authentication

1. **Dynamic TURN Credentials**: Backend API generates short-lived TURN credentials
2. **Cloudflare TURN Integration**: Proper authentication with Cloudflare's TURN servers
3. **Service Architecture**: Organized API calls into structured services
4. **Fallback Strategy**: STUN servers as backup if TURN fails

#### Code Changes - TURN Server Authentication

```typescript
// Before: Hardcoded STUN servers only
const pc = new RTCPeerConnection({
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }
  ]
});

// After: Dynamic TURN credentials from backend
const generateTurnServerConfig = async () => {
  const response = await fetch('/api/v1/portfolio-agent/turn-credentials?ttl=900');
  const credentials = await response.json();
  return credentials.iceServers;
};

const pc = new RTCPeerConnection({
  iceServers: await generateTurnServerConfig()
});
```

#### Service Architecture

```bash
src/services/v1/
├── common/
│   └── backend.ts          # Backend configuration
└── portfolio-agent/
    ├── routes.ts           # API routes and functions
    └── types.ts            # TypeScript interfaces
```

#### TURN Server Configuration

- **Credentials TTL**: 15 minutes (900 seconds)
- **Multiple Transport Protocols**: UDP, TCP, and secure TURN
- **Automatic Fallback**: STUN servers if TURN authentication fails
- **Session Alignment**: Matches FastRTC session time limit

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Microphone access for voice features

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd portfolio-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup

Create a `.env` file with your backend URL:

```env
VITE_API_BASE_URL=https://your-cloudflared-domain.com
```

## 🎯 Usage

1. **Voice Chat**: Click the message circle icon to open the voice widget
2. **Push-to-Talk**: Hold the microphone button to speak
3. **Real-time Interaction**: Experience AI responses through voice and text
4. **Portfolio Navigation**: Explore different sections using the navigation menu

## 🚀 Deployment

### Frontend (Vercel)

- Automatic deployment from GitHub
- Optimized for performance and SEO
- Global CDN for fast loading

### Backend (EC2 + Cloudflared)

- FastRTC server for WebRTC handling
- Cloudflared tunnel for secure access
- Real-time audio processing capabilities

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Project Structure

```bash
src/
├── components/          # React components
│   ├── ui/            # shadcn/ui components
│   └── VoiceWidget.tsx # Voice chat interface
├── hooks/              # Custom React hooks
│   └── use-chat.ts    # WebRTC chat logic
├── services/           # API services
│   └── v1/
│       ├── common/     # Shared configuration
│       └── portfolio-agent/ # Portfolio agent API
├── utils/              # Utility functions
│   └── webrtc-debug.ts # WebRTC debugging utilities
└── pages/              # Page components
```

## 🤝 Contributing

This is a personal portfolio project, but feedback and suggestions are welcome!

## 📄 License

This project is for personal use and portfolio demonstration.

---
