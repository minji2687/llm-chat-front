import { Message } from '@/types/chat';
import MessageItem from './message-item';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-400 text-lg">대화를 시작해보세요</p>
        </div>
      ) : (
        messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))
      )}
      {isLoading && (
        <div className="flex justify-end">
          <div className="bg-[#6b5ce7] text-white rounded-2xl px-6 py-3">
            <p className="animate-pulse">응답 생성 중...</p>
          </div>
        </div>
      )}
    </div>
  );
}
