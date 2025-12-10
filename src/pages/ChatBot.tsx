import React, { useState, useEffect, useRef } from "react";
import { Send, Loader, Bot, AlertTriangle, User } from "lucide-react";

interface Message {
  id: string;
  text: string | null;
  sender: "user" | "bot";
  timestamp: Date;
  buttons?: { title: string; payload: string }[];
}

const RASA_API_URL = "http://127.0.0.1:5005/webhooks/rest/webhook";
const SENDER_ID = `user_${Math.random().toString(36).substring(2, 9)}`;

const ChatMessage = ({ message, onButtonClick }: any) => {
  const isUser = message.sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}>
      <div className="flex items-start space-x-3 max-w-lg">
        {!isUser && (
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2.5 rounded-full shadow-md">
            <Bot className="h-5 w-5 text-white" />
          </div>
        )}

        <div className="flex-1 space-y-2">
          {message.text && (
            <div
              className={`rounded-2xl px-5 py-3 shadow-sm border ${
                isUser
                  ? "bg-white border-gray-200"
                  : "bg-gradient-to-r from-blue-50 to-teal-50 border-blue-100"
              }`}
            >
              <p className="text-gray-800" style={{ whiteSpace: "pre-wrap" }}>
                {message.text}
              </p>
            </div>
          )}

          {message.buttons && (
            <div className="flex flex-wrap gap-2 pt-2">
              {message.buttons.map((btn: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => onButtonClick(btn.payload, btn.title)}
                  className="bg-white border border-blue-500 text-blue-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-50"
                >
                  {btn.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {isUser && (
          <div className="bg-gray-200 p-2.5 rounded-full shadow-md">
            <User className="h-5 w-5 text-gray-700" />
          </div>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "👋 Hello! I’m your AI Health Assistant 🩺.\nAsk me anything!",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendToRasa = async (message: string) => {
    setIsTyping(true);
    try {
      const response = await fetch(RASA_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: SENDER_ID,
          message: message,
        }),
      });

      const data = await response.json();
      setIsTyping(false);

      data.forEach((msg: any) => {
        const botMsg: Message = {
          id: Date.now().toString(),
          text: msg.text || null,
          sender: "bot",
          timestamp: new Date(),
          buttons: msg.buttons || [],
        };

        setMessages((prev) => [...prev, botMsg]);
      });
    } catch (err) {
      setIsTyping(false);
      console.error(err);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    sendToRasa(input);
    setInput("");
  };

  const handleButtonClick = (payload: string, title: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: title,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    sendToRasa(payload);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    sendToRasa("/greet"); // same as HTML version
  }, []);

  return (
    <div className="h-[calc(100vh)] flex flex-col bg-gray-50 font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center space-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg text-white">
              🩺
            </span>
            <h1 className="text-xl font-bold text-gray-800">AI Health Assistant</h1>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} onButtonClick={handleButtonClick} />
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3 max-w-lg">
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2.5 rounded-full shadow-md">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div className="bg-white rounded-2xl px-5 py-4 shadow-sm border flex items-center">
                  <Loader className="h-5 w-5 animate-spin text-blue-600 mr-3" />
                  <span className="text-gray-500 text-sm">Assistant is typing...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Box */}
      <div className="bg-white border-t border-gray-200 px-4 py-4 shadow-inner-lg">
        <div className="max-w-4xl mx-auto flex items-end space-x-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 resize-none"
            rows={1}
            style={{ minHeight: "50px" }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;