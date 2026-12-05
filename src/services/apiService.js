import { normalizeSocialAudience } from '../../shared/socialAudiences.js';
import { 
  generateEcoContent as generateMockContent,
  generateMockSocialPlatforms 
} from '../utils/mockAiEngine';

/**
 * Frontend client service to invoke Express backend API: POST /api/generate-content
 */
export const requestGenerateContent = async ({
  topic,
  audience,
  language,
  contentType,
  tone
}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch('/api/generate-content', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic,
        audience,
        language,
        contentType,
        tone,
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    let result = null;
    const contentTypeHeader = response.headers.get('content-type');
    if (contentTypeHeader && contentTypeHeader.includes('application/json')) {
      result = await response.json();
    } else {
      const rawText = await response.text();
      try {
        result = JSON.parse(rawText);
      } catch (e) {}
    }

    if (!response.ok || !result) {
      const errorMessage = result?.error || `Backend responded with HTTP ${response.status}`;
      console.warn('Backend Gemini API returned error, activating fallback:', errorMessage);

      const mockResult = await generateMockContent({
        topic,
        targetAudience: audience,
        language,
        contentType,
        tone
      });

      return {
        ...mockResult,
        source: 'EcoGen Local Mock Engine',
        notice: result?.isApiKeyMissing
          ? 'Add your GEMINI_API_KEY in backend/.env to enable live Gemini AI generation.'
          : errorMessage
      };
    }

    if (result.success && result.data) {
      return {
        title: result.data.title,
        shortDescription: result.data.subtitle || result.data.shortDescription,
        mainContent: result.data.content,
        keyFacts: result.data.keyFacts || [],
        actionPoints: result.data.actionPoints || [],
        callToAction: result.data.callToAction,
        hashtags: result.data.hashtags || [],
        metadata: {
          topic,
          targetAudience: audience,
          language,
          contentType,
          tone,
          source: result.metadata?.source || 'Google Gemini AI'
        }
      };
    }

    throw new Error('Unexpected response format from backend API');
  } catch (networkError) {
    clearTimeout(timeoutId);
    console.warn('Could not reach backend API server, using offline mock engine:', networkError.message);

    const fallbackData = await generateMockContent({
      topic,
      targetAudience: audience,
      language,
      contentType,
      tone
    });

    return {
      ...fallbackData,
      source: 'EcoGen Local Engine (Offline)',
      notice: 'Backend server not detected or offline. Generated with local simulation engine.'
    };
  }
};

/**
 * Frontend client service to invoke Express backend API: POST /api/generate-social
 * Returns platform-specific copy for Instagram, LinkedIn, X, and WhatsApp
 */
export const requestGenerateSocialContent = async ({
  topic,
  audience,
  language,
  tone
}) => {
  audience = normalizeSocialAudience(audience);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch('/api/generate-social', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic,
        audience,
        language,
        tone,
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    let result = null;
    const contentTypeHeader = response.headers.get('content-type');
    if (contentTypeHeader && contentTypeHeader.includes('application/json')) {
      result = await response.json();
    } else {
      const rawText = await response.text();
      try {
        result = JSON.parse(rawText);
      } catch (e) {}
    }

    if (!response.ok || !result || !result.success) {
      console.warn('Backend Social API returned error, activating fallback:', result?.error);

      const mockSocial = await generateMockSocialPlatforms({
        topic,
        audience,
        language,
        tone
      });

      return {
        platforms: mockSocial,
        source: 'EcoGen Local Simulation',
        notice: result?.isApiKeyMissing
          ? 'Add your GEMINI_API_KEY in backend/.env for live multi-platform generation.'
          : result?.error
      };
    }

    return {
      platforms: result.data,
      source: 'Google Gemini 3.6 Flash',
      metadata: result.metadata
    };
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn('Network error reaching social API, using local simulation:', err.message);

    const fallbackSocial = await generateMockSocialPlatforms({
      topic,
      audience,
      language,
      tone
    });

    return {
      platforms: fallbackSocial,
      source: 'EcoGen Local Engine (Offline)',
      notice: 'Generated with offline social content simulator.'
    };
  }
};
