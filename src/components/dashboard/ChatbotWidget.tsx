'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { MessageSquare, X, Send, Leaf, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { chatHistory, addChatMessage } = useApp();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [chatHistory, isOpen]);

  // Open chat message if history is empty
  useEffect(() => {
    if (isOpen && chatHistory.length === 0) {
      addChatMessage({
        role: 'assistant',
        content: "Hi! I am your EcoLens Advisor. Ask me anything about carbon footprint calculators, offset metrics, or sustainable habits!"
      });
    }
  }, [isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    setInputValue('');
    addChatMessage({ role: 'user', content: userText });
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...chatHistory, { role: 'user', content: userText }]
        })
      });

      const data = await response.json();
      addChatMessage({
        role: 'assistant',
        content: data.content || "I couldn't fetch an answer right now. Try checking your internet connection!"
      });
    } catch (err) {
      console.error("Chat error:", err);
      addChatMessage({
        role: 'assistant',
        content: "I'm having trouble connecting to the eco server. In the meantime, did you know that composting reduces landfill methane emissions?"
      });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="w-80 sm:w-96 h-[450px] glass-panel rounded-3xl border border-brand-500/20 shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-brand-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1 rounded-lg">
                  <Leaf className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xs font-bold">EcoLens Advisor</h3>
                  <span className="text-[9px] text-brand-100 flex items-center gap-0.5"><Sparkles className="h-2 w-2" /> Gemini Powered</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-brand-500/[0.01]">
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 text-xs font-medium leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-brand-600 text-white rounded-br-none shadow-md'
                        : 'bg-brand-500/10 dark:bg-white/5 border border-brand-500/10 dark:border-white/5 rounded-bl-none text-foreground'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-brand-500/10 dark:bg-white/5 border border-brand-500/10 dark:border-white/5 rounded-2xl rounded-bl-none p-3 text-xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-brand-500/10 flex gap-2 items-center bg-background">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about green habits..."
                className="flex-1 bg-brand-500/[0.03] border border-brand-500/15 rounded-xl py-2 px-3 text-xs font-medium focus:outline-hidden focus:border-brand-500 transition-colors"
              />
              <button
                type="submit"
                className="bg-brand-600 hover:bg-brand-700 text-white p-2.5 rounded-xl transition-all shadow-md shadow-brand-600/15"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-brand-600 hover:bg-brand-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center pulse-glow"
        aria-label="Open chat assistant"
      >
        <MessageSquare className="h-6 w-6" />
      </button>
    </div>
  );
}
