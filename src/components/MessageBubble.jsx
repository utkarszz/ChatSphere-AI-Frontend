export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs px-4 py-3 rounded-2xl backdrop-blur-lg 
        ${isUser
          ? "bg-cyan-500/20 border border-cyan-400/30 text-cyan-200"
          : "bg-purple-500/20 border border-purple-400/30 text-purple-200"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}