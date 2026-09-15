import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import contentRoutes from './routes/contentRoutes.js';
import { generateContentHandler, generateSocialHandler } from './controllers/contentController.js';

// Load environment variables from backend/.env, server/.env, or root .env
const envPaths = [
  path.resolve(process.cwd(), 'backend', '.env'),
  path.resolve(process.cwd(), 'server', '.env'),
  path.resolve(process.cwd(), '.env')
];

for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Direct Endpoints
app.post('/api/generate-content', generateContentHandler);
app.post('/api/generate-social', generateSocialHandler);

// Content Module Router
app.use('/api/content', contentRoutes);

// Health & Status Check
app.get('/api/health', (req, res) => {
  const hasGeminiKey = !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== '');
  res.status(200).json({
    status: 'online',
    service: 'EcoGen AI Server',
    version: '1.0.0',
    geminiConfigured: hasGeminiKey,
    sdgAligned: ['SDG 13', 'SDG 14', 'SDG 15'],
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🌿 EcoGen AI Express Backend running on http://localhost:${PORT}`);
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== '') {
    console.log(`✨ Google Gemini API is configured in backend/.env`);
  } else {
    console.log(`⚠️ Note: GEMINI_API_KEY is not set in backend/.env yet. (Using smart client fallback when offline).`);
  }
});

export default app;
