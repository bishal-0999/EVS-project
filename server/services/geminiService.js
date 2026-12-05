import { buildAudienceGuidance } from '../../shared/audienceProfiles.js';

/**
 * Service to interact with Google Gemini API and generate structured multilingual environmental awareness content.
 */
export const generateWithGemini = async ({
  topic,
  audience,
  language = 'English',
  contentType = 'Social Media Post',
  tone = 'Educational'
}) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
    throw new Error(
      'GEMINI_API_KEY is not configured in backend/.env. Please provide a valid Google Gemini API key to enable live AI generation.'
    );
  }

  // Language-specific context guidelines for natural phrasing & technical accuracy
  const languageGuidelines = {
    'Hindi': `
- Language: Hindi (हिंदी).
- Writing Style: Write completely in fluent, natural, grammatically rich Hindi (शुद्ध, प्रेरक एवं व्यावहारिक हिंदी).
- DO NOT do clumsy mechanical literal translation. Write as a native Hindi environmental communicator.
- Technical Terms Accuracy: Use accurate Hindi environmental terminology (e.g., जलवायु परिवर्तन, एकल-उपयोग प्लास्टिक, जल संरक्षण, वायु प्रदूषण, वनों की कटाई, अपशिष्ट प्रबंधन, नवीकरणीय ऊर्जा, जैव विविधता, टिकाऊ परिवहन).
- Hashtags: Include natural Hindi hashtags (e.g., #पर्यावरण_जागरूकता, #स्वच्छ_भारत, #जलवायु_कार्रवाई) alongside campaign tags.`,

    'Kannada': `
- Language: Kannada (ಕನ್ನಡ).
- Writing Style: Write completely in natural, expressive Kannada (ಸ್ವಾಭಾವಿಕ ಮತ್ತು ಆಡುನುಡಿ ಕನ್ನಡ).
- DO NOT do awkward word-for-word translation. Speak directly to native Kannada speakers with cultural and regional relevance.
- Technical Terms Accuracy: Use proper Kannada environmental vocabulary (e.g., ಹವಾಮಾನ ಬದಲಾವಣೆ, ಪ್ಲಾಸ್ಟಿಕ್ ಮಾಲಿನ್ಯ, ಜಲ ಸಂರಕ್ಷಣೆ, ವಾಯು ಮಾಲಿನ್ಯ, ಕಾಡುನಾಶ / ಅರಣ್ಯನಾಶ, ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆ, ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ, ಜೀವವೈವಿಧ್ಯ, ಸುಸ್ಥಿರ ಸಾರಿಗೆ).
- Hashtags: Include native Kannada hashtags (e.g., #ಪರಿಸರಜಾಗೃತಿ, #ಹಸಿರುಕರ್ನಾಟಕ, #ಜಲಸಂರಕ್ಷಣೆ) alongside campaign tags.`,

    'Telugu': `
- Language: Telugu (తెలుగు).
- Writing Style: Write completely in elegant, natural, persuasive Telugu (సహజమైన, స్పష్టమైన మరియు ప్రభావవంతమైన తెలుగు).
- DO NOT do mechanical word-for-word translation. Create natural phrasing suitable for Telugu-speaking communities and youth.
- Technical Terms Accuracy: Use authentic Telugu environmental terms (e.g., వాతావరణ మార్పు, ప్లాస్టిక్ కాలుష్యం, జల సంరక్షణ, వాయు కాలుష్యం, అటవీ నిర్మూలన, వ్యర్థాల నిర్వహణ, పునరుత్పాదక ఇంధనం, జీవవైవిధ్యం, స్థిరమైన రవాణా).
- Hashtags: Include native Telugu hashtags (e.g., #పర్యావరణం, #జలసంరక్షణ, #పచ్చనిభవిష్యత్తు) alongside campaign tags.`,

    'Tamil': `
- Language: Tamil (தமிழ்).
- Writing Style: Write completely in rich, evocative, natural Tamil (இயல்பான, உணர்வுப்பூர்வமான மற்றும் தெளிவான தமிழ்).
- DO NOT do robotic translation. Write inspiring prose resonant with Tamil speakers and students.
- Technical Terms Accuracy: Use accurate Tamil environmental vocabulary (e.g., பருவநிலை மாற்றம் / காலநிலை மாற்றம், பிளாஸ்டிக் மாசுபாடு, நீர் பாதுகாப்பு / நீர் சேமிப்பு, காற்று மாசுபாடு, காடழிப்பு, கழிவு மேலாண்மை, புதுப்பிக்கத்தக்க ஆற்றல், பல்லுயிர் பாதுகாப்பு, நிலையான போக்குவரத்து).
- Hashtags: Include native Tamil hashtags (e.g., #சுற்றுச்சூழல், #மழைநீர்சேகரிப்பு, #இயற்கைகாப்போம்) alongside campaign tags.`,

    'Assamese': `
- Language: Assamese (অসমীয়া).
- Writing Style: Write completely in authentic, natural Assamese (প্ৰাকৃতিক, সৰল আৰু মনোগ্ৰাহী অসমীয়া ভাষা).
- DO NOT do literal translation. Write naturally for Assamese communities with regional awareness.
- Technical Terms Accuracy: Use accurate Assamese environmental terms (e.g., জলবায়ু পৰিৱৰ্তন, প্লাষ্টিক প্ৰদূষণ, জল সংৰক্ষণ, বায়ু প্ৰদূষণ, বন ধ্বংস / বনাঞ্চল সংৰক্ষণ, বৰ্জ্য ব্যৱস্থাপনা, নৱীকৰণযোগ্য শক্তি, জৈৱ বৈচিত্ৰ্য, বহনক্ষম যাতায়ত).
- Hashtags: Include native Assamese hashtags (e.g., #পৰিৱেশসজাগতা, #সেউজঅসম, #প্ৰকৃতিকৰক্ষা) alongside campaign tags.`,

    'English': `
- Language: English.
- Writing Style: Modern, highly impactful, engaging sustainability writing with compelling data points and clear calls to action.
- Technical Terms Accuracy: Ensure international scientific precision (e.g., circular economy, microplastics, GHG emissions, biodiversity corridors, aquifer recharge, zero-waste protocols).`
  };

  const specificGuideline = languageGuidelines[language] || languageGuidelines['English'];

  const prompt = `You are EcoGen AI, an elite environmental educator and multilingual climate advocacy specialist.
Generate high-impact, scientifically grounded environmental awareness content based on these exact parameters:

- Environmental Topic: ${topic}
- Target Audience: ${audience}
- Target Language: ${language}
- Content Type: ${contentType}
- Tone of Communication: ${tone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LINGUISTIC & ACCURACY RULES:
${specificGuideline}

- CRITICAL: EVERY SINGLE FIELD (title, subtitle, content, keyFacts, actionPoints, callToAction, and hashtags) MUST be written in the target language (${language}).
- DO NOT mix languages inappropriately. Avoid robotic or word-for-word machine translation.
- Tone should be distinctly ${tone}, adjusted for the comprehension and motivation level of ${audience}.

${buildAudienceGuidance(audience)}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You MUST return a strictly formatted JSON object with EXACTLY the following structure:
{
  "title": "A captivating, culturally resonant headline in ${language}",
  "subtitle": "A concise, impactful 1-2 sentence overview in ${language}",
  "content": "The main comprehensive body narrative with well-structured paragraphs in ${language}",
  "keyFacts": [
    "Accurate, audience-appropriate fact 1 in ${language}",
    "Accurate, audience-appropriate fact 2 in ${language}",
    "Accurate, audience-appropriate fact 3 in ${language}"
  ],
  "actionPoints": [
    "Practical action point 1 tailored for ${audience} in ${language}",
    "Practical action point 2 tailored for ${audience} in ${language}",
    "Practical action point 3 tailored for ${audience} in ${language}",
    "Practical action point 4 tailored for ${audience} in ${language}"
  ],
  "callToAction": "A powerful, inspiring closing pledge or call to action in ${language}",
  "hashtags": [
    "#NativeHashtag1",
    "#NativeHashtag2",
    "#CampaignHashtag3",
    "#GlobalHashtag4"
  ]
}

Return ONLY the raw JSON object. Do not include extra conversational text.`;

  // Candidate models supported by Gemini API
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
            temperature: 0.65,
            topP: 0.95
          }
        })
      });

      const data = await response.json();

      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        rawText = data.candidates[0].content.parts[0].text;
        console.log(`✅ [EcoGen Gemini API] Generated multilingual (${language}) content successfully using model: ${model}`);
        break;
      } else if (data.error) {
        lastError = new Error(data.error.message || `API error with model ${model}`);
      }
    } catch (err) {
      lastError = err;
    }
  }

  if (!rawText) {
    throw lastError || new Error('Failed to generate content with Gemini API.');
  }

  // Clean and parse JSON output
  const cleanedJson = rawText
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  const parsedData = JSON.parse(cleanedJson);

  return {
    title: parsedData.title || `${topic} - Awareness Guide`,
    subtitle: parsedData.subtitle || `Understanding and acting on ${topic}`,
    content: parsedData.content || '',
    keyFacts: Array.isArray(parsedData.keyFacts) ? parsedData.keyFacts : [],
    actionPoints: Array.isArray(parsedData.actionPoints) ? parsedData.actionPoints : [],
    callToAction: parsedData.callToAction || 'Join the movement for a sustainable future.',
    hashtags: Array.isArray(parsedData.hashtags) ? parsedData.hashtags : [`#${topic.replace(/\s+/g, '')}`, '#EcoGenAI']
  };
};
