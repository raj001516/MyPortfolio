import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: "Hi! I'm Raj's AI Assistant. Ask me anything about his skills, projects, or experience!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Create a placeholder for the bot response
    const botMessageId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: botMessageId,
      role: 'model',
      text: '',
      isStreaming: true
    }]);

    try {
      const stream = sendMessageToGemini(userMessage.text);
      let accumulatedText = '';

      for await (const chunk of stream) {
        accumulatedText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === botMessageId 
            ? { ...msg, text: accumulatedText }
            : msg
        ));
      }
      
      setMessages(prev => prev.map(msg => 
        msg.id === botMessageId 
          ? { ...msg, isStreaming: false }
          : msg
      ));

    } catch (error) {
       console.error(error);
       setMessages(prev => prev.map(msg => 
        msg.id === botMessageId 
          ? { ...msg, text: "Sorry, I encountered an error. Please try again.", isStreaming: false }
          : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full bg-teal text-navy shadow-xl hover:-translate-y-1 transition-all duration-300 ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open AI Chat"
      >
        <MessageCircle size={28} />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-pulse"></span>
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-0 right-0 z-50 w-full sm:w-96 sm:bottom-6 sm:right-6 bg-light-navy border border-lightest-navy rounded-t-lg sm:rounded-lg shadow-2xl flex flex-col transition-all duration-300 transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'}`}
        style={{ height: '500px', maxHeight: '100vh' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-lightest-navy bg-light-navy rounded-t-lg">
          <div className="flex items-center gap-3">
            <div className="bg-teal/10 p-2 rounded-full border border-teal/20">
              <Bot size={20} className="text-teal" />
            </div>
            <div>
              <h3 className="font-bold text-lightest-slate text-sm font-mono">AI Assistant</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
                <span className="text-[10px] text-teal font-mono uppercase tracking-wide">Online</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
                onClick={() => setIsOpen(false)} 
                className="text-slate hover:text-teal p-1 rounded transition-colors"
            >
                <Minimize2 size={18} />
            </button>
            <button 
                onClick={() => setIsOpen(false)}
                className="text-slate hover:text-teal p-1 rounded transition-colors"
            >
                <X size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-navy custom-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${msg.role === 'user' ? 'bg-teal text-navy border-teal' : 'bg-light-navy text-teal border-teal/20'}`}>
                  {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div 
                  className={`p-3 rounded text-sm leading-relaxed font-sans ${
                    msg.role === 'user' 
                      ? 'bg-teal text-navy rounded-tr-none' 
                      : 'bg-light-navy text-lightest-slate rounded-tl-none border border-lightest-navy'
                  }`}
                >
                  {msg.text}
                  {msg.isStreaming && <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-teal animate-pulse"></span>}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-light-navy border-t border-lightest-navy rounded-b-lg">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Raj..."
              disabled={isLoading}
              className="w-full bg-navy border border-lightest-navy text-lightest-slate placeholder-slate rounded py-3 pl-4 pr-12 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-all disabled:opacity-50 text-sm font-sans"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 p-1.5 text-teal hover:bg-teal/10 rounded transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="text-center mt-2">
            <span className="text-[10px] text-slate font-mono">Powered by Google Gemini</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatBot;