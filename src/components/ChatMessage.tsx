import React from 'react';
import { User, Bot } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex items-start space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
      <div className={`p-2 rounded-full ${isBot ? 'bg-blue-600' : 'bg-gray-600'}`}>
        {isBot ? (
          <Bot className="h-4 w-4 text-white" />
        ) : (
          <User className="h-4 w-4 text-white" />
        )}
      </div>
      
      <div className={`flex-1 ${isBot ? 'max-w-3xl' : 'max-w-2xl'} ${isBot ? '' : 'flex justify-end'}`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isBot
              ? 'bg-white border border-gray-200'
              : 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
          }`}
        >
          <div className={`whitespace-pre-wrap leading-relaxed ${isBot ? 'text-gray-800' : 'text-white'}`}>
            {message.text}
          </div>
          <div className={`text-xs mt-2 ${isBot ? 'text-gray-500' : 'text-blue-100'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;