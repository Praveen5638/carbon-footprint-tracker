'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { 
  Send, 
  Leaf, 
  Sparkles, 
  MessageSquare, 
  Trash2,
  CheckCircle,
  HelpCircle,
  HelpCircle as Shield
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatbotPage() {
  const { chatHistory, addChatMessage, clearChat } = useApp();
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickReplies = [
    "My carbon score",
    "Reduce energy tips",
    "Best transport options"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  // Initial welcome message
  useEffect(() => {
    if (chatHistory.length === 0) {
      addChatMessage({
        role: 'assistant',
        content: "Hello! I am your EcoLens AI assistant. You can ask me how to optimize your electric bill, compare transport options, or check what score category you are in today."
      });
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    addChatMessage({ role: 'user', content: text });
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...chatHistory, { role: 'user', content: text }]
        })
      });

      const data = await res.json();
      addChatMessage({
        role: 'assistant',
        content: data.content || "I couldn't process your query. Let's try again!"
      });
    } catch (err) {
      console.error(err);
      addChatMessage({
        role: 'assistant',
        content: "I'm having trouble connecting. In the meantime, did you know that replacing beef with beans reduces food carbon emissions by 80%?"
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    setInputValue('');
    handleSendMessage(text);
  };

  return (
    <div className="space-y-6 font-sans h-[calc(100vh-140px)] flex flex-col justify-between">
      
      {/* Header Banner */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <span className="text-xs font-bold text-primary-green uppercase tracking-widest">AI Conversation</span>
          <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">AI Sustainability Chatbot</h1>
        </div>

        <button
          onClick={clearChat}
          className="p-2 border border-card-border hover:bg-danger-red/10 text-muted-gray hover:text-danger-red rounded-xl transition-all"
          title="Clear Conversation"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Main chat window container */}
      <div className="flex-1 glass-panel border border-card-border rounded-3xl overflow-hidden flex flex-col bg-[#111a14]/10 dark:bg-white/[0.01]">
        
        {/* Chat header */}
        <div className="bg-[#111a14] border-b border-card-border p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="bg-primary-green/10 p-2 rounded-xl text-primary-green">
              <Leaf className="h-4 w-4 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-heading">EcoBot</h3>
              <span className="text-[8px] text-muted-gray font-bold uppercase tracking-wider flex items-center gap-0.5">
                <Sparkles className="h-2.5 w-2.5 text-accent-lime" /> Gemini 2.5 Flash
              </span>
            </div>
          </div>
          <span className="text-[8px] bg-primary-green/10 text-accent-lime border border-primary-green/20 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
            AI Assistant
          </span>
        </div>

        {/* Message feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {chatHistory.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] p-4 rounded-2xl text-xs font-semibold leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-primary-green text-white rounded-br-none shadow-md'
                    : 'bg-[#111a14] border border-card-border text-foreground rounded-bl-none'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-[#111a14] border border-card-border rounded-2xl rounded-bl-none p-4 text-xs flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-primary-green rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-primary-green rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 bg-primary-green rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Bottom panel: Quick replies & input form */}
        <div className="p-4 border-t border-card-border bg-card-bg shrink-0 space-y-4">
          
          {/* Quick reply chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {quickReplies.map((reply, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(reply)}
                className="px-3 py-1.5 rounded-lg border border-card-border hover:border-primary-green/30 text-[10px] font-bold text-muted-gray hover:text-primary-green transition-all"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex gap-3 items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me how to lower your electricity bill or commuting emissions..."
              className="flex-1 bg-brand-500/[0.03] border border-card-border rounded-xl py-3 px-4 text-xs font-semibold focus:outline-hidden focus:border-primary-green transition-colors text-foreground"
            />
            <button
              type="submit"
              className="bg-primary-green hover:bg-green-600 text-white p-3.5 rounded-xl transition-all shadow-md shadow-primary-green/15 shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
