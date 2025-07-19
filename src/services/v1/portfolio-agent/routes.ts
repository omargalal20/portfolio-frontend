// Portfolio Agent API Routes
import { BACKEND_CONFIG } from '../common/backend';
import type { TurnCredentialsResponse, TurnCredentialsRequest } from './types';

const PORTFOLIO_AGENT_BASE = '/api/v1/portfolio-agent';

export const PORTFOLIO_AGENT_ROUTES = {
  TURN_CREDENTIALS: `${PORTFOLIO_AGENT_BASE}/turn-credentials`,
} as const;

/**
 * Generate TURN server credentials for WebRTC connections
 * @param ttl Time to live for the credentials in seconds (default: 86400 = 24 hours)
 * @returns Promise<TurnCredentialsResponse> ICE servers configuration for WebRTC
 */
export const generateTurnCredentials = async (
  ttl: number = 86400
): Promise<TurnCredentialsResponse> => {
  const url = new URL(PORTFOLIO_AGENT_ROUTES.TURN_CREDENTIALS, BACKEND_CONFIG.BASE_URL);
  url.searchParams.set('ttl', ttl.toString());

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to generate TURN credentials: ${response.status} ${response.statusText}`);
  }

  return response.json();
}; 