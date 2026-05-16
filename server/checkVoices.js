const { MsEdgeTTS } = require('msedge-tts');

async function checkVoices() {
    const tts = new MsEdgeTTS();
    try {
        const voices = await tts.getVoices();
        console.log('Voices fetched:', voices.length);
        const voice = voices.find(v => v.ShortName === 'en-US-GuyNeural');
        console.log('Found en-US-GuyNeural:', !!voice);
        if (voice) {
            console.log(JSON.stringify(voice, null, 2));
        } else {
            console.log('First 5 voices:', JSON.stringify(voices.slice(0, 5), null, 2));
        }
    } catch (e) {
        console.error('Error fetching voices:', e);
    }
}

checkVoices();
