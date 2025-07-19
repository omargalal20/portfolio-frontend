// Portfolio Agent API Types

export interface TurnCredentialsResponse {
  iceServers: IceServer[];
}

export interface IceServer {
  urls: string[];
  username?: string;
  credential?: string;
}

export interface TurnCredentialsRequest {
  ttl?: number;
} 