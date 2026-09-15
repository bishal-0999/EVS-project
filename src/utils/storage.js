import { INITIAL_HISTORY_ITEMS } from '../data/initialHistory';

const STORAGE_KEY = 'ecogen_ai_history_v2';
const LEGACY_STORAGE_KEY = 'ecogen_ai_history_v1';

/**
 * Normalizes any history record to guarantee all required schema fields exist.
 */
export const normalizeHistoryItem = (item) => {
  if (!item || typeof item !== 'object') return null;

  const dateValue = item.generatedDate || item.date || new Date().toISOString();
  const rawType = item.contentType || item.type || 'Awareness Article';
  
  // Format clean human-readable content type
  let formattedContentType = rawType;
  if (rawType === 'article') formattedContentType = 'Awareness Article';
  else if (rawType === 'social') formattedContentType = 'Social Media Post';
  else if (rawType === 'poster') formattedContentType = 'Visual Poster';
  else if (rawType === 'poster-text' || rawType === 'slogan') formattedContentType = 'Poster Text';
  else if (rawType === 'factsheet') formattedContentType = 'Fact Sheet';

  return {
    id: item.id || `gen-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    title: item.title || item.headline || (item.topic ? `${item.topic} Campaign` : 'Environmental Campaign'),
    topic: item.topic || item.category || 'General Environmental Awareness',
    audience: item.audience || item.targetAudience || 'General Public',
    language: item.language || 'English',
    contentType: formattedContentType,
    type: item.type || (formattedContentType === 'Visual Poster' ? 'poster' : formattedContentType === 'Social Media Post' ? 'social' : 'article'),
    generatedDate: dateValue,
    date: dateValue, // backward-compatible alias
    content: item.content || (item.previewData ? `${item.previewData.headline}\n${item.previewData.subheadline || ''}` : ''),
    shortDescription: item.shortDescription || '',
    keyFacts: Array.isArray(item.keyFacts) ? item.keyFacts : [],
    actionPoints: Array.isArray(item.actionPoints) ? item.actionPoints : [],
    callToAction: item.callToAction || '',
    hashtags: Array.isArray(item.hashtags) ? item.hashtags : Array.isArray(item.tags) ? item.tags : [],
    tags: Array.isArray(item.tags) ? item.tags : Array.isArray(item.hashtags) ? item.hashtags : [],
    tone: item.tone || 'Educational',
    previewData: item.previewData || null,
    platforms: item.platforms || null,
    metadata: item.metadata || {},
    rawResponse: item.rawResponse || null
  };
};

export const getHistory = () => {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    
    // Check legacy key if new key not found
    if (!raw) {
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        try {
          const parsed = JSON.parse(legacyRaw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const normalized = parsed.map(normalizeHistoryItem).filter(Boolean);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
            return normalized;
          }
        } catch (e) {}
      }

      // Seed with initial normalized history
      const normalizedInitial = INITIAL_HISTORY_ITEMS.map(normalizeHistoryItem).filter(Boolean);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedInitial));
      return normalizedInitial;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_HISTORY_ITEMS.map(normalizeHistoryItem);
    return parsed.map(normalizeHistoryItem).filter(Boolean);
  } catch (error) {
    console.error('Failed to read history from localStorage:', error);
    return INITIAL_HISTORY_ITEMS.map(normalizeHistoryItem);
  }
};

export const saveHistoryItem = (item) => {
  try {
    const current = getHistory();
    const normalizedNewItem = normalizeHistoryItem(item);

    // Prevent immediate duplicate if exact same title & generated recently
    const existingIndex = current.findIndex(existing => 
      existing.title === normalizedNewItem.title && 
      existing.topic === normalizedNewItem.topic &&
      Math.abs(new Date(existing.generatedDate).getTime() - new Date(normalizedNewItem.generatedDate).getTime()) < 3000
    );

    let updated;
    if (existingIndex >= 0) {
      // Update in-place
      updated = [...current];
      updated[existingIndex] = { ...updated[existingIndex], ...normalizedNewItem };
    } else {
      updated = [normalizedNewItem, ...current];
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return normalizedNewItem;
  } catch (error) {
    console.error('Failed to save item to localStorage:', error);
    return normalizeHistoryItem(item);
  }
};

export const deleteHistoryItem = (id) => {
  try {
    const current = getHistory();
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('Failed to delete history item:', error);
    return [];
  }
};

export const clearAllHistory = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return [];
  } catch (error) {
    console.error('Failed to clear history:', error);
    return [];
  }
};

export const exportHistoryJSON = () => {
  const data = getHistory();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ecogen_history_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const resetToSampleData = () => {
  try {
    const normalized = INITIAL_HISTORY_ITEMS.map(normalizeHistoryItem);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch (error) {
    console.error('Failed to reset history:', error);
    return INITIAL_HISTORY_ITEMS.map(normalizeHistoryItem);
  }
};
