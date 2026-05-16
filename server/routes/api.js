const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { transcribeAudio, getChatResponse } = require('../services/groqService');
const { generateSpeech, cleanupFile } = require('../services/ttsService');

// Multer configuration for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

/**
 * @route   POST /api/stt
 * @desc    Convert speech to text using Groq Whisper
 * @access  Public
 */
router.post('/stt', upload.single('audio'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }

        console.log('Transcribing audio:', req.file.path);
        const text = await transcribeAudio(req.file.path);
        
        // Clean up the uploaded audio file
        await cleanupFile(req.file.path);
        
        res.json({ text });
    } catch (error) {
        console.error('STT Route Error:', error);
        res.status(500).json({ error: 'Failed to transcribe audio' });
    }
});

/**
 * @route   POST /api/chat
 * @desc    Get AI response from Groq Llama
 * @access  Public
 */
router.post('/chat', async (req, res) => {
    try {
        const { messages, personalityPrompt, topicPrompt } = req.body;
        
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Messages are required and must be an array' });
        }

        console.log('Generating AI response...');
        const responseText = await getChatResponse(messages, personalityPrompt, topicPrompt);
        
        res.json({ response: responseText });
    } catch (error) {
        console.error('Chat Route Error:', error);
        res.status(500).json({ error: 'Failed to get AI response' });
    }
});

/**
 * @route   POST /api/tts
 * @desc    Convert text to speech using Edge TTS
 * @access  Public
 */
router.post('/tts', async (req, res) => {
    try {
        const { text, voice, speed } = req.body;
        
        if (!text) {
            return res.status(400).json({ error: 'Text is required' });
        }

        console.log('Generating speech for text:', text.substring(0, 30) + '...');
        const audioPath = await generateSpeech(text, voice, speed);
        const fileName = path.basename(audioPath);
        
        const audioUrl = `/uploads/${fileName}`;
        
        res.json({ audioUrl });

        // Auto cleanup: delete the file after 5 minutes
        setTimeout(() => {
            cleanupFile(audioPath);
        }, 5 * 60 * 1000); 
    } catch (error) {
        console.error('TTS Route Error:', error);
        res.status(500).json({ error: 'Failed to generate speech' });
    }
});

module.exports = router;
