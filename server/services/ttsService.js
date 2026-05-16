const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const path = require('path');
const fs = require('fs-extra');

const generateSpeech = async (text, voice = 'en-US-GuyNeural', speed = 1) => {
    try {
        const uploadDir = path.join(__dirname, '../uploads');
        await fs.ensureDir(uploadDir);

        const tts = new MsEdgeTTS();
        await tts.getVoices();
        
        // Convert speed (e.g. 1) to rate string (e.g. "+0%")
        const rate = speed === 1 ? "+0%" : `${speed > 1 ? '+' : ''}${Math.round((speed - 1) * 100)}%`;
        
        await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, rate);
        
        const { audioFilePath } = await tts.toFile(uploadDir, text);
        
        return audioFilePath;
    } catch (error) {
        console.error('TTS Error:', error);
        throw new Error('Failed to generate speech');
    }
};

const cleanupFile = async (filePath) => {
    try {
        if (filePath && await fs.exists(filePath)) {
            await fs.remove(filePath);
        }
    } catch (error) {
        console.error('Cleanup Error:', error);
    }
};

module.exports = {
    generateSpeech,
    cleanupFile,
};
