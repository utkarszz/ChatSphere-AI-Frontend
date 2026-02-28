import { useState, useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { role: "system", content: "You are helpful." }
  ]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex flex-col w-full h-full min-w-[300px]">

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages
          .filter(msg => msg.role !== "system")
          .map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-purple-500/20 border border-purple-400/30 text-purple-200 px-4 py-3 rounded-2xl flex space-x-2">
              <span className="animate-bounce">•</span>
              <span className="animate-bounce delay-150">•</span>
              <span className="animate-bounce delay-300">•</span>
            </div>
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      <ChatInput
        messages={messages}
        setMessages={setMessages}
        setLoading={setLoading}
      />
    </div>
  );
}