import type { Question, TestResult } from '@/types';

const KEYS = {
  questions: 'psikotest:questions',
  results: 'psikotest:results',
};

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export const storage = {
  async getQuestions(): Promise<Question[]> {
    const raw = localStorage.getItem(KEYS.questions);
    return safeParse<Question[]>(raw, []);
  },

  async saveQuestions(questions: Question[]): Promise<void> {
    localStorage.setItem(KEYS.questions, JSON.stringify(questions));
  },

  async saveResult(result: TestResult): Promise<void> {
    const raw = localStorage.getItem(KEYS.results);
    const list = safeParse<TestResult[]>(raw, []);
    list.push(result);
    localStorage.setItem(KEYS.results, JSON.stringify(list));
  },

  async getResults(): Promise<TestResult[]> {
    const raw = localStorage.getItem(KEYS.results);
    return safeParse<TestResult[]>(raw, []);
  },
};