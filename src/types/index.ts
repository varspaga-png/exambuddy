export type ExamType = 'jee-mains' | 'jee-advanced' | 'neet' | 'cuet' | 'sat' | 'cat' | 'gate' | 'upsc';

export interface Exam {
  id: ExamType;
  name: string;
  description: string;
  duration: number; // in minutes
  totalQuestions: number;
  subjects: string[];
  passingScore: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  explanation: string;
  hint: string;
  examType: ExamType;
  chapter?: string;
  marks: number;
}

export interface DoubtQuery {
  id: string;
  question: string;
  subject: string;
  timestamp: number;
  response?: string;
  status: 'pending' | 'answered';
  examType: ExamType;
}

export interface PerformanceData {
  type: 'quiz' | 'mock';
  score: number;
  total: number;
  accuracy: number;
  timeUsed?: number;
  timestamp: number;
  subjectPerformance: Record<string, { correct: number; total: number }>;
  examType: ExamType;
  predictedScore?: number;
}

export interface UserStats {
  dailyQuizCount: number;
  weeklyQuizCount: number;
  dailyMockCount: number;
  weeklyMockCount: number;
  dailyDoubtCount: number;
  currentPlan: 'free' | 'pro';
  selectedExam: ExamType | null;
  performance: PerformanceData[];
  doubts: DoubtQuery[];
  lastQuestionRefresh: string;
  lastMockRefresh: string;
}

export interface PlanLimits {
  dailyQuiz: number;
  weeklyQuiz: number;
  dailyMock: number;
  weeklyMock: number;
  dailyDoubts: number;
}