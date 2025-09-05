import { Question, ExamType } from '@/types';

// JEE Mains Questions
const jeeMainsQuestions: Question[] = [
  {
    id: 'jee-m-1',
    examType: 'jee-mains',
    question: 'The electric field at the center of a uniformly charged ring of radius R and total charge Q is:',
    options: ['kQ/R²', '0', 'kQ/2R²', 'kQ/4πR²'],
    correct: 1,
    subject: 'Physics',
    difficulty: 'medium',
    explanation: 'Due to symmetry, the electric field contributions from opposite sides of the ring cancel out, resulting in zero net electric field at the center.',
    hint: 'Consider the symmetry of the charge distribution and how electric field vectors from opposite points add up.',
    chapter: 'Electric Charges and Fields',
    marks: 4
  },
  {
    id: 'jee-m-2',
    examType: 'jee-mains',
    question: 'The number of moles of KMnO₄ required to oxidize 1 mole of Fe²⁺ in acidic medium is:',
    options: ['1/5', '1/3', '1', '5'],
    correct: 0,
    subject: 'Chemistry',
    difficulty: 'medium',
    explanation: 'In acidic medium: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. Since Fe²⁺ → Fe³⁺ + e⁻, 5 moles of Fe²⁺ require 1 mole of KMnO₄.',
    hint: 'Balance the redox reaction and count the electrons transferred.',
    chapter: 'Redox Reactions',
    marks: 4
  },
  {
    id: 'jee-m-3',
    examType: 'jee-mains',
    question: 'If f(x) = x³ - 3x + 2, then f\'(1) equals:',
    options: ['0', '2', '3', '-1'],
    correct: 0,
    subject: 'Mathematics',
    difficulty: 'easy',
    explanation: 'f\'(x) = 3x² - 3. At x = 1: f\'(1) = 3(1)² - 3 = 3 - 3 = 0.',
    hint: 'Find the derivative and substitute x = 1.',
    chapter: 'Limits and Derivatives',
    marks: 4
  }
];

// NEET Questions
const neetQuestions: Question[] = [
  {
    id: 'neet-1',
    examType: 'neet',
    question: 'Which of the following is NOT a function of the liver?',
    options: ['Bile production', 'Glucose storage', 'Insulin production', 'Detoxification'],
    correct: 2,
    subject: 'Biology',
    difficulty: 'medium',
    explanation: 'Insulin is produced by the beta cells of the pancreas, not the liver. The liver produces bile, stores glucose as glycogen, and detoxifies harmful substances.',
    hint: 'Think about which organ produces insulin.',
    chapter: 'Human Physiology',
    marks: 4
  },
  {
    id: 'neet-2',
    examType: 'neet',
    question: 'The work function of a metal is 2.5 eV. The maximum kinetic energy of photoelectrons when light of wavelength 400 nm is incident on it is:',
    options: ['0.6 eV', '0.8 eV', '1.1 eV', '1.5 eV'],
    correct: 0,
    subject: 'Physics',
    difficulty: 'hard',
    explanation: 'E = hc/λ = 1240/400 = 3.1 eV. KEmax = E - φ = 3.1 - 2.5 = 0.6 eV',
    hint: 'Use Einstein\'s photoelectric equation: KEmax = hf - φ',
    chapter: 'Dual Nature of Radiation',
    marks: 4
  }
];

// SAT Questions
const satQuestions: Question[] = [
  {
    id: 'sat-1',
    examType: 'sat',
    question: 'If 2x + 3y = 12 and x - y = 1, what is the value of x?',
    options: ['2', '3', '4', '5'],
    correct: 1,
    subject: 'Mathematics',
    difficulty: 'medium',
    explanation: 'From x - y = 1, we get x = y + 1. Substituting in 2x + 3y = 12: 2(y + 1) + 3y = 12, so 5y = 10, y = 2, x = 3.',
    hint: 'Solve the system of equations using substitution or elimination.',
    chapter: 'Algebra',
    marks: 1
  }
];

// Mock question generators for different exams
export const getQuestionsByExam = (examType: ExamType): Question[] => {
  const baseQuestions: Record<ExamType, Question[]> = {
    'jee-mains': jeeMainsQuestions,
    'jee-advanced': jeeMainsQuestions, // Would expand with specific advanced questions
    'neet': neetQuestions,
    'cuet': satQuestions, // Placeholder
    'sat': satQuestions,
    'cat': satQuestions, // Placeholder
    'gate': jeeMainsQuestions, // Placeholder
    'upsc': satQuestions // Placeholder
  };

  return baseQuestions[examType] || [];
};

export const generateDailyQuestions = (examType: ExamType, date: string): Question[] => {
  const allQuestions = getQuestionsByExam(examType);
  const seed = date.split('-').reduce((acc, val) => acc + parseInt(val), 0);
  
  // Shuffle questions based on date seed
  const shuffled = [...allQuestions].sort(() => {
    return (seed * 9301 + 49297) % 233280 / 233280 - 0.5;
  });
  
  return shuffled.slice(0, 5);
};

export const generateWeeklyMockQuestions = (examType: ExamType, weekNumber: number): Question[] => {
  const allQuestions = getQuestionsByExam(examType);
  const mockSize = Math.min(20, allQuestions.length);
  
  // Generate questions based on week number
  const shuffled = [...allQuestions].sort(() => {
    return (weekNumber * 7919 + 65537) % 982451 / 982451 - 0.5;
  });
  
  return shuffled.slice(0, mockSize);
};