import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { 
    MessageSquare, 
    Trash2, 
    Settings as SettingsIcon, 
    Book, 
    Flame, 
    X,
    Check,
} from 'lucide-react';
import MicrophoneButton from './components/MicrophoneButton';
import ChatMessages from './components/ChatMessages';
import { Message, Settings, WordEntry, StreakData, Topic } from './types';
import { PERSONALITIES, TOPICS, VOICES } from './constants';

const API_BASE = 'http://localhost:5000/api';

const WordMemory: React.FC<{
    wordMemory: WordEntry[];
    toggleFavorite: (word: string) => void;
    toggleLearned: (word: string) => void;
    deleteWord: (word: string) => void;
}> = ({ wordMemory, toggleFavorite, toggleLearned, deleteWord }) => {
    const [search, setSearch] = useState('');
    const filteredWords = wordMemory.filter(w => 
        w.word.toLowerCase().includes(search.toLowerCase()) || 
        w.arabic.includes(search)
    );

    return (
        <div className="flex-1 overflow-y-auto p-6 space-y-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Book className="w-6 h-6 text-blue-500" />
                    Word Memory
                </h2>
                <span className="text-sm text-slate-400">{wordMemory.length} words</span>
            </div>

            <div className="relative">
                <input 
                    type="text"
                    placeholder="Search words..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-4 pl-12 rounded-2xl bg-white/5 border border-white/10 text-slate-200 focus:outline-none focus:border-blue-500"
                />
                <Book className="absolute left-4 top-4 w-5 h-5 text-slate-500" />
            </div>

            {filteredWords.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500 text-center space-y-4">
                    <p>No words found.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {filteredWords.map((entry) => (
                        <div key={entry.word} className="p-4 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-2 hover:bg-white/10 transition-all group">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-black text-blue-400">{entry.word}</h3>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => toggleFavorite(entry.word)}
                                        className={`p-2 rounded-xl transition-colors ${entry.favorite ? 'bg-pink-500/20 text-pink-500' : 'bg-white/5 text-slate-500 hover:text-pink-500'}`}
                                    >
                                        <Flame className={`w-4 h-4 ${entry.favorite ? 'fill-current' : ''}`} />
                                    </button>
                                    <button 
                                        onClick={() => toggleLearned(entry.word)}
                                        className={`p-2 rounded-xl transition-colors ${entry.learned ? 'bg-green-500/20 text-green-500' : 'bg-white/5 text-slate-500 hover:text-green-500'}`}
                                    >
                                        <Check className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => deleteWord(entry.word)}
                                        className="p-2 rounded-xl bg-white/5 text-slate-500 hover:bg-red-500/20 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 uppercase tracking-tighter">Arabic</span>
                                <p className="text-slate-200 font-bold text-lg">{entry.arabic}</p>
                            </div>
                            <p className="text-slate-400 text-sm italic bg-black/20 p-3 rounded-2xl mt-1">"{entry.example}"</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const AppSettings: React.FC<{
    settings: Settings;
    setSettings: React.Dispatch<React.SetStateAction<Settings>>;
    clearChat: () => void;
}> = ({ settings, setSettings, clearChat }) => (
    <div className="flex-1 overflow-y-auto p-6 space-y-8 animate-in slide-in-from-right duration-300">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-blue-500" />
            Settings
        </h2>

        <div className="space-y-6">
            <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">AI Personality</label>
                <div className="grid grid-cols-1 gap-2">
                    {PERSONALITIES.map(p => (
                        <button
                            key={p.id}
                            onClick={() => setSettings(prev => ({ ...prev, personality: p.id }))}
                            className={`p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                                settings.personality === p.id 
                                    ? 'bg-blue-600/20 border-blue-500' 
                                    : 'bg-white/5 border-white/10 hover:border-white/20'
                            }`}
                        >
                            <span className="text-2xl">{p.emoji}</span>
                            <div className="text-left">
                                <p className="font-bold text-slate-200">{p.name}</p>
                                <p className="text-xs text-slate-400 line-clamp-1">{p.prompt.substring(0, 60)}...</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">AI Voice</label>
                <select 
                    value={settings.voice}
                    onChange={(e) => setSettings(prev => ({ ...prev, voice: e.target.value }))}
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-200 focus:outline-none focus:border-blue-500 appearance-none"
                >
                    {VOICES.map(v => (
                        <option key={v.id} value={v.id}>{v.name}</option>
                    ))}
                </select>
            </div>

            <div className="space-y-3">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Speaking Speed</label>
                    <span className="text-blue-400 font-bold">{settings.speakingSpeed}x</span>
                </div>
                <input 
                    type="range" min="0.5" max="2" step="0.1"
                    value={settings.speakingSpeed}
                    onChange={(e) => setSettings(prev => ({ ...prev, speakingSpeed: parseFloat(e.target.value) }))}
                    className="w-full accent-blue-500"
                />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                <div>
                    <p className="font-bold text-slate-200">Autoplay Voice</p>
                    <p className="text-xs text-slate-400">Automatically play AI responses</p>
                </div>
                <button 
                    onClick={() => setSettings(prev => ({ ...prev, autoplayVoice: !prev.autoplayVoice }))}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.autoplayVoice ? 'bg-blue-500' : 'bg-slate-700'}`}
                >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${settings.autoplayVoice ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
            </div>

            <button 
                onClick={clearChat}
                className="w-full p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 font-bold hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
            >
                <Trash2 className="w-5 h-5" />
                Clear Chat History
            </button>
        </div>
    </div>
);

const App: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'chat' | 'words' | 'settings'>('chat');
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
    const [showTopicSelector, setShowTopicSelector] = useState(true);
    const [settings, setSettings] = useState<Settings>(() => {
        const saved = localStorage.getItem('settings');
        return saved ? JSON.parse(saved) : {
            personality: 'Chill Friend',
            voice: 'en-US-GuyNeural',
            speakingSpeed: 1,
            autoplayVoice: true
        };
    });
    const [wordMemory, setWordMemory] = useState<WordEntry[]>(() => {
        const saved = localStorage.getItem('word_memory');
        return saved ? JSON.parse(saved) : [];
    });
    const [streak, setStreak] = useState<StreakData>(() => {
        const saved = localStorage.getItem('streak');
        return saved ? JSON.parse(saved) : { count: 0, lastDate: '', achievements: [] };
    });

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const savedMessages = localStorage.getItem('chat_history');
        if (savedMessages) {
            try {
                const parsed = JSON.parse(savedMessages);
                setMessages(parsed);
                if (parsed.length > 0) setShowTopicSelector(false);
            } catch (e) {
                console.error('Failed to parse chat history', e);
            }
        }
    }, []);

    useEffect(() => { localStorage.setItem('chat_history', JSON.stringify(messages)); }, [messages]);
    useEffect(() => { localStorage.setItem('settings', JSON.stringify(settings)); }, [settings]);
    useEffect(() => { localStorage.setItem('word_memory', JSON.stringify(wordMemory)); }, [wordMemory]);
    useEffect(() => { localStorage.setItem('streak', JSON.stringify(streak)); }, [streak]);

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        if (streak.lastDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];
            if (streak.lastDate === yesterdayStr) {
                setStreak(prev => ({ ...prev, count: prev.count + 1, lastDate: today }));
            } else if (!streak.lastDate || new Date(streak.lastDate) < yesterday) {
                setStreak(prev => ({ ...prev, count: 1, lastDate: today }));
            }
        }
    }, [streak.lastDate]);

    const startRecording = async () => {
        setError(null);
        if (audioRef.current) audioRef.current.pause();
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];
            mediaRecorder.ondataavailable = (event) => { if (event.data.size > 0) audioChunksRef.current.push(event.data); };
            mediaRecorder.onstop = handleStop;
            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            setError('Microphone access denied.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    const handleStop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        if (audioBlob.size === 0) return;
        processAudio(audioBlob);
    };

    const processAudio = async (audioBlob: Blob) => {
        setIsProcessing(true);
        setError(null);
        try {
            const formData = new FormData();
            formData.append('audio', audioBlob, 'recording.wav');
            const sttResponse = await axios.post(`${API_BASE}/stt`, formData);
            const userText = sttResponse.data.text;
            if (!userText || userText.trim() === '') throw new Error('Could not understand speech.');
            const newUserMessage: Message = { id: Date.now().toString(), role: 'user', content: userText, timestamp: Date.now() };
            const updatedMessages = [...messages, newUserMessage];
            setMessages(updatedMessages);
            setShowTopicSelector(false);
            await getAIResponse(updatedMessages);
        } catch (err: any) {
            setError(err.message || 'Something went wrong.');
        } finally {
            setIsProcessing(false);
        }
    };

    const getAIResponse = async (chatMessages: Message[]) => {
        setIsProcessing(true);
        try {
            const personality = PERSONALITIES.find(p => p.id === settings.personality);
            const chatResponse = await axios.post(`${API_BASE}/chat`, {
                messages: chatMessages.slice(-10),
                personalityPrompt: personality?.prompt || '',
                topicPrompt: selectedTopic?.prompt || ''
            });
            let aiText = chatResponse.data.response;
            const wordMatch = aiText.match(/\[WORD:\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\]/);
            if (wordMatch) {
                const [fullMatch, word, arabic, example] = wordMatch;
                aiText = aiText.replace(fullMatch, '').trim();
                if (!wordMemory.some(w => w.word.toLowerCase() === word.toLowerCase())) {
                    setWordMemory(prev => [{ word, arabic, example, learned: false, favorite: false, timestamp: Date.now() }, ...prev]);
                }
            }
            const newAiMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: aiText, timestamp: Date.now() };
            setMessages(prev => [...prev, newAiMessage]);
            if (settings.autoplayVoice) {
                const ttsResponse = await axios.post(`${API_BASE}/tts`, { text: aiText, voice: settings.voice, speed: settings.speakingSpeed });
                playAudio(`http://localhost:5000${ttsResponse.data.audioUrl}`);
            }
        } catch (err) {
            setError('Failed to get AI response.');
        } finally {
            setIsProcessing(false);
        }
    };

    const retryLastMessage = async () => {
        const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
        if (!lastUserMsg) return;
        const lastUserIdx = messages.findIndex(m => m.id === lastUserMsg.id);
        const history = messages.slice(0, lastUserIdx + 1);
        setMessages(history);
        await getAIResponse(history);
    };

    const playAudio = (url: string) => {
        if (audioRef.current) audioRef.current.pause();
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.onplay = () => setIsSpeaking(true);
        audio.onended = () => setIsSpeaking(false);
        audio.play().catch(console.error);
    };

    const clearChat = () => {
        if (window.confirm('Clear conversation history?')) {
            setMessages([]);
            localStorage.removeItem('chat_history');
            setShowTopicSelector(true);
            setSelectedTopic(null);
        }
    };

    const selectTopic = (topic: Topic) => {
        setSelectedTopic(topic);
        setShowTopicSelector(false);
    };

    const deleteWord = (word: string) => { setWordMemory(prev => prev.filter(w => w.word !== word)); };
    const toggleFavorite = (word: string) => { setWordMemory(prev => prev.map(w => w.word === word ? { ...w, favorite: !w.favorite } : w)); };
    const toggleLearned = (word: string) => { setWordMemory(prev => prev.map(w => w.word === word ? { ...w, learned: !w.learned } : w)); };

    const renderChatContent = () => (
        <>
            {showTopicSelector && (
                <div className="flex-1 overflow-y-auto p-6 space-y-8 animate-in fade-in duration-500">
                    <div className="text-center space-y-2 mt-8">
                        <h2 className="text-2xl font-bold text-white">Choose a topic to start</h2>
                        <p className="text-slate-400">What would you like to talk about today?</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {TOPICS.map(topic => (
                            <button key={topic.id} onClick={() => selectTopic(topic)} className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all group flex flex-col items-center gap-3 text-center">
                                <span className="text-4xl group-hover:scale-110 transition-transform">{topic.emoji}</span>
                                <span className="font-semibold text-slate-200">{topic.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
            {!showTopicSelector && <ChatMessages messages={messages} isSpeaking={isSpeaking} onRetry={retryLastMessage} />}
            <div className="p-6 flex flex-col items-center gap-4 glassmorphism-top">
                {selectedTopic && !showTopicSelector && messages.length < 3 && (
                    <div className="flex gap-2 overflow-x-auto pb-2 w-full max-w-lg no-scrollbar">
                        {selectedTopic.starterPrompts.map((prompt, i) => (
                            <button key={i} onClick={() => {
                                const msg: Message = { id: Date.now().toString(), role: 'user', content: prompt, timestamp: Date.now() };
                                const newMsgs = [...messages, msg];
                                setMessages(newMsgs);
                                getAIResponse(newMsgs);
                            }} className="whitespace-nowrap px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-400 hover:bg-blue-500/20 transition-colors">
                                {prompt}
                            </button>
                        ))}
                    </div>
                )}
                <MicrophoneButton isRecording={isRecording} isProcessing={isProcessing} onStartRecording={startRecording} onStopRecording={stopRecording} />
            </div>
        </>
    );

    return (
        <div className="fixed inset-0 bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
            <header className="h-20 flex items-center justify-between px-6 glassmorphism-bottom z-30 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <MessageSquare className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">SpeakFlow AI</h1>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">{settings.personality}</span>
                            {selectedTopic && (
                                <>
                                    <div className="w-1 h-1 bg-slate-600 rounded-full" />
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{selectedTopic.name}</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    {streak.count >= 3 && <div className="hidden md:flex items-center gap-1 bg-blue-500/10 px-2 py-1 rounded-full border border-blue-500/20"><span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">Consistent</span></div>}
                    <div className="flex items-center gap-1.5 bg-orange-500/10 px-3 py-1.5 rounded-full border border-orange-500/20">
                        <Flame className="w-4 h-4 text-orange-500 fill-current" />
                        <span className="text-sm font-black text-orange-500">{streak.count}</span>
                    </div>
                </div>
            </header>
            <main className="flex-1 relative flex flex-col max-w-2xl mx-auto w-full overflow-hidden z-10">
                {error && <div className="absolute top-4 left-4 right-4 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3 text-red-400 z-50 animate-in fade-in slide-in-from-top-2 duration-300"><p className="text-sm font-medium flex-1">{error}</p><button onClick={() => setError(null)}><X className="w-4 h-4" /></button></div>}
                {activeTab === 'chat' && renderChatContent()}
                {activeTab === 'words' && <WordMemory wordMemory={wordMemory} toggleFavorite={toggleFavorite} toggleLearned={toggleLearned} deleteWord={deleteWord} />}
                {activeTab === 'settings' && <AppSettings settings={settings} setSettings={setSettings} clearChat={clearChat} />}
            </main>
            <nav className="h-20 glassmorphism-top z-30 flex items-center justify-around px-6 shrink-0">
                <button onClick={() => setActiveTab('chat')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'chat' ? 'text-blue-500 scale-110' : 'text-slate-500 hover:text-slate-300'}`}><MessageSquare className="w-6 h-6" /><span className="text-[10px] font-bold uppercase tracking-tighter">Chat</span></button>
                <button onClick={() => setActiveTab('words')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'words' ? 'text-blue-500 scale-110' : 'text-slate-500 hover:text-slate-300'}`}><Book className="w-6 h-6" /><span className="text-[10px] font-bold uppercase tracking-tighter">Memory</span></button>
                <button onClick={() => setActiveTab('settings')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'settings' ? 'text-blue-500 scale-110' : 'text-slate-500 hover:text-slate-300'}`}><SettingsIcon className="w-6 h-6" /><span className="text-[10px] font-bold uppercase tracking-tighter">Settings</span></button>
            </nav>
        </div>
    );
};

export default App;
