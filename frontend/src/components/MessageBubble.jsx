import { Bot, User } from "lucide-react";

function MessageBubble({ message }) {

  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? "flex-row-reverse" : "flex-row"}`}>

      {/* Avatar */}
      <div className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${
        isUser
          ? "bg-violet-500/20 text-violet-300"
          : "bg-[#222735] text-green-400"
      }`}>

        {isUser ? <User size={18} /> : <Bot size={18} />}

      </div>

      {/* Message */}
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
        isUser
          ? "bg-violet-600 text-white rounded-tr-sm"
          : "bg-[#1A202B] text-gray-200 border border-[#282F3C] rounded-tl-sm"
      }`}>

        <p className="text-xs font-semibold mb-2 opacity-70">
          {isUser ? "You" : "DocuMind AI"}
        </p>

        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>

      </div>

    </div>
  );
}

export default MessageBubble;