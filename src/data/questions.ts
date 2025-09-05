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
    difficulty: "extreme",
    explanation: "The transmission coefficient involves the exponential term exp(-2κa) where κ represents the decay constant in the classically forbidden region.",
    hint: "Think about the wave function decay in the barrier region and the transmission coefficient.",
    examType: "jee-advanced",
    chapter: "Quantum Mechanics",
    marks: 4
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
    difficulty: "extreme",
    explanation: "3-SAT is NP-complete, meaning no polynomial-time algorithm is currently known, and it's one of the classic problems used to prove NP-completeness.",
    hint: "Consider the classification of this problem in computational complexity theory.",
    examType: "gate",
    chapter: "Computational Complexity",
    marks: 2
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
    difficulty: "extreme",
    explanation: "For an isothermal process, ΔS = nR ln(V₂/V₁). Since n = 1 mole, ΔS = R ln(V₂/V₁).",
    hint: "Use the formula for entropy change in isothermal expansion: ΔS = nR ln(Vf/Vi).",
    examType: "jee-mains",
    chapter: "Thermodynamics",
    marks: 4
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
    difficulty: "extreme",
    explanation: "For a complete graph Kₙ, the chromatic polynomial is x(x-1)(x-2)...(x-n+1). For K₅, this gives x(x-1)(x-2)(x-3)(x-4).",
    hint: "In a complete graph, each vertex must have a different color from all others.",
    examType: "gate",
    chapter: "Graph Theory",
    marks: 2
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
    difficulty: "extreme",
    explanation: "Using the formula K = (zₓₓzᵧᵧ - z²ₓᵧ)/(1 + z²ₓ + z²ᵧ)², where zₓₓ = 2, zᵧᵧ = 2, zₓᵧ = 0, we get K = 4/(1+4x²+4y²)².",
    hint: "Use the formula for Gaussian curvature: K = (fₓₓfᵧᵧ - f²ₓᵧ)/(1 + f²ₓ + f²ᵧ)².",
    examType: "jee-advanced",
    chapter: "Differential Geometry",
    marks: 4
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
    difficulty: "extreme",
    explanation: "This is a first-order linear ODE. Using integrating factor e^x, the general solution is y = (x + C)e^x - e^(-x). With y(0) = 1, we get C = 2.",
    hint: "Use the integrating factor method. The integrating factor is e^∫P(x)dx where P(x) = 1.",
    examType: "jee-mains",
    chapter: "Differential Equations",
    marks: 4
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
    difficulty: "extreme",
    explanation: "Hydroboration-oxidation follows anti-Markovnikov addition. The boron adds to the less substituted carbon, leading to 2-methylpropan-1-ol as the major product.",
    hint: "Remember that hydroboration-oxidation is anti-Markovnikov and syn addition.",
    examType: "neet",
    chapter: "Organic Chemistry",
    marks: 4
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
    difficulty: "extreme",
    explanation: "With a binary heap, we have V extract-min operations (O(log V) each) and E decrease-key operations (O(log V) each), giving O((V + E) log V).",
    hint: "Consider the operations on the binary heap: extract-min and decrease-key, and how many times each is performed.",
    examType: "gate",
    chapter: "Algorithms",
    marks: 2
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
      difficulty: "extreme",
      explanation: `This ${randomSubject.toLowerCase()} concept requires understanding of advanced principles and their applications in real-world scenarios.`,
      hint: `Focus on the fundamental principles of ${randomSubject.toLowerCase()} and their interconnections.`,
      examType: 'jee-mains',
      chapter: `Advanced ${randomSubject}`,
      marks: 4
    });
  }
  
  return baseQuestions;
};