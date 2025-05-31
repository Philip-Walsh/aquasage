const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface ChatResponse {
  response: string;
}

export interface AnalysisResponse {
  analysis: string;
}

export interface SystemData {
  ph: number;
  temperature: number;
  ammonia: number;
  nitrite: number;
  nitrate: number;
}

export const api = {
  async chat(prompt: string): Promise<ChatResponse> {
    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error in chat API call:', error);
      throw error;
    }
  },

  async analyzeData(data: SystemData): Promise<AnalysisResponse> {
    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error in analyze API call:', error);
      throw error;
    }
  },
}; 