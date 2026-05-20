
import React, { useState, useRef, useEffect } from "react";
import { assets } from "../../assets/assets";
import api from "../../utils/api";

const AIChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I am your AI Assistant. Ask me anything, and I will search Google to find the answer for you!",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
        const response = await api.post("/ai/chat", { query: userMessage.text });
        const botText = response.data.success ? response.data.answer : "Sorry, I couldn't find an answer to that.";
        const source = response.data.sourceLink;
        
        setMessages((prev) => [
            ...prev,
            {
              id: prev.length + 1,
              text: botText,
              sender: "bot",
              source: source 
            },
          ]);

    } catch (error) {
        setMessages((prev) => [
            ...prev,
            {
              id: prev.length + 1,
              text: "Sorry, something went wrong while searching.",
              sender: "bot",
            },
          ]);
    } finally {
        setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[85vh] max-w-4xl mx-auto p-4 md:p-6 bg-gray-50 rounded-lg shadow-md mt-8 border border-gray-200">
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
            <img src={assets.logo} alt="AI Logo" className="w-8 h-8 md:w-10 md:h-10 rounded-full object-contain" />
          <div>
            <h1 className="text-xl font-bold text-gray-800">LMS Assistant</h1>
            <p className="text-sm text-gray-500">Powered by Google Search</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-4 scrollbar-thin scrollbar-thumb-gray-300">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm md:text-base shadow-sm ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
              }`}
            >
              {msg.text}
              {msg.source && (
                  <div className="mt-2 pt-2 border-t border-gray-100/50">
                      <a href={msg.source} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 underline hover:text-blue-700 block">
                          Source: {new URL(msg.source).hostname}
                      </a>
                  </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-5 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 bg-white p-2 rounded-full border border-gray-300 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-gray-700 placeholder-gray-400"
            placeholder="Type your question for Google..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={`p-3 rounded-full text-white transition-all ${
              input.trim()
                ? "bg-blue-600 hover:bg-blue-700 shadow-md"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 transform rotate-45 -ml-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
              />
            </svg>
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
            AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

export default AIChatbot;
