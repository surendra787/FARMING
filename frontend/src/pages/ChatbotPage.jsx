import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SpeechButton } from '../components/common/SpeechButton';
import api from '../services/api';
import { Send, Bot, User, Sparkles, MessageSquare, RefreshCw } from 'lucide-react';

export const ChatbotPage = () => {
  const { t, lang } = useLanguage();
  
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Namaste! I am your KrishiAI Field Doctor. Ask me anything about crop diseases, fertilizers, irrigation, or spray timing in simple language."
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (queryText = input) => {
    const q = queryText.trim();
    if (!q || loading) return;

    const userMsg = { sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat/query', { message: q, language: lang });
      setMessages(prev => [...prev, { sender: 'bot', text: res.data.reply }]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: "I am having trouble connecting to the AI server. However, for yellow leaves or crop rust, ensure soil moisture is balanced and apply balanced NPK liquid fertilizer."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const chips = [
    t('chat.chip1'),
    t('chat.chip2'),
    t('chat.chip3'),
    t('chat.chip4')
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto flex flex-col h-[calc(100vh-5rem)]">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">{t('chat.title')}</h1>
            <p className="text-xs text-slate-400">{t('chat.subtitle')}</p>
          </div>
        </div>

        <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini AI Active</span>
        </div>
      </div>

      {/* Chat Thread Area */}
      <div className="flex-1 overflow-y-auto py-6 space-y-4 pr-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              msg.sender === 'user' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-purple-600 text-white'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-emerald-500/20 text-slate-100 border border-emerald-500/30 rounded-tr-none'
                : 'glass-card bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none space-y-2'
            }`}>
              <div>{msg.text}</div>
              {msg.sender === 'bot' && (
                <div className="pt-2 flex justify-end">
                  <SpeechButton text={msg.text} />
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white">
              <Bot className="w-4 h-4" />
            </div>
            <div className="glass-card p-4 rounded-2xl rounded-tl-none border border-slate-800 text-xs text-purple-300 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Gemini AI is thinking...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {chips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(chip)}
            className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 hover:border-purple-500/40 text-xs text-slate-300 whitespace-nowrap transition-colors"
          >
            💡 {chip}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="pt-2">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('chat.placeholder')}
            className="w-full pl-4 pr-12 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-purple-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 top-2 p-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>

    </div>
  );
};
