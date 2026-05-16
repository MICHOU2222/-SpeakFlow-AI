import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { Message } from '../types';

interface ChatMessagesProps {
    messages: Message[];
    isSpeaking?: boolean;
    onRetry?: () => void;
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages, isSpeaking, onRetry }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages, isSpeaking]);

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const formatTime = (timestamp: number) => {
        return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }).format(timestamp);
    };

    return (
        <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
        >
            {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <Copy className="w-8 h-8 text-blue-500 opacity-50" />
                        </motion.div>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-slate-300">Your AI Friend is here</p>
                        <p className="text-sm">Speak or choose a topic to start practicing!</p>
                    </div>
                </div>
            )}
            
            {messages.map((message, index) => (
                <motion.div
                    key={message.id || index}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                    <div className={`flex items-end gap-2 max-w-[85%] group`}>
                        {message.role === 'assistant' && (
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-blue-500/20 mb-1">
                                AI
                            </div>
                        )}
                        
                        <div className="flex flex-col gap-1">
                            <div
                                className={`relative p-4 rounded-3xl shadow-sm ${
                                    message.role === 'user'
                                        ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-tr-none'
                                        : 'bg-white/5 text-slate-100 rounded-tl-none border border-white/10 backdrop-blur-sm'
                                }`}
                            >
                                <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                                    {message.content}
                                </p>
                                
                                {message.role === 'assistant' && (
                                    <button 
                                        onClick={() => copyToClipboard(message.content, message.id)}
                                        className="absolute -right-10 top-2 p-2 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-blue-400 opacity-0 group-hover:opacity-100 transition-all"
                                    >
                                        {copiedId === message.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                )}
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-widest text-slate-600 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                                {formatTime(message.timestamp || Date.now())}
                            </span>
                        </div>

                        {message.role === 'user' && (
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-400 border border-white/10 mb-1">
                                YOU
                            </div>
                        )}
                    </div>
                </motion.div>
            ))}

            {isSpeaking && (
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-end gap-2"
                >
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-blue-500/20 mb-1">
                        AI
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-4 rounded-3xl rounded-tl-none border border-white/10 flex items-center gap-3">
                        <div className="flex gap-1 items-center h-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: [4, 16, 4] }}
                                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }}
                                    className="w-1 bg-blue-500 rounded-full"
                                />
                            ))}
                        </div>
                        <span className="text-xs text-blue-400 font-bold uppercase tracking-widest">Speaking...</span>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ChatMessages;
