import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Sparkles, MessageCircle, X, ChevronDown, Mic, MicOff } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef(null);

  const userId = "5a9427648b0beebeb6957a4b"; 

  // Auto-scroll logic
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Speech to Text Logic (Frontend Only)
  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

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
      setMessages(prev => [...prev, { role: 'assistant', content: "Server Error. Check your backend." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans selection:bg-blue-500/30">
      
      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="mb-4 w-[380px] h-[600px] bg-[#1a1c23] rounded-3xl shadow-2xl border border-white/10 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <header className="p-4 bg-linear-to-r from-blue-600 to-indigo-700 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl shadow-inner">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-wide">Chatbot</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[10px] opacity-80 uppercase tracking-tighter font-bold text-white">System Live</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1.5 rounded-lg transition-all">
              <ChevronDown size={20} />
            </button>
          </header>

          {/* Chat Area */}
          <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0f1115]">
            {messages.length === 0 && (
              <div className="text-center mt-16 space-y-3 opacity-30">
                <Bot size={48} className="mx-auto text-blue-400" />
                <p className="text-xs uppercase tracking-widest font-black">Memory Sync Active</p>
                <p className="text-[10px]">Ask about user metadata or PDF context.</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-gray-800 text-gray-200 rounded-tl-none border border-white/5'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-1.5 p-2 items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
              </div>
            )}
            <div ref={scrollRef} />
          </main>

          {/* Input Area */}
          <footer className="p-4 bg-[#1a1c23] border-t border-white/5">
            <div className={`flex items-center gap-2 bg-gray-900/80 rounded-2xl border transition-all p-1 pr-2 ${isListening ? 'border-red-500 ring-1 ring-red-500/20' : 'border-white/10'}`}>
              
              {/* STT Button */}
              <button 
                onClick={handleListen}
                className={`p-2.5 rounded-xl transition-all ${isListening ? 'text-red-500 animate-pulse bg-red-500/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>

              <input 
                className="flex-1 bg-transparent text-sm p-2 outline-none text-white placeholder:text-gray-600 caret-blue-500"
                placeholder={isListening ? "Listening..." : "Type or speak..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />

              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-blue-600 hover:bg-blue-500 p-2.5 rounded-xl text-white transition-all disabled:opacity-20 shadow-lg shadow-blue-600/20 active:scale-95"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[9px] text-center text-gray-700 mt-2 font-mono uppercase tracking-widest">Apar-Secure v1.0</p>
          </footer>
        </div>
      )}

      {/* FLOATING ACTION BUTTON */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-[0_10px_40px_rgba(37,99,235,0.4)] transition-all duration-500 hover:scale-110 active:scale-90 ${
          isOpen ? 'bg-gray-800 -rotate-90' : 'bg-linear-to-tr from-blue-600 to-indigo-600 hover:shadow-blue-500/50'
        }`}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} fill="currentColor" />}
      </button>

    </div>
  );
}

export default App;