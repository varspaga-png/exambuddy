import { Question } from '@/types';

export const quizQuestions: Question[] = [
  {
    id: 'q1',
    question: "In quantum mechanics, what is the probability amplitude for a particle to tunnel through a potential barrier of height V and width a, given that the particle's energy E < V?",
    options: [
      "exp(-2κa) where κ = √(2m(V-E))/ℏ",
      "exp(-κa) where κ = √(m(V-E))/ℏ",
      "1 - exp(-κa)",
      "κa/2π"
    ],
    correct: 0,
    subject: "Physics",
    difficulty: "extreme"
  },
  {
    id: 'q2',
    question: "What is the time complexity of the optimal algorithm for the 3-SAT problem in computational complexity theory?",
    options: [
      "O(n³)",
      "O(2^n)",
      "No polynomial-time algorithm is known (NP-complete)",
      "O(n log n)"
    ],
    correct: 2,
    subject: "Computer Science",
    difficulty: "extreme"
  },
  {
    id: 'q3',
    question: "In thermodynamics, what is the entropy change when 1 mole of an ideal gas undergoes isothermal expansion from volume V₁ to V₂?",
    options: [
      "R ln(V₂/V₁)",
      "nR ln(V₂/V₁)",
      "R(V₂-V₁)/V₁",
      "0 (isothermal process)"
    ],
    correct: 0,
    subject: "Chemistry",
    difficulty: "extreme"
  },
  {
    id: 'q4',
    question: "What is the chromatic polynomial of a complete graph K₅?",
    options: [
      "x(x-1)(x-2)(x-3)(x-4)",
      "x⁵ - 5x⁴ + 10x³",
      "5x⁴ - 10x³ + 5x²",
      "x⁵"
    ],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme"
  },
  {
    id: 'q5',
    question: "In differential geometry, what is the Gaussian curvature of a surface defined by z = x² + y²?",
    options: [
      "4/(1+4x²+4y²)²",
      "2/(1+4x²+4y²)",
      "0",
      "-4/(1+4x²+4y²)²"
    ],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme"
  },
  {
    id: 'q6',
    question: "What is the solution to the differential equation dy/dx + y = e^x with initial condition y(0) = 1?",
    options: [
      "y = (x+2)e^x - e^(-x)",
      "y = xe^x + e^(-x)",
      "y = (x+1)e^x",
      "y = (x/2)e^x + Ce^(-x)"
    ],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme"
  },
  {
    id: 'q7',
    question: "In organic chemistry, what is the major product when 2-methylpropene undergoes hydroboration-oxidation?",
    options: [
      "2-methylpropan-1-ol",
      "2-methylpropan-2-ol",
      "Butanol",
      "Propanol"
    ],
    correct: 0,
    subject: "Chemistry",
    difficulty: "extreme"
  },
  {
    id: 'q8',
    question: "What is the Big O notation for the worst-case time complexity of Dijkstra's algorithm using a binary heap?",
    options: [
      "O(V²)",
      "O((V + E) log V)",
      "O(V log V + E)",
      "O(E log V)"
    ],
    correct: 1,
    subject: "Computer Science",
    difficulty: "extreme"
  }
];

// Generate additional mock questions
export const generateMockQuestions = (): Question[] => {
  const baseQuestions = [...quizQuestions];
  const subjects = ["Physics", "Chemistry", "Mathematics", "Computer Science"];
  
  for (let i = baseQuestions.length; i < 20; i++) {
    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
    baseQuestions.push({
      id: `mock-${i}`,
      question: `Advanced ${randomSubject} Question ${i + 1}: This is an extremely challenging question requiring deep understanding of ${randomSubject.toLowerCase()} concepts and advanced problem-solving skills.`,
      options: [
        "Option A (Complex solution)",
        "Option B (Advanced approach)",
        "Option C (Theoretical framework)",
        "Option D (Mathematical proof)"
      ],
      correct: Math.floor(Math.random() * 4),
      subject: randomSubject,
      difficulty: "extreme"
    });
  }
  
  return baseQuestions;
};