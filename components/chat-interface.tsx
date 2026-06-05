'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { chatApi } from '@/lib/api';
import { Message, ChatResponse } from '@/types/chat';
import MessageList from './message-list';
import ChatInput from './chat-input';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sessionId] = useState(() => new Date().toISOString());

  const mutation = useMutation({
    mutationFn: (prompt: string) => chatApi.sendMessage(prompt, sessionId),
    onSuccess: (data: ChatResponse, variables) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: variables,
        timestamp: new Date(),
      };

      if (data.success && data.message) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMessage, assistantMessage]);
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `오류: ${data.error || '알 수 없는 오류'}`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMessage, errorMessage]);
      }
    },
    onError: (error) => {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: '메시지 전송 중 오류가 발생했습니다.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    },
  });

  const handleSubmit = () => {
    if (!input.trim() || mutation.isPending) return;
    mutation.mutate(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-[#2b2b2b]">
      <div className="flex flex-col flex-1 w-full max-w-3xl mx-auto px-6">
        {/* 헤더 */}
        <div className="py-12 text-center">
          <h1 className="text-5xl font-bold text-white">Your Own Chatbot</h1>
        </div>

        <MessageList messages={messages} isLoading={mutation.isPending} />

        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          disabled={mutation.isPending}
        />
      </div>
    </div>
  );
}
