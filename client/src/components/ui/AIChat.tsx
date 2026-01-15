import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

type Message = {
  role: "ai" | "user";
  text: string;
  type?: "options" | "text";
  options?: string[];
};

let externalAddOrder: (item: string) => void = () => {};

export const addOrderToAI = (item: string) => {
  externalAddOrder(item);
};

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "ai", 
      text: "Welcome to Fabrika Astoria. I am your concierge. Would you like to book a table, view tonight's specials, or inquire about bottle service?",
      type: "options",
      options: ["Book a Table", "Tonight's Specials", "Bottle Service"]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    externalAddOrder = (item: string) => {
      setIsOpen(true);
      setMessages(prev => [...prev, { 
        role: "ai", 
        text: `Excellent choice! I've added ${item} to your pre-order list. Would you like to add anything else or proceed to checkout?`,
        type: "options",
        options: ["Add more items", "Proceed to Checkout", "Make Reservation"]
      }]);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text: string = inputValue) => {
    const messageText = text || inputValue;
    if (!messageText.trim()) return;
    
    setMessages(prev => [...prev, { role: "user", text: messageText }]);
    setInputValue("");
    
    setTimeout(() => {
      let response: Message = { role: "ai", text: "I'll check that for you right away." };
      
      if (messageText.includes("Book a Table") || messageText.includes("Make Reservation")) {
        response = { 
          role: "ai", 
          text: "Excellent choice. For which evening shall I check availability?",
          type: "options",
          options: ["Tonight", "Tomorrow", "Saturday Night"]
        };
      } else if (messageText.includes("Tonight's Specials")) {
        response = {
          role: "ai",
          text: "Tonight's Highlight: Hand-cut A5 Wagyu Tartare with gold leaf and shaved black truffles. Would you like me to hold a portion for your table?",
          type: "options",
          options: ["Yes, please", "View full menu"]
        };
      } else if (messageText.includes("Checkout")) {
        response = {
          role: "ai",
          text: "Your order is ready. Please confirm your table reservation to finalize the pre-order.",
          type: "options",
          options: ["Confirm Reservation", "Talk to Host"]
        };
      } else {
        response = {
          role: "ai",
          text: "Your request has been forwarded to our VIP hosting team. They will contact you shortly."
        };
      }
      
      setMessages(prev => [...prev, response]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-6 w-[350px] md:w-[300px] glass-panel rounded-2xl overflow-hidden flex flex-col shadow-2xl bg-[#0D0D0D]/95 border border-primary/20 pointer-events-auto"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0D0D0D] rounded-full" />
                </div>
                <div>
                  <h3 className="text-white font-serif tracking-wide text-lg">Fabrika AI Assistant</h3>
                  <span className="text-[10px] text-green-500 uppercase tracking-[0.2em] font-bold">Online</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div 
              ref={scrollRef}
              className="h-[250px] overflow-y-auto p-5 space-y-6 hide-scrollbar bg-gradient-to-b from-transparent to-black/20"
            >
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary text-black font-medium rounded-2xl rounded-tr-none shadow-lg shadow-primary/10' 
                      : 'bg-white/[0.05] text-white/90 border border-white/10 rounded-2xl rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                  
                  {msg.role === 'ai' && msg.options && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {msg.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleSend(opt)}
                          className="px-4 py-2 rounded-full border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-all duration-300 backdrop-blur-sm"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5 bg-black/40 flex items-center gap-3">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Message concierge..."
                className="flex-1 bg-white/5 rounded-full px-5 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 placeholder:text-white/20 font-sans border border-white/5"
              />
              <button 
                onClick={() => handleSend()}
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black hover:scale-105 transition-transform shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={false}
        animate={{ scale: isOpen ? 0.9 : 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 rounded-full flex items-center justify-center border border-primary/30 text-primary bg-[#0D0D0D] shadow-2xl shadow-primary/20 pointer-events-auto group overflow-hidden"
      >
        <div className="absolute inset-0 bg-primary/10 animate-ping opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {isOpen ? (
          <X className="w-7 h-7 relative z-10" />
        ) : (
          <div className="relative z-10">
            <Sparkles className="w-7 h-7" />
          </div>
        )}
      </motion.button>
    </div>
  );
}