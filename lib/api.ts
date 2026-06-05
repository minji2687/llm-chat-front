import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export const chatApi = {
  sendMessage: async (prompt: string, sessionId: string) => {
    const response = await api.post('/openai/chat', { prompt, sessionId });
    return response.data;
  },
};
