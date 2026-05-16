const Groq = require('groq-sdk');
const fs = require('fs');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const transcribeAudio = async (filePath) => {
    try {
        const transcription = await groq.audio.transcriptions.create({
            file: fs.createReadStream(filePath),
            model: 'whisper-large-v3-turbo',
            language: 'en',
            response_format: 'verbose_json',
        });
        return transcription.text;
    } catch (error) {
        console.error('STT Error:', error);
        throw new Error('Failed to transcribe audio');
    }
};

const getChatResponse = async (messages, personalityPrompt = '', topicPrompt = '') => {
    try {
        const systemPrompt = `
You are a friendly English speaking companion for Arabic speakers. Help them practice English naturally.
${personalityPrompt}
${topicPrompt}
IMPORTANT: 
1. Keep responses short, natural, and helpful. 
2. Sound like a real friend, not a robot.
3. Gently and naturally correct English mistakes if the user makes any. For example: "Nice! Small correction: 'Yesterday I went' instead of 'Yesterday I go'."
4. Use emojis occasionally to keep it friendly.
5. If the user asks for a word's meaning, provide the Arabic meaning and an example sentence.
6. Occasionally identify a difficult word the user used or might want to know, and format it as [WORD: word | meaning | example] at the end of your message so I can save it to their memory.
`.trim();

        const response = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: systemPrompt,
                },
                ...messages.map(msg => ({ role: msg.role, content: msg.content })),
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.8,
            max_tokens: 250,
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error('Chat Error:', error);
        throw new Error('Failed to get AI response');
    }
};

module.exports = {
    transcribeAudio,
    getChatResponse,
};
