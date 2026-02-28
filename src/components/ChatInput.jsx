import { useState } from "react";
import axios from "axios";

export default function ChatInput({ messages, setMessages, setLoading }) {
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: input }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://genai-backend-k8zn.onrender.com/api/chat",
        { messages: updatedMessages }
      );

      setMessages([
        ...updatedMessages,
        response.data.reply
      ]);

    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="border-t border-white/10 p-4 space-y-3">

      <div className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
        />

        <button
          onClick={sendMessage}
          className="px-6 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-200 hover:bg-cyan-500/30 transition"
        >
          Send
        </button>
      </div>

      {/* Feedback Section */}
      <div className="text-center text-sm text-gray-400">
        Wanna give feedback?{" "}
        <a
          href="mailto:utkarzz1705@gmail.com"
          className="text-cyan-400 hover:text-cyan-300 underline"
        >
          Click here
        </a>
      </div>

    </div>
  );
}