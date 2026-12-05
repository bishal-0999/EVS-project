import { buildSocialAudienceGuidance, normalizeSocialAudience } from '../../shared/socialAudiences.js';

/**
 * Service to generate platform-specific social media content for Instagram, LinkedIn, X, and WhatsApp
 */
export const generateSocialWithGemini = async ({
  topic,
  audience = 'College Students',
  language = 'English',
  tone = 'Motivational'
}) => {
  audience = normalizeSocialAudience(audience);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
    throw new Error(
      'GEMINI_API_KEY is not configured in backend/.env. Please provide a valid Google Gemini API key.'
    );
  }

  const prompt = `You are EcoGen AI, an elite environmental digital marketing strategist.
Generate tailored, platform-specific environmental awareness content for FOUR distinct social media platforms based on:

- Environmental Topic: ${topic}
- Target Audience: ${audience}
- Language: ${language} (CRITICAL: ALL text across ALL platforms MUST be written natively in ${language})
- Tone: ${tone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PLATFORM-SPECIFIC GUIDELINES:
1. Instagram: Engaging storytelling, vibrant emojis, bulleted tips, strong community question, 6-10 curated hashtags in ${language}.
2. LinkedIn: Thoughtful, credible writing with examples relevant to the selected audience, structured formatting, 4-6 industry hashtags.
3. X (Twitter): Punchy, high-impact message under 260 characters with an accurate simple takeaway, clear call to action, and 2-4 viral hashtags.
4. WhatsApp: Direct broadcast formatting using *bold* text, clear bullet points, friendly conversational tone suitable for forwarding in group chats.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${buildSocialAudienceGuidance(audience)}

Use only the selected adult audience for all four platforms.

You MUST return a strictly formatted JSON object with EXACTLY the following structure:
{
  "instagram": {
    "caption": "Full rich Instagram caption with emojis and formatted lines in ${language}",
    "shortMessage": "A punchy 1-2 sentence hook for stories or reels in ${language}",
    "callToAction": "Interactive call to action prompt (e.g. Save, Share, Tag a friend) in ${language}",
    "hashtags": ["#Tag1", "#Tag2", "#Tag3", "#Tag4", "#Tag5"]
  },
  "linkedin": {
    "caption": "Professional in-depth thought-leadership post for LinkedIn in ${language}",
    "shortMessage": "A concise summary insight for ${audience} in ${language}",
    "callToAction": "A practical call to action tailored to ${audience} in ${language}",
    "hashtags": ["#Tag1", "#Tag2", "#Tag3"]
  },
  "x": {
    "caption": "A concise, impactful tweet under 260 characters in ${language}",
    "shortMessage": "Key punchy takeaway in ${language}",
    "callToAction": "Quick action or retweet prompt in ${language}",
    "hashtags": ["#Tag1", "#Tag2", "#Tag3"]
  },
  "whatsapp": {
    "caption": "Formatted WhatsApp broadcast message with *bold* headers and bullet points in ${language}",
    "shortMessage": "A brief 1-line headline in ${language}",
    "callToAction": "Encouragement to forward to family and friends in ${language}",
    "hashtags": ["#Tag1", "#Tag2"]
  }
}

Ensure all fields are culturally and grammatically natural in ${language}. Return ONLY the JSON object.`;

  const candidateModels = [
    'gemini-3.6-flash',
    'gemini-3.5-flash',
    'gemini-flash-latest',
    'gemini-3.7-flash',
    'gemini-2.5-flash-lite'
  ];

  let rawText = '';
  let lastError = null;

  for (const model of candidateModels) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt }
              ]
            }
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.7,
            topP: 0.95
          }
        })
      });

      const data = await response.json();

      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        rawText = data.candidates[0].content.parts[0].text;
        console.log(`✅ [Gemini Social API] Generated platform content with model: ${model}`);
        break;
      } else if (data.error) {
        lastError = new Error(data.error.message || `API error with model ${model}`);
      }
    } catch (err) {
      lastError = err;
    }
  }

  if (!rawText) {
    throw lastError || new Error('Failed to generate social media content with Gemini API.');
  }

  const cleanedJson = rawText
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  return JSON.parse(cleanedJson);
};
