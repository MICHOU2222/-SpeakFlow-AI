export type Role = 'user' | 'assistant';

export interface Message {
    id: string;
    role: Role;
    content: string;
    timestamp: number;
}

export type PersonalityType = 'Chill Friend' | 'Gamer Friend' | 'Motivational Friend' | 'Business Coach' | 'Anime Friend';

export interface Personality {
    id: PersonalityType;
    name: string;
    emoji: string;
    prompt: string;
    color: string;
}

export interface Topic {
    id: string;
    name: string;
    emoji: string;
    prompt: string;
    starterPrompts: string[];
}

export interface WordEntry {
    word: string;
    arabic: string;
    example: string;
    learned: boolean;
    favorite: boolean;
    timestamp: number;
}

export interface Settings {
    personality: PersonalityType;
    voice: string;
    speakingSpeed: number;
    autoplayVoice: boolean;
}

export interface StreakData {
    count: number;
    lastDate: string; // ISO date string
    achievements: string[];
}
