import ChatInterface from "@/components/chat-interface";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white shadow-sm p-4">
        <h1 className="text-2xl font-bold text-center text-gray-800">
          AI Chat Assistant
        </h1>
        <p className="text-center text-sm text-gray-500 mt-1">
          Powered by OpenAI & NestJS
        </p>
      </header>
      <main className="flex-1 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
}
