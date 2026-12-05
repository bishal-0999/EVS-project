import { normalizeSocialAudience } from '../../shared/socialAudiences.js';
import { generateWithGemini } from '../services/geminiService.js';
import { generateSocialWithGemini } from '../services/socialGeminiService.js';

/**
 * Controller to handle POST /api/generate-content
 * Request Body: { topic, audience, language, contentType, tone }
 */
export const generateContentHandler = async (req, res) => {
  try {
    const {
      topic,
      audience = 'General Public',
      language = 'English',
      contentType = 'Social Media Post',
      tone = 'Educational'
    } = req.body;

    // Validation
    if (!topic || typeof topic !== 'string' || topic.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: "topic" is required and cannot be empty.'
      });
    }

    const payload = {
      topic: topic.trim(),
      audience: String(audience).trim(),
      language: String(language).trim(),
      contentType: String(contentType).trim(),
      tone: String(tone).trim()
    };

    console.log(`🌿 [EcoGen API] Generating content for topic="${payload.topic}", audience="${payload.audience}", language="${payload.language}", type="${payload.contentType}", tone="${payload.tone}"`);

    const generatedResult = await generateWithGemini(payload);

    return res.status(200).json({
      success: true,
      data: generatedResult,
      metadata: {
        topic: payload.topic,
        audience: payload.audience,
        language: payload.language,
        contentType: payload.contentType,
        tone: payload.tone,
        source: 'Google Gemini API',
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ [EcoGen API Error]:', error.message);
    const isApiKeyMissing = error.message && error.message.includes('GEMINI_API_KEY');

    return res.status(isApiKeyMissing ? 503 : 500).json({
      success: false,
      error: error.message || 'Internal Server Error during content generation',
      isApiKeyMissing
    });
  }
};

/**
 * Controller to handle POST /api/generate-social
 * Generates platform-specific social media copy for Instagram, LinkedIn, X, and WhatsApp
 */
export const generateSocialHandler = async (req, res) => {
  try {
    const {
      topic,
      audience = 'College Students',
      language = 'English',
      tone = 'Motivational'
    } = req.body;

    if (!topic || typeof topic !== 'string' || topic.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: "topic" is required and cannot be empty.'
      });
    }

    const payload = {
      topic: topic.trim(),
      audience: normalizeSocialAudience(String(audience).trim()),
      language: String(language).trim(),
      tone: String(tone).trim()
    };

    console.log(`📱 [EcoGen Social API] Generating social media campaigns for topic="${payload.topic}", lang="${payload.language}"`);

    const socialResult = await generateSocialWithGemini(payload);

    return res.status(200).json({
      success: true,
      data: socialResult,
      metadata: {
        topic: payload.topic,
        audience: payload.audience,
        language: payload.language,
        tone: payload.tone,
        source: 'Google Gemini API',
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ [EcoGen Social API Error]:', error.message);
    const isApiKeyMissing = error.message && error.message.includes('GEMINI_API_KEY');

    return res.status(isApiKeyMissing ? 503 : 500).json({
      success: false,
      error: error.message || 'Internal Server Error during social content generation',
      isApiKeyMissing
    });
  }
};
