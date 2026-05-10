import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Send, Zap, Bot, User, X, Minimize2, Maximize2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { geminiService } from '@/services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  type?: 'info' | 'warning' | 'critical';
}

export function AICopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      { 
        role: 'assistant', 
        content: language === 'id' 
          ? "Saya NEXUS AI. Bagaimana saya bisa mengoptimalkan operasi Anda hari ini?" 
          : "I am NEXUS AI. How can I optimize your operations today?" 
      }
    ]);
  }, [language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const response = await geminiService.askCopilot(userMsg, { systemTime: new Date().toISOString() });
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.response,
        type: response.alertLevel 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: language === 'id' 
          ? "Koneksi ke AI Node terputus. Silakan coba lagi." 
          : "Connection to AI Node disrupted. Please retry." 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-12 right-6 z-50">
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -180 }}
          >
            <Button 
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_30px_rgba(79,70,229,0.4)] p-0"
            >
              <Zap className="w-6 h-6 fill-white text-white" />
            </Button>
          </motion.div>
        )}

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={cn(
              "bg-[#0F0F12] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col transition-all duration-300",
              isMinimized ? "h-14 w-64" : "h-[500px] w-[380px] rounded-2xl"
            )}
          >
            {/* Header */}
            <div className="h-14 border-b border-white/5 bg-white/[0.02] flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-widest">NEXUS Copilot</span>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => setIsMinimized(!isMinimized)} className="w-8 h-8 text-slate-500">
                  {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="w-8 h-8 text-slate-500">
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-sm">
                  {messages.map((msg, i) => (
                    <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
                      <div className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center shrink-0 border",
                        msg.role === 'user' ? "bg-white/10 border-white/5" : "bg-indigo-600/20 border-indigo-500/20"
                      )}>
                        {msg.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3 text-indigo-400" />}
                      </div>
                      <div className={cn(
                        "max-w-[80%] p-3 rounded-xl leading-relaxed transition-all",
                        msg.role === 'user' 
                          ? "bg-indigo-600 text-white rounded-tr-none" 
                          : "bg-white/[0.03] text-slate-300 rounded-tl-none border border-white/5 shadow-inner",
                        msg.type === 'critical' && "border-red-500/30 bg-red-500/5",
                        msg.type === 'warning' && "border-amber-500/30 bg-amber-500/5"
                      )}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="w-7 h-7 rounded-full bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center shrink-0">
                        <Bot className="w-3 h-3 text-indigo-400" />
                      </div>
                      <div className="bg-white/[0.03] p-3 rounded-xl rounded-tl-none border border-white/5">
                        <div className="flex gap-1">
                          <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                          <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                          <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/5 bg-white/[0.01]">
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="relative"
                  >
                    <Input 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={language === 'id' ? "Tanya NEXUS AI..." : "Ask NEXUS AI..."}
                      className="bg-white/5 border-white/10 text-xs font-medium pl-4 pr-12 h-10 rounded-lg focus-visible:ring-indigo-600"
                    />
                    <Button 
                      type="submit"
                      size="icon" 
                      className="absolute right-1 top-1 h-8 w-8 bg-indigo-600 text-white hover:bg-indigo-500"
                      disabled={isTyping}
                    >
                      <Send className="w-3 h-3" />
                    </Button>
                  </form>
                  <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest text-center mt-2 opacity-50">
                    Proprietary AI Logic Engine v4.2
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
