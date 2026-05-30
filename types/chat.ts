export interface ChatRequest {
  prompt: string;
}

export interface ChatResponse {
  success: boolean;
  message?: string;
  error?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
