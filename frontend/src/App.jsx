import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Bot, Sparkles, MessageSquare, Plus, Menu, X, 
  Settings, HelpCircle, UserCircle, Hexagon
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Welcome to **HBeonLabs AI Core**. Initializing secure connection...\n\nI am ready to process your requests regarding our products, certifications, and industrial solutions. How can I assist you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const scrollRef = useRef(null);

  const userId = "5a9427648b0beebeb6957a4b";

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, userId }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "**Connection Error:** Core servers unreachable. Please verify backend link." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Background Mesh */}
      <div className="bg-mesh">
        <div className="mesh-blob blob-1"></div>
        <div className="mesh-blob blob-2"></div>
        <div className="mesh-blob blob-3"></div>
      </div>

      <div className="flex h-screen w-full relative z-10 font-sans text-gray-200">
        
        {/* SIDEBAR */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside 
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute lg:relative z-50 w-72 h-full glass-panel border-r border-white/5 flex flex-col"
            >
              <div className="flex flex-col h-full p-5">
                
                {/* Logo Section */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-tr from-purple-600 to-blue-500 p-2 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                      <Hexagon size={22} className="text-white" />
                    </div>
                    <span className="font-bold text-xl tracking-wide gradient-text">HBeonLabs AI</span>
                  </div>
                  <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white transition">
                    <X size={20} />
                  </button>
                </div>

                <button onClick={() => setMessages([])} className="flex items-center justify-center gap-2 w-full p-3 mb-8 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all font-medium group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Plus size={18} className="relative z-10" /> 
                  <span className="relative z-10">New Session</span>
                </button>

                <nav className="flex-1 space-y-2 overflow-y-auto pr-2">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold px-2 mb-4">Recent Transmissions</div>
                  <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-white/5 transition border border-transparent hover:border-white/5">
                    <MessageSquare size={16} className="text-purple-400" />
                    <span className="text-sm truncate font-medium text-gray-300">IoT Architecture</span>
                  </motion.div>
                </nav>

                {/* BOTTOM SIDEBAR ACTIONS */}
                <div className="mt-auto pt-6 border-t border-white/5 space-y-2">
                  <button className="flex items-center gap-3 w-full p-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                    <Settings size={18} /> System Settings
                  </button>
                  <button className="flex items-center gap-3 w-full p-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                    <HelpCircle size={18} /> Diagnostics
                  </button>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* MAIN VIEWPORT */}
        <main className="flex-1 flex flex-col relative h-full">
          
          {/* Mobile Top Bar */}
          <header className="lg:hidden flex items-center p-4 glass-panel border-b border-white/5 absolute w-full z-40">
            <button onClick={() => setIsSidebarOpen(true)} className="text-gray-300 hover:text-white transition">
              <Menu size={24} />
            </button>
            <span className="ml-4 font-bold gradient-text">HBeonLabs AI</span>
          </header>

          {/* Chat History Container */}
          <div className="flex-1 overflow-y-auto px-4 lg:px-8 pt-20 lg:pt-8 pb-32">
            <div className="max-w-4xl mx-auto space-y-8">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`flex gap-4 lg:gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-br from-purple-600 to-indigo-600 border-purple-400/30' 
                        : 'bg-[#11141c] border-white/10'
                    }`}>
                      {msg.role === 'user' ? <UserCircle size={22} className="text-white" /> : <Bot size={22} className="text-blue-400" />}
                    </div>
                    
                    <div className={`max-w-[85%] leading-relaxed p-5 rounded-2xl markdown-style prose prose-invert max-w-none ${
                      msg.role === 'user'
                        ? 'bg-purple-600/10 border border-purple-500/20 text-gray-100 rounded-tr-sm'
                        : 'glass-panel text-gray-300 rounded-tl-sm'
                    }`}>
                      <ReactMarkdown>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex gap-4 lg:gap-6 flex-row"
                >
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 bg-[#11141c] border border-white/10">
                    <Bot size={22} className="text-blue-400 animate-pulse" />
                  </div>
                  <div className="glass-panel p-5 rounded-2xl rounded-tl-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </motion.div>
              )}
              <div ref={scrollRef} className="h-4" />
            </div>
          </div>

          {/* PROMPT INPUT SECTION */}
          <div className="absolute bottom-0 left-0 w-full p-4 lg:p-8 bg-gradient-to-t from-[#030509] via-[#030509]/80 to-transparent">
            <div className="max-w-4xl mx-auto relative group">
              <div className="glass-input flex items-end gap-3 rounded-3xl p-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 pointer-events-none"></div>
                <textarea 
                  className="flex-1 bg-transparent text-gray-100 px-4 py-3 outline-none resize-none min-h-[50px] max-h-[150px] font-sans placeholder-gray-500 relative z-10"
                  placeholder="Initialize command sequence..."
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px';
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  rows={1}
                />
                <button 
                  onClick={handleSend} 
                  disabled={!input.trim() || isLoading}
                  className="p-3 mb-1 mr-1 rounded-2xl bg-white/5 text-purple-400 hover:bg-purple-500 hover:text-white transition-all disabled:opacity-50 disabled:hover:bg-white/5 disabled:hover:text-purple-400 relative z-10"
                >
                  <Send size={20} className={input.trim() ? "translate-x-0.5 -translate-y-0.5" : ""} />
                </button>
              </div>
              <div className="flex justify-center items-center gap-2 mt-4">
                <Sparkles size={12} className="text-purple-500" />
                <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-[0.15em]">
                  HBeonLabs AI • Secure Neural Interface v3.0
                </p>
                <Sparkles size={12} className="text-blue-500" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;