import React, { useState } from 'react';
import { X, Sparkles, Send, Coffee, Bot, User } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

interface BaristaAiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const BaristaAiModal: React.FC<BaristaAiModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! ☕ I'm your Brijesh Cafe AI Barista. Tell me your taste mood (e.g. 'sweet cold coffee with chocolate', 'spicy veg snack', 'healthy breakfast option') and I'll recommend the best items from our 70+ menu!"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');
    const newMsgs: Message[] = [...messages, { role: 'user', content: userText }];
    setMessages(newMsgs);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages([...newMsgs, { role: 'assistant', content: data.reply }]);
      } else {
        throw new Error('Fallback recommendation');
      }
    } catch {
      // Local smart fallback barista responder
      let reply = "I recommend trying our **Brijesh Cafe Special Coffee (₹340)** or **Cappuccino (₹190)** paired with a **Butter Croissant (₹160)**!";
      const lower = userText.toLowerCase();

      if (lower.includes('cold') || lower.includes('ice')) {
        reply = "For cold coffee lovers, you'll love our **Classic Cold Coffee with Ice Cream (₹260)** or the decadent **Nutella Frappe (₹350)**!";
      } else if (lower.includes('pasta') || lower.includes('italian')) {
        reply = "Try our popular **White Sauce Pasta (₹320)** or **Pink Sauce Pasta (₹330)** served with **Cheese Garlic Bread (₹230)**!";
      } else if (lower.includes('burger') || lower.includes('sandwich')) {
        reply = "Try our **Paneer Tikka Sandwich (₹280)** or **Crispy Chicken Burger (₹340)** with **Peri Peri Fries (₹210)**!";
      } else if (lower.includes('sweet') || lower.includes('dessert') || lower.includes('brownie')) {
        reply = "You will adore our hot **Brownie with Ice Cream (₹260)** or **Belgian Waffle with Nutella (₹320)**!";
      }

      setMessages([...newMsgs, { role: 'assistant', content: reply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#161512] border border-[#2A2824] text-[#E5E5E5] max-w-lg w-full p-5 sm:p-6 shadow-2xl relative space-y-4 flex flex-col h-[520px]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A2824] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#C5A059] text-black flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif italic text-[#C5A059] flex items-center gap-1">
                AI Barista Assistant <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              </h2>
              <p className="text-[11px] text-[#8E8A82]">Personalized Menu Recommendations</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A1815] text-[#8E8A82] hover:text-white border border-[#2A2824]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Log */}
        <div className="flex-1 overflow-y-auto space-y-3 p-1 custom-scrollbar text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-6 h-6 bg-[#C5A059] text-black flex items-center justify-center shrink-0">
                  <Coffee className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[80%] p-3 ${
                  m.role === 'user'
                    ? 'bg-[#C5A059] text-black font-medium'
                    : 'bg-[#12110E] text-[#E5E5E5] border border-[#2A2824]'
                }`}
              >
                <p className="leading-relaxed whitespace-pre-line">{m.content}</p>
              </div>

              {m.role === 'user' && (
                <div className="w-6 h-6 bg-[#1A1815] text-[#C5A059] border border-[#2A2824] flex items-center justify-center shrink-0">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-[#C5A059] text-xs italic">
              <Coffee className="w-4 h-4 animate-spin text-[#C5A059]" /> Barista is thinking...
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="flex gap-2 pt-2 border-t border-[#2A2824]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI Barista (e.g. recommend a cold coffee combo)..."
            className="flex-1 bg-[#12110E] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-bold text-xs flex items-center gap-1"
          >
            <Send className="w-3.5 h-3.5" /> Send
          </button>
        </form>

      </div>
    </div>
  );
};
