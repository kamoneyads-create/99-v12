
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Phone, Mic, Grid, Camera, Pencil, Check, CheckCheck } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'driver' | 'passenger';
  status: 'sent' | 'delivered' | 'read';
  timestamp: Date;
}

interface ChatPageProps {
  passengerName: string;
  onClose: () => void;
}

const QUICK_PHRASES = [
  "Sua localização está correta? Vou seguir o GPS.",
  "Não consigo te ligar, por favor me ligue.",
  "Olá, peguei um pouco de trânsito, por favor aguarde.",
  "Olá, cheguei ao local combinado. Estou te aguardando.",
  "Chegarei em 5 minutos."
];

const ChatPage: React.FC<ChatPageProps> = ({ passengerName, onClose }) => {
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'driver',
      status: 'sent',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageInput('');

    // 1. Wait 10 seconds for passenger to "view"
    setTimeout(() => {
      setMessages(prev => prev.map(m => 
        m.id === newMessage.id ? { ...m, status: 'read' } : m
      ));

      // 2. After viewing, wait a bit and show "typing..."
      setTimeout(() => {
        setIsTyping(true);

        // 3. Wait 10 seconds for passenger to "respond"
        setTimeout(() => {
          setIsTyping(false);
          const responseMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "Ok, estou aguardando",
            sender: 'passenger',
            status: 'read',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, responseMessage]);
        }, 10000);
      }, 1000);
    }, 10000);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-[250] bg-white flex flex-col font-sans"
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100 bg-white z-10">
        <button onClick={onClose} className="p-1 active:scale-90 transition-transform">
          <ChevronLeft className="w-7 h-7 text-gray-800" />
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-[18px] font-bold text-gray-900 capitalize">{passengerName}</h1>
          {isTyping && (
            <p className="text-[#FF8A00] text-[10px] font-bold animate-pulse">digitando...</p>
          )}
        </div>
        <button className="p-1 active:scale-90 transition-transform">
          <Phone className="w-6 h-6 text-gray-800" />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-300 opacity-50">
            <p className="text-xs font-medium">Inicie uma conversa com {passengerName}</p>
          </div>
        )}
        
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'driver' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${
              msg.sender === 'driver' 
                ? 'bg-[#FFD100] text-[#1D2126] rounded-tr-none' 
                : 'bg-gray-100 text-gray-900 rounded-tl-none'
            }`}>
              <p className="text-[14px] font-medium leading-relaxed">{msg.text}</p>
              <div className="flex items-center justify-end space-x-1 mt-1">
                <span className="text-[9px] opacity-50 font-bold">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.sender === 'driver' && (
                  msg.status === 'read' 
                    ? <CheckCheck className="w-3 h-3 text-blue-500" />
                    : <Check className="w-3 h-3 text-gray-400" />
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl px-4 py-2 rounded-tl-none flex space-x-1">
              <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-100 bg-white">
        <div className="px-4 py-3">
          <div className="flex items-center space-x-3">
            <button className="p-1 text-gray-900 active:scale-90 transition-transform">
              <Mic className="w-6 h-6" />
            </button>
            <div className="flex-1 relative">
              <input 
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(messageInput)}
                placeholder="Insira sua mensagem"
                className="w-full bg-white border border-gray-200 rounded-full py-2 px-5 text-[14px] text-gray-400 focus:outline-none focus:border-gray-300"
              />
            </div>
            <button className="p-1 text-gray-900 active:scale-90 transition-transform">
              <Grid className="w-6 h-6" />
            </button>
            <button className="p-1 text-gray-900 active:scale-90 transition-transform">
              <Camera className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Quick Phrases Section */}
        <div className="bg-white border-t border-gray-50">
          <button className="w-full flex items-center justify-center space-x-2 py-4 active:bg-gray-50 transition-colors">
            <Pencil className="w-3.5 h-3.5 text-[#FF8A00] fill-[#FF8A00]" />
            <span className="text-[#FF8A00] font-bold text-[15px]">Criar nova frase rápida</span>
          </button>

          <div className="flex flex-col">
            {QUICK_PHRASES.map((phrase, index) => (
              <button 
                key={index}
                onClick={() => handleSendMessage(phrase)}
                className="w-full text-center py-4 px-6 border-t border-gray-100 active:bg-gray-50 transition-all"
              >
                <span className="text-[15px] font-bold text-gray-900 leading-tight block">
                  {phrase}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </motion.div>
  );
};

export default ChatPage;
