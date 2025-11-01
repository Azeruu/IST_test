// ========================================
// TYPE DEFINITIONS
// ========================================

export interface Question {
  id: number;
  category: Category;
  question: string;
  options: [string, string, string, string];
  correctAnswer: 0 | 1 | 2 | 3;
  weight: number;
}

export type Category = 'Logika' | 'Verbal' | 'Numerik' | 'Spasial';

export interface CategoryScore {
  correct: number;
  total: number;
  percentage: number;
}

export interface CategoryScores {
  [category: string]: CategoryScore;
}

export interface TestResult {
  timestamp: string;
  totalQuestions: number;
  totalCorrect: number;
  totalPercentage: number;
  categoryScores: CategoryScores;
  timeTaken: number;
  characteristics: string[];
}

export interface Answers {
  [questionId: number]: number;
}

export type PageType = 'home' | 'test' | 'results' | 'admin';

// Storage Response Types
export interface StorageGetResponse {
  key: string;
  value: string;
  shared: boolean;
}

export interface StorageSetResponse {
  key: string;
  value: string;
  shared: boolean;
}

export interface StorageListResponse {
  keys: string[];
  prefix?: string;
  shared: boolean;
}

// Component Props Types
export interface HomePageProps {
  questions: Question[];
  onStartTest: () => void;
  onGoToAdmin: () => void;
}

export interface TestPageProps {
  questions: Question[];
  currentQuestion: number;
  answers: Answers;
  timeLeft: number;
  onAnswer: (questionId: number, answerIndex: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
}

export interface ResultsPageProps {
  results: TestResult | null;
  onBackHome: () => void;
}

export interface AdminPanelProps {
  questions: Question[];
  onUpdateQuestions: (questions: Question[]) => Promise<void>;
  onBackHome: () => void;
}

// Chart Data Types
export interface RadarChartData {
  category: string;
  percentage: number;
}

export interface BarChartData {
  category: string;
  correct: number;
  total: number;
}