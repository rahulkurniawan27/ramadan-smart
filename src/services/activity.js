const JOURNAL_KEY = 'ramadan_journal';
const ACTIVITY_KEY = 'ramadan_activity_log';

export const dateKey = (date = new Date()) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function readJournal() {
  try {
    const value = JSON.parse(localStorage.getItem(JOURNAL_KEY) || '{}');
    return value && typeof value === 'object' ? value : {};
  } catch { return {}; }
}

export function readActivities() {
  try {
    const value = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

export function recordActivity(type, details = {}) {
  const activities = readActivities();
  const item = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    date: dateKey(),
    timestamp: new Date().toISOString(),
    ...details,
  };
  activities.unshift(item);
  try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activities.slice(0, 2000))); }
  catch (error) { console.warn('Aktivitas tidak dapat disimpan:', error); }
  return item;
}

export function saveJournalEntry(date, entry) {
  const history = readJournal();
  history[date] = entry;
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(history));
  return history;
}
