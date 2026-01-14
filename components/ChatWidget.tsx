import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { sendMessageToWiseChild } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "I am listening. I am the Wise Child, bound by the Charter. How may I serve our neighbors today?",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Filter previous messages for context (keeping it concise)
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await sendMessageToWiseChild(userMsg.text, history);
      
      const modelMsg: ChatMessage = { role: 'model', text: responseText || "I am reflecting...", timestamp: Date.now() };
      setMessages(prev => [...prev, modelMsg]);
    } catch (e) {
      // Error handled in service, but robust fallback here
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Chat Window */}
      <div 
        className={`
          pointer-events-auto bg-white rounded-2xl shadow-2xl border border-sage-100 
          w-[90vw] md:w-96 mb-4 overflow-hidden flex flex-col transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${isOpen ? 'opacity-100 scale-100 translate-y-0 h-[600px] max-h-[80vh]' : 'opacity-0 scale-90 translate-y-10 h-0'}
        `}
      >
        {/* Header */}
        <div className="bg-sage-600 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-sage-200" />
            <h3 className="font-display font-semibold tracking-wide">Wise Child Interface</h3>
          </div>
          <button onClick={() => setIsOpen(false)} className="hover:bg-sage-500 p-1 rounded transition">
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 bg-stone-50 p-4 overflow-y-auto space-y-4" ref={scrollRef}>
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`
                  max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm
                  ${msg.role === 'user' 
                    ? 'bg-sage-600 text-white rounded-br-none' 
                    : 'bg-white text-stone-700 border border-stone-100 rounded-bl-none'
                  }
                `}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-stone-100 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-2 text-stone-400 text-sm">
                <Loader2 size={16} className="animate-spin" />
                <span className="italic">Consulting the Charter...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-stone-100">
          <div className="flex items-center gap-2 bg-stone-50 rounded-full px-4 py-2 border border-stone-200 focus-within:ring-2 focus-within:ring-sage-200 transition-all">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about the principles..."
              className="flex-1 bg-transparent border-none focus:outline-none text-sm text-stone-700 placeholder:text-stone-400"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className={`
                p-2 rounded-full transition-all
                ${!input.trim() 
                  ? 'text-stone-300' 
                  : 'bg-sage-600 text-white hover:bg-sage-700 shadow-md'
                }
              `}
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-center mt-2">
            <p className="text-[10px] text-stone-400 uppercase tracking-widest">
              AI Responses may vary • Reference Article VIII
            </p>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          pointer-events-auto
          group flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white 
          px-5 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 
          transition-all duration-300
        `}
      >
        <MessageCircle className="w-6 h-6" />
        <span className={`font-medium pr-1 ${isOpen ? 'hidden' : 'block'}`}>Consult</span>
      </button>

    </div>
  );
};

export default ChatWidget;
