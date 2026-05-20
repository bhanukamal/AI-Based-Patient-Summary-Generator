import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';


dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

import OpenAI from 'openai';

// In-memory storage for handoffs
const handoffs = [];

process.on('exit', (code) => {
    console.log(`Process exiting with code: ${code}`);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Force keep-alive to debug premature exit
setInterval(() => {
    // console.log('Heartbeat');
}, 60000);

// Initialize OpenAI client for OpenRouter
const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.GEMINI_API_KEY, // Keeping the env var name as requested/existing
    defaultHeaders: {
        'HTTP-Referer': 'http://localhost:3000', // Optional, for OpenRouter rankings
        'X-Title': 'Nursing Handoff Assistant', // Optional, for OpenRouter rankings
    },
});

const generateHandoffSummary = async (patientName, roomNumber, status) => {
    try {
        const prompt = `
You are an expert nursing assistant. Create a professional shift handoff summary for the following patient:
Patient Name: ${patientName}
Room: ${roomNumber}
Clinical Status: ${status}

Format the output clearly using Markdown with the following sections:
- **Patient Identification**: Name and Room
- **Situation**: Brief summary of current status.
- **Background**: (Infer reasonable medical context based on status, or state "Not provided")
- **Assessment**: Key observations from the status provided.
- **Recommendation**: Suggested actionable next steps for the incoming nurse.

Keep the tone concise, professional, and clinical.
        `;

        const completion = await openai.chat.completions.create({
            model: "openai/gpt-oss-20b", // Switching to more stable Flash 1.5 model
            messages: [
                { role: "user", content: prompt }
            ]
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error("OpenRouter API Error:", error);
        throw error;
    }
};

app.post('/api/generate-summary', async (req, res) => {
    try {
        const { patientName, roomNumber, clinicalStatus } = req.body;

        if (!patientName || !roomNumber || !clinicalStatus) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes('PASTE_YOUR')) {
            return res.status(500).json({ error: 'Server API Key is not configured.' });
        }

        const summary = await generateHandoffSummary(patientName, roomNumber, clinicalStatus);

        // Persist the handoff
        const newHandoff = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            patientName,
            roomNumber,
            clinicalStatus,
            summary
        };

        // Add to beginning of array
        handoffs.unshift(newHandoff);

        res.json({ summary, handoff: newHandoff });
    } catch (error) {
        console.error('Error generating summary:', error);
        res.status(500).json({ error: 'Failed to generate summary. Please check server logs.' });
    }
});

// New endpoint to fetch history
app.get('/api/handoffs', (req, res) => {
    res.json(handoffs);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
