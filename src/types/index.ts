export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
}

export interface PerformanceData {
  type: 'quiz' | 'mock';
  score: number;
  total: number;
  accuracy: number;
  timeUsed?: number;
  timestamp: number;
  subjectPerformance: Record<string, { correct: number; total: number }>;
}

export interface UserStats {
  dailyQuizCount: number;
  weeklyQuizCount: number;
  dailyMockCount: number;
  weeklyMockCount: number;
  currentPlan: 'free' | 'pro';
  performance: PerformanceData[];
}

export interface PlanLimits {
  dailyQuiz: number;
  weeklyQuiz: number;
  dailyMock: number;
  weeklyMock: number;
}