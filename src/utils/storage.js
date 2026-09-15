import { INITIAL_HISTORY_ITEMS } from '../data/initialHistory';

const STORAGE_KEY = 'ecogen_ai_history_v1';

export const getHistory = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with initial history
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_HISTORY_ITEMS));
      return INITIAL_HISTORY_ITEMS;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.error('Failed to read history from localStorage:', error);
    return INITIAL_HISTORY_ITEMS;
  }
};

export const saveHistoryItem = (item) => {
  try {
    const current = getHistory();
    const newItem = {
      id: item.id || `gen-${Date.now()}`,
      date: item.date || new Date().toISOString(),
      ...item
    };
    const updated = [newItem, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newItem;
  } catch (error) {
    console.error('Failed to save item to localStorage:', error);
    return item;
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_HISTORY_ITEMS));
    return INITIAL_HISTORY_ITEMS;
  } catch (error) {
    console.error('Failed to reset history:', error);
    return INITIAL_HISTORY_ITEMS;
  }
};
