// Backend configuration
export const BACKEND_CONFIG = {
  // Update this URL to match your FastRTC backend
  BASE_URL: import.meta.env.VITE_API_BASE_URL,
  
  // WebRTC endpoint
  WEBRTC_OFFER_ENDPOINT: '/webrtc/offer',
  
  // Health check endpoint
  HEALTH_ENDPOINT: '/api/v1/healthy',
} as const;

export const getBackendUrl = (endpoint: string = '') => {
  return `${BACKEND_CONFIG.BASE_URL}${endpoint}`;
}; 