export interface TestResult {
  id: string;
  timestamp: number;
  downloadSpeed: number; // Mbps
  uploadSpeed: number; // Mbps
  ping: number; // ms
  jitter: number; // ms
  duration: number; // seconds
  ipAddress?: string;
  browser?: string;
  os?: string;
}

const STORAGE_KEY = 'speedcheck_history';

// Helper to load history from LocalStorage
export const getHistory = (): TestResult[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getMockHistory(); // Seed with some nice mock history initially if empty
    return JSON.parse(raw);
  } catch (error) {
    console.error('Failed to load speed check history:', error);
    return [];
  }
};

// Helper to save history to LocalStorage
export const saveResult = (result: Omit<TestResult, 'id' | 'timestamp'>): TestResult => {
  const newResult: TestResult = {
    ...result,
    id: Math.random().toString(36).substring(2, 11),
    timestamp: Date.now(),
  };

  try {
    const current = getHistory().filter(r => !r.id.startsWith('mock-')); // Remove mock data when user runs real tests
    const updated = [newResult, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save speed check result:', error);
  }

  return newResult;
};

// Helper to clear all history
export const clearHistory = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  } catch (error) {
    console.error('Failed to clear speed check history:', error);
  }
};

// Seeding standard initial entries so the history page graphs look great from the start
const getMockHistory = (): TestResult[] => {
  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;
  
  const mockData: TestResult[] = [
    {
      id: 'mock-1',
      timestamp: now - oneDay * 4,
      downloadSpeed: 38.4,
      uploadSpeed: 18.2,
      ping: 22,
      jitter: 2.1,
      duration: 25,
      ipAddress: '192.168.1.120',
      browser: 'Google Chrome',
      os: 'Windows'
    },
    {
      id: 'mock-2',
      timestamp: now - oneDay * 3,
      downloadSpeed: 45.2,
      uploadSpeed: 22.4,
      ping: 15,
      jitter: 1.4,
      duration: 25,
      ipAddress: '192.168.1.120',
      browser: 'Google Chrome',
      os: 'Windows'
    },
    {
      id: 'mock-3',
      timestamp: now - oneDay * 2,
      downloadSpeed: 32.7,
      uploadSpeed: 12.1,
      ping: 34,
      jitter: 4.8,
      duration: 25,
      ipAddress: '192.168.1.120',
      browser: 'Google Chrome',
      os: 'Windows'
    },
    {
      id: 'mock-4',
      timestamp: now - oneDay * 1,
      downloadSpeed: 52.8,
      uploadSpeed: 26.5,
      ping: 11,
      jitter: 0.8,
      duration: 25,
      ipAddress: '192.168.1.120',
      browser: 'Google Chrome',
      os: 'Windows'
    }
  ];

  // Save the seeded mock history
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
  return mockData;
};
