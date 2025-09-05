import { Exam, ExamType } from '@/types';

export const exams: Record<ExamType, Exam> = {
  'jee-mains': {
    id: 'jee-mains',
    name: 'JEE Mains',
    description: 'Joint Entrance Examination - Main for engineering admissions',
    duration: 180,
    totalQuestions: 75,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    passingScore: 85
  },
  'jee-advanced': {
    id: 'jee-advanced',
    name: 'JEE Advanced',
    description: 'Joint Entrance Examination - Advanced for IIT admissions',
    duration: 180,
    totalQuestions: 54,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    passingScore: 35
  },
  'neet': {
    id: 'neet',
    name: 'NEET',
    description: 'National Eligibility cum Entrance Test for medical admissions',
    duration: 180,
    totalQuestions: 180,
    subjects: ['Physics', 'Chemistry', 'Biology'],
    passingScore: 50
  },
  'cuet': {
    id: 'cuet',
    name: 'CUET',
    description: 'Common University Entrance Test for university admissions',
    duration: 120,
    totalQuestions: 60,
    subjects: ['English', 'General Knowledge', 'Domain Subject'],
    passingScore: 60
  },
  'sat': {
    id: 'sat',
    name: 'SAT',
    description: 'Scholastic Assessment Test for US college admissions',
    duration: 180,
    totalQuestions: 154,
    subjects: ['Mathematics', 'Evidence-Based Reading', 'Writing'],
    passingScore: 1200
  },
  'cat': {
    id: 'cat',
    name: 'CAT',
    description: 'Common Admission Test for MBA admissions',
    duration: 120,
    totalQuestions: 66,
    subjects: ['Verbal Ability', 'Data Interpretation', 'Quantitative Aptitude'],
    passingScore: 85
  },
  'gate': {
    id: 'gate',
    name: 'GATE',
    description: 'Graduate Aptitude Test in Engineering',
    duration: 180,
    totalQuestions: 65,
    subjects: ['Engineering Mathematics', 'General Aptitude', 'Core Subject'],
    passingScore: 25
  },
  'upsc': {
    id: 'upsc',
    name: 'UPSC CSE',
    description: 'Union Public Service Commission Civil Services Examination',
    duration: 120,
    totalQuestions: 100,
    subjects: ['General Studies', 'CSAT', 'Optional Subject'],
    passingScore: 33
  }
};

export const getExamById = (examId: ExamType): Exam => {
  return exams[examId];
};

export const getAllExams = (): Exam[] => {
  return Object.values(exams);
};