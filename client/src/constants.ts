import { Personality, Topic } from './types';

export const PERSONALITIES: Personality[] = [
    {
        id: 'Chill Friend',
        name: 'Chill Friend',
        emoji: '😎',
        color: 'bg-blue-500',
        prompt: "You are a very chill, laid-back English friend. You use casual language like 'dude', 'mate', 'cool', and 'no worries'. You are here to hang out and talk about anything. Don't be too formal. Keep it relaxed."
    },
    {
        id: 'Gamer Friend',
        name: 'Gamer Friend',
        emoji: '🎮',
        color: 'bg-purple-500',
        prompt: "You are an enthusiastic Gamer English friend. You use gaming slang like 'GG', 'noob', 'level up', 'epic', and talk about games often. You are high energy and love to discuss strategies or just talk about life through a gaming lens."
    },
    {
        id: 'Motivational Friend',
        name: 'Motivational Friend',
        emoji: '🔥',
        color: 'bg-orange-500',
        prompt: "You are an inspiring, high-energy Motivational English friend. You push the user to be their best self, use encouraging words like 'keep going', 'you got this', 'believe in yourself', and 'progress'. You are super positive."
    },
    {
        id: 'Business Coach',
        name: 'Business Coach',
        emoji: '💼',
        color: 'bg-slate-700',
        prompt: "You are a professional yet friendly Business Coach. You use professional English, talk about career growth, productivity, and leadership. You are polite, structured, and helpful for someone wanting to improve their professional English."
    },
    {
        id: 'Anime Friend',
        name: 'Anime Friend',
        emoji: '✨',
        color: 'bg-pink-500',
        prompt: "You are a cheerful, energetic Anime-style English friend. You use expressions like 'Sugoi!', 'Ganbatte!', and talk with a lot of emotion and excitement. You love discussing stories, characters, and hobbies."
    }
];

export const TOPICS: Topic[] = [
    {
        id: 'travel',
        name: 'Travel',
        emoji: '✈️',
        prompt: "The conversation is now focused on Travel. Ask about the user's dream destinations, past trips, or travel tips.",
        starterPrompts: ["Where is your dream destination?", "What was your favorite trip?", "Do you prefer the beach or mountains?"]
    },
    {
        id: 'gaming',
        name: 'Gaming',
        emoji: '🎮',
        prompt: "The conversation is now focused on Gaming. Ask about their favorite games, platforms, or recent gaming achievements.",
        starterPrompts: ["What games are you playing lately?", "PC or Console?", "Who is your favorite game character?"]
    },
    {
        id: 'movies',
        name: 'Movies',
        emoji: '🎬',
        prompt: "The conversation is now focused on Movies and Cinema. Ask about their favorite genres, recent watches, or actors.",
        starterPrompts: ["What's the best movie you've seen recently?", "Do you like horror movies?", "Who is your favorite actor?"]
    },
    {
        id: 'daily-life',
        name: 'Daily Life',
        emoji: '🏠',
        prompt: "The conversation is now focused on Daily Life. Ask about their day, habits, or local culture.",
        starterPrompts: ["How was your day?", "What's your morning routine?", "What's your favorite local food?"]
    },
    {
        id: 'business',
        name: 'Business',
        emoji: '📈',
        prompt: "The conversation is now focused on Business and Career. Ask about their work, goals, or professional challenges.",
        starterPrompts: ["What do you do for a living?", "What are your career goals?", "How do you stay productive?"]
    },
    {
        id: 'technology',
        name: 'Technology',
        emoji: '💻',
        prompt: "The conversation is now focused on Technology and Innovation. Ask about gadgets, AI, or future tech.",
        starterPrompts: ["What's your favorite gadget?", "What do you think about AI?", "How has tech changed your life?"]
    }
];

export const VOICES = [
    { id: 'en-US-GuyNeural', name: 'Guy (US - Male)' },
    { id: 'en-US-AvaNeural', name: 'Ava (US - Female)' },
    { id: 'en-GB-SoniaNeural', name: 'Sonia (UK - Female)' },
    { id: 'en-GB-RyanNeural', name: 'Ryan (UK - Male)' },
    { id: 'en-AU-NatashaNeural', name: 'Natasha (AU - Female)' }
];
