import { Message } from '@/types/chat';

interface MessageItemProps {
  message: Message;
}

export default function MessageItem({ message }: MessageItemProps) {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`flex w-full ${
        message.role === 'user' ? 'justify-start' : 'justify-end'
      }`}
    >
      <div className="flex max-w-[85%] flex-col gap-1">
        <div
          className={`w-fit rounded-2xl px-6 py-3 ${
            message.role === 'user'
              ? 'bg-white text-gray-900'
              : 'bg-[#6b5ce7] text-white'
          }`}
        >
          <p className="whitespace-pre-wrap leading-relaxed">
            {message.content}
          </p>
        </div>
        <span
          className={`text-xs text-gray-400 px-2 ${
            message.role === 'user' ? 'text-left' : 'text-right'
          }`}
        >
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
