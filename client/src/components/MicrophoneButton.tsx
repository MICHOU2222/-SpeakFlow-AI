import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Loader2 } from 'lucide-react';

interface MicrophoneButtonProps {
    isRecording: boolean;
    isProcessing: boolean;
    onStartRecording: () => void;
    onStopRecording: () => void;
}

const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({
    isRecording,
    isProcessing,
    onStartRecording,
    onStopRecording,
}) => {
    return (
        <div className="flex flex-col items-center justify-center gap-6 py-4">
            <div className="relative">
                <AnimatePresence>
                    {isRecording && (
                        <>
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ 
                                    scale: [1, 2.5, 1],
                                    opacity: [0.5, 0, 0.5]
                                }}
                                transition={{ 
                                    repeat: Infinity, 
                                    duration: 2,
                                    ease: "easeInOut"
                                }}
                                className="absolute inset-0 bg-blue-500 rounded-full"
                            />
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ 
                                    scale: [1, 1.8, 1],
                                    opacity: [0.3, 0, 0.3]
                                }}
                                transition={{ 
                                    repeat: Infinity, 
                                    duration: 1.5,
                                    ease: "easeInOut",
                                    delay: 0.2
                                }}
                                className="absolute inset-0 bg-indigo-500 rounded-full"
                            />
                        </>
                    )}
                </AnimatePresence>

                <button
                    onClick={isRecording ? onStopRecording : onStartRecording}
                    disabled={isProcessing}
                    className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 transform active:scale-95 ${
                        isRecording 
                            ? 'bg-red-500 scale-110 shadow-[0_0_30px_rgba(239,68,68,0.5)]' 
                            : isProcessing
                            ? 'bg-slate-800 cursor-not-allowed border border-white/10'
                            : 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:scale-105'
                    }`}
                >
                    {isProcessing ? (
                        <div className="relative">
                            <Loader2 className="w-10 h-10 animate-spin text-white" />
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                className="absolute inset-[-10px] border-2 border-t-blue-400 border-r-transparent border-b-transparent border-l-transparent rounded-full"
                            />
                        </div>
                    ) : isRecording ? (
                        <Square className="w-10 h-10 text-white fill-current animate-pulse" />
                    ) : (
                        <Mic className="w-10 h-10 text-white" />
                    )}
                </button>
            </div>
            
            <div className="flex flex-col items-center gap-1">
                <p className={`text-sm font-black uppercase tracking-widest transition-colors duration-300 ${
                    isRecording ? 'text-red-400' : isProcessing ? 'text-blue-400' : 'text-slate-500'
                }`}>
                    {isProcessing 
                        ? 'AI is Thinking...' 
                        : isRecording 
                        ? 'Listening Now' 
                        : 'Tap to Speak'}
                </p>
                {isRecording && (
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter"
                    >
                        Click again to stop
                    </motion.p>
                )}
            </div>
        </div>
    );
};

export default MicrophoneButton;
