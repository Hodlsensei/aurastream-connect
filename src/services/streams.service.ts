import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// TESTING MODE: Set your Agora App ID here for quick testing
// Get it from: https://console.agora.io/
const AGORA_APP_ID = import.meta.env.VITE_AGORA_APP_ID || '';

export interface Stream {
  id: string;
  name: string;
  category: string;
  viewers: number;
  tokens: number;
  isLive: boolean;
  modelId?: string;
  thumbnailUrl?: string;
}

export interface AgoraCredentials {
  token: string | null; // null for testing mode, string for secure mode
  channel: string;
  uid: number;
  appId: string;
}

const MOCK_STREAMS: Stream[] = [
  { id: '1', name: 'SweetAngel23', category: 'Women', viewers: 2451, tokens: 12, isLive: true },
  { id: '2', name: 'HotCouple88', category: 'Couples', viewers: 1823, tokens: 15, isLive: true },
  { id: '3', name: 'MuscleGod', category: 'Men', viewers: 892, tokens: 10, isLive: true },
  { id: '4', name: 'BeautyQueen', category: 'Women', viewers: 3205, tokens: 18, isLive: true },
  { id: '5', name: 'ExoticDoll', category: 'Trans', viewers: 1456, tokens: 14, isLive: true },
  { id: '6', name: 'WildPair', category: 'Couples', viewers: 2109, tokens: 20, isLive: true },
  { id: '7', name: 'CharmingLady', category: 'Women', viewers: 1678, tokens: 11, isLive: true },
  { id: '8', name: 'FitnessKing', category: 'Men', viewers: 734, tokens: 9, isLive: true },
  { id: '9', name: 'GlamourStar', category: 'Women', viewers: 2890, tokens: 16, isLive: true },
  { id: '10', name: 'LovebirdsXO', category: 'Couples', viewers: 1567, tokens: 17, isLive: true },
  { id: '11', name: 'DivineDream', category: 'Trans', viewers: 1234, tokens: 13, isLive: true },
  { id: '12', name: 'SeductiveSoul', category: 'Women', viewers: 2345, tokens: 15, isLive: true },
  { id: '13', name: 'NightQueen', category: 'Women', viewers: 1987, tokens: 14, isLive: true },
  { id: '14', name: 'PowerDuo', category: 'Couples', viewers: 2456, tokens: 19, isLive: true },
  { id: '15', name: 'CharmKing', category: 'Men', viewers: 678, tokens: 8, isLive: true },
];

class StreamsService {
  private getAuthHeader() {
    const token = localStorage.getItem('authToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async getLiveStreams(): Promise<Stream[]> {
    try {
      const response = await axios.get(`${API_URL}/streams/live`, {
        headers: this.getAuthHeader()
      });
      return response.data;
    } catch (error: any) {
      // Return mock data if API is not available
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.warn('API not available, using mock streams data');
        return MOCK_STREAMS;
      }
      throw error;
    }
  }

  async joinStream(streamId: string): Promise<AgoraCredentials> {
    try {
      const response = await axios.post(
        `${API_URL}/streams/${streamId}/join`,
        {},
        { headers: this.getAuthHeader() }
      );
      return response.data;
    } catch (error: any) {
      // Return mock credentials if API is not available
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.warn('API not available, using mock Agora credentials');
        
        // TESTING MODE: Use App ID only (no token)
        // For production, backend should generate tokens
        if (AGORA_APP_ID) {
          console.log('🎥 Using TESTING MODE (App ID only - not secure!)');
          console.log('⚠️ For production, implement secure token generation on backend');
          return {
            appId: AGORA_APP_ID,
            channel: `stream-${streamId}`,
            uid: Math.floor(Math.random() * 10000),
            token: null, // null = testing mode (App ID only)
          };
        } else {
          console.error('❌ No VITE_AGORA_APP_ID found in .env file!');
          console.log('👉 Get your App ID from: https://console.agora.io/');
          return {
            appId: 'YOUR_APP_ID_HERE',
            channel: `stream-${streamId}`,
            uid: Math.floor(Math.random() * 10000),
            token: null,
          };
        }
      }
      throw error;
    }
  }

  async startStream(modelId: string, category: string): Promise<{ stream: Stream; credentials: AgoraCredentials }> {
    try {
      const response = await axios.post(
        `${API_URL}/streams/start`,
        { modelId, category },
        { headers: this.getAuthHeader() }
      );
      return response.data;
    } catch (error: any) {
      // Return mock stream if API is not available
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.warn('API not available, using mock stream');
        const streamId = 'mock-stream-' + Date.now();
        
        return {
          stream: {
            id: streamId,
            name: 'Your Stream',
            category,
            viewers: 0,
            tokens: 15,
            isLive: true,
            modelId,
          },
          credentials: {
            appId: AGORA_APP_ID || 'YOUR_APP_ID_HERE',
            channel: `stream-${streamId}`,
            uid: Math.floor(Math.random() * 10000),
            token: null, // Testing mode
          }
        };
      }
      throw error;
    }
  }

  async endStream(streamId: string): Promise<void> {
    try {
      await axios.post(
        `${API_URL}/streams/${streamId}/end`,
        {},
        { headers: this.getAuthHeader() }
      );
    } catch (error: any) {
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.warn('API not available, mock stream ended');
        return;
      }
      throw error;
    }
  }
}

export const streamsService = new StreamsService();