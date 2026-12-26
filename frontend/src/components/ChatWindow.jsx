import { useState } from "react";

import {
  Send,
  Sparkles
} from "lucide-react";

import MessageBubble from "./MessageBubble.jsx";

function ChatWindow() {

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm DocuMind AI. Upload a document and ask me questions about it. I'll help you understand its contents."
    }
  ]);

  const [input, setInput] = useState("");

  // Handle sending a message
  const handleSend = (event) => {

    event.preventDefault();

    if (!input.trim()) return;

    const newMessage = {
      role: "user",
      content: input.trim()
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      newMessage
    ]);

    setInput("");

  };

  return (

    <div className="w-full max-w-4xl mx-auto mt-12">

      {/* Chat Heading */}
      <div className="flex items-center gap-3 mb-6">

        <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">

          <Sparkles className="text-violet-400" />

        </div>

        <div>
          <h3 className="font-semibold text-lg">
            Ask DocuMind
          </h3>

          <p className="text-xs text-gray-500">
            Your document assistant
          </p>
        </div>

      </div>

      {/* Messages Area */}
      <div className="bg-[#11151D] border border-[#282F3C] rounded-2xl p-6 min-h-[300px]">

        {messages.map((message, index) => (

          <MessageBubble
            key={index}
            message={message}
          />

        ))}

      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-3 mt-4 bg-[#151923] border border-[#353D4D] rounded-xl p-3"
      >

        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask something about your document..."
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500 px-2"
        />

        <button
          type="submit"
          disabled={!input.trim()}
          className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed p-3 rounded-lg transition-colors"
        >

          <Send size={18} />

        </button>

      </form>

      <p className="text-xs text-gray-600 text-center mt-3">
        AI-generated responses will be enabled in a later phase.
      </p>

    </div>

  );
}

export default ChatWindow;