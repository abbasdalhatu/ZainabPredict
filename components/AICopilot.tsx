import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Link as LinkIcon } from 'lucide-react';
import { IChatMessage } from '../types';
import { streamMarketAnalysis } from '../services/geminiService';

interface AICopilotProps {
  userName: string;
}

const AICopilot: React.FC<AICopilotProps> = ({ userName }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<IChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Hello ${userName}. I'm your Market Intelligence Assistant for the Nigerian Exchange. Ask me about grain prices in Kano, harvest forecasts for Benue, or logistics updates.`,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!query.trim() || isTyping) return;

    const userMsg: IChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    const modelMsgId = (Date.now() + 1).toString();
    // Placeholder for model message
    setMessages(prev => [...prev, {
      id: modelMsgId,
      role: 'model',
      text: '',
      timestamp: new Date()
    }]);

    await streamMarketAnalysis(
      userMsg.text,
      (currentText) => {
        setMessages(prev => prev.map(msg => 
          msg.id === modelMsgId ? { ...msg, text: currentText } : msg
        ));
      },
      (sources) => {
        setMessages(prev => prev.map(msg => 
            msg.id === modelMsgId ? { ...msg, sources } : msg
        ));
        setIsTyping(false);
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <h2 className="font-semibold text-slate-800 flex items-center gap-2">
          <Bot className="w-5 h-5 text-green-600" />
          Market Intelligence
        </h2>
        <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">Gemini 3 Powered</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50/50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-green-600 text-white rounded-br-none' 
                : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
            }`}>
              <div className="flex items-center gap-2 mb-1 opacity-80">
                {msg.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                <span className="text-[10px] font-medium uppercase tracking-wider">
                  {msg.role === 'model' ? 'Analyst' : 'You'}
                </span>
              </div>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {msg.text}
              </div>
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 mb-2">Sources:</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-1 text-[10px] bg-slate-100 hover:bg-slate-200 text-green-600 px-2 py-1 rounded transition-colors"
                      >
                        <LinkIcon className="w-3 h-3" />
                        <span className="truncate max-w-[150px]">{source.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about prices, logistics, or draft a deal..."
            className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none h-14 text-sm"
            disabled={isTyping}
          />
          <button
            onClick={handleSend}
            disabled={!query.trim() || isTyping}
            className="absolute right-2 top-2 p-2 text-green-600 hover:bg-green-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {['Maize Price in Dawanau', 'Soybean Harvest Forecast', 'Transport costs Lagos-Kano', 'Draft Sales Contract'].map(suggestion => (
                <button 
                    key={suggestion}
                    onClick={() => setQuery(suggestion)}
                    className="text-xs whitespace-nowrap px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
                >
                    {suggestion}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AICopilot;