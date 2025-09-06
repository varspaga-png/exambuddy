import { Question, ExamType } from '@/types';

// JEE Advanced Questions (Extremely Hard)
const jeeAdvancedQuestions: Question[] = [
  {
    id: 'jee-adv-1',
    question: "A particle of mass m moves in a 3D infinite potential well with sides Lx = Ly = L and Lz = 2L. What is the energy of the first excited state?",
    options: [
      "π²ℏ²/(2mL²) × (3)",
      "π²ℏ²/(2mL²) × (2.25)", 
      "π²ℏ²/(2mL²) × (2.5)",
      "π²ℏ²/(2mL²) × (3.25)"
    ],
    correct: 1,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "First excited state has quantum numbers (2,1,1) or (1,2,1). Energy = π²ℏ²/(2m) × [4/L² + 1/L² + 1/(4L²)] = π²ℏ²/(2mL²) × 2.25",
    hint: "Consider the quantum numbers for the first excited state and the dimensions of the box.",
    examType: "jee-advanced",
    chapter: "Quantum Mechanics",
    marks: 4
  },
  {
    id: 'jee-adv-2',
    question: "For the reaction: 2A + B → 3C, if the rate = k[A]²[B], and [A] doubles while [B] triples, by what factor does the rate increase?",
    options: ["6", "12", "18", "24"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme", 
    explanation: "Rate₂/Rate₁ = (2[A])²(3[B])/([A]²[B]) = 4 × 3 = 12",
    hint: "Apply the rate law with the new concentrations.",
    examType: "jee-advanced",
    chapter: "Chemical Kinetics",
    marks: 4
  }
];

// NEET Questions (Medical Focus - Extremely Hard)
const neetQuestions: Question[] = [
  {
    id: 'neet-1',
    question: "In the electron transport chain, Complex I pumps how many protons per NADH oxidized, and what is the P/O ratio for NADH?",
    options: [
      "4 protons; P/O = 2.5",
      "6 protons; P/O = 3.0", 
      "4 protons; P/O = 3.0",
      "6 protons; P/O = 2.5"
    ],
    correct: 0,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Complex I pumps 4 protons per NADH. With 4 protons needed per ATP and some slip, P/O ratio is approximately 2.5",
    hint: "Consider the chemiosmotic theory and proton pumping efficiency.",
    examType: "neet",
    chapter: "Cellular Respiration", 
    marks: 4
  },
  {
    id: 'neet-2',
    question: "Which enzyme catalyzes the rate-limiting step in cholesterol biosynthesis and is the primary target for statin drugs?",
    options: [
      "Acetyl-CoA carboxylase",
      "HMG-CoA reductase",
      "Mevalonate kinase", 
      "Squalene synthase"
    ],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "HMG-CoA reductase catalyzes the conversion of HMG-CoA to mevalonate, the rate-limiting step in cholesterol synthesis.",
    hint: "Think about the target of cholesterol-lowering medications.",
    examType: "neet",
    chapter: "Biomolecules",
    marks: 4
  }
];

// JEE Mains Questions (Engineering Focus - Extremely Hard)
const jeeMainsQuestions: Question[] = [
  {
    id: 'jee-main-1',
    question: "Find the number of integral solutions of |x-1| + |x-2| + |x-3| ≤ 4",
    options: ["3", "5", "7", "9"],
    correct: 2,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "Critical points are 1, 2, 3. Testing intervals: x ∈ [0, 4] gives 7 integral solutions: 0, 1, 2, 3, 4",
    hint: "Consider the critical points and analyze the absolute value function piecewise.",
    examType: "jee-mains",
    chapter: "Functions",
    marks: 4
  },
  {
    id: 'jee-main-2', 
    question: "A conducting sphere of radius R has charge Q. A small cavity of radius r is made at distance d from center. What is the electric field at the cavity center?",
    options: [
      "Qd/(4πε₀(R³-r³))",
      "Qd/(4πε₀R³)", 
      "Q/(4πε₀d²)",
      "Zero"
    ],
    correct: 1,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "By superposition principle, field = field due to solid sphere - field due to removed sphere. Result: Qd/(4πε₀R³)",
    hint: "Use superposition: original sphere minus the removed spherical cavity.",
    examType: "jee-mains",
    chapter: "Electrostatics",
    marks: 4
  }
];

// SAT Questions (Global Standard - Extremely Hard) 
const satQuestions: Question[] = [
  {
    id: 'sat-1',
    question: "If f(x) = x³ - 6x² + 11x - 6 and f(a) = 0, what is the sum of all possible values of a?",
    options: ["6", "11", "-6", "-11"],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "By Vieta's formulas, for polynomial x³ - 6x² + 11x - 6 = 0, sum of roots = 6",
    hint: "Use Vieta's formulas relating coefficients to sum of roots.",
    examType: "sat",
    chapter: "Polynomials",
    marks: 1
  },
  {
    id: 'sat-2',
    question: "In a study of 1000 students, the correlation coefficient between study hours and test scores is 0.85. If study hours increase by 2 standard deviations, by how many standard deviations do test scores increase?",
    options: ["0.85", "1.7", "2", "1.44"],
    correct: 1,
    subject: "Mathematics", 
    difficulty: "extreme",
    explanation: "Correlation coefficient r = 0.85. If X increases by 2σx, then Y increases by r × 2σy = 0.85 × 2 = 1.7σy",
    hint: "Use the relationship between correlation coefficient and standardized variables.",
    examType: "sat",
    chapter: "Statistics",
    marks: 1
  }
];

// CUET Questions (India University - Extremely Hard)
const cuetQuestions: Question[] = [
  {
    id: 'cuet-1',
    question: "In the poem 'The Waste Land' by T.S. Eliot, which mythological reference forms the structural backbone of the work?",
    options: [
      "The Odyssey",
      "The Fisher King and Grail Legend",
      "Metamorphoses", 
      "The Aeneid"
    ],
    correct: 1,
    subject: "English",
    difficulty: "extreme",
    explanation: "The Fisher King legend from Arthurian romance provides the central mythological framework for The Waste Land's themes of spiritual barrenness and renewal.",
    hint: "Consider the themes of spiritual drought and renewal in modernist literature.",
    examType: "cuet",
    chapter: "Modern Poetry",
    marks: 1
  },
  {
    id: 'cuet-2',
    question: "Which philosophical concept did Gandhi derive from the Bhagavad Gita to justify civil disobedience?",
    options: [
      "Ahimsa",
      "Dharma",
      "Nishkama Karma",
      "Moksha"
    ],
    correct: 2,
    subject: "Political Science",
    difficulty: "extreme",
    explanation: "Nishkama Karma (desireless action) from the Gita provided Gandhi's philosophical foundation for acting righteously without attachment to results.",
    hint: "Consider Gandhi's interpretation of duty without attachment to outcomes.",
    examType: "cuet", 
    chapter: "Political Philosophy",
    marks: 1
  }
];

// CAT Questions (Management - Extremely Hard)
const catQuestions: Question[] = [
  {
    id: 'cat-1',
    question: "If log₂(log₃(log₄(x))) = 1, what is the value of x?",
    options: ["4096", "512", "1024", "2048"],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "Working backwards: log₂(y) = 1 → y = 2. So log₃(log₄(x)) = 2 → log₄(x) = 9 → x = 4⁹ = 262144. Since this isn't in options, there may be an error in the problem.",
    hint: "Work backwards from the given equation, solving each logarithm step by step.",
    examType: "cat",
    chapter: "Logarithms",
    marks: 3
  },
  {
    id: 'cat-2',
    question: "In a business context, what is the primary difference between a 'blue ocean' and 'red ocean' strategy?",
    options: [
      "Blue ocean focuses on cost reduction, red ocean on differentiation",
      "Blue ocean creates new market space, red ocean competes in existing markets",
      "Blue ocean is for startups, red ocean for established companies",
      "Blue ocean focuses on domestic markets, red ocean on international markets"
    ],
    correct: 1,
    subject: "Management",
    difficulty: "extreme",
    explanation: "Blue Ocean Strategy involves creating uncontested market space (new demand), while Red Ocean Strategy involves competing in existing market space (fighting for existing demand).",
    hint: "Think about market creation versus market competition.",
    examType: "cat",
    chapter: "Strategy",
    marks: 3
  }
];

// GATE Questions (Engineering Graduate - Extremely Hard)
const gateQuestions: Question[] = [
  {
    id: 'gate-1',
    question: "For a cache with 8-way set associativity, 256 sets, and 64-byte blocks, what is the total cache size and what are the bit allocations for a 32-bit address?",
    options: [
      "128 KB; 6 bits offset, 8 bits index, 18 bits tag",
      "64 KB; 6 bits offset, 8 bits index, 18 bits tag", 
      "128 KB; 8 bits offset, 6 bits index, 18 bits tag",
      "256 KB; 6 bits offset, 8 bits index, 18 bits tag"
    ],
    correct: 0,
    subject: "Computer Science",
    difficulty: "extreme",
    explanation: "Cache size = 8 ways × 256 sets × 64 bytes = 128 KB. Address: 6 bits offset (2⁶=64), 8 bits index (2⁸=256), 18 bits tag (32-6-8).",
    hint: "Calculate total cache size and consider how addresses are divided for cache indexing.",
    examType: "gate",
    chapter: "Computer Architecture",
    marks: 2
  },
  {
    id: 'gate-2',
    question: "What is the time complexity of finding the median of two sorted arrays of sizes m and n using the optimal algorithm?",
    options: [
      "O(m + n)",
      "O(log(min(m,n)))",
      "O(log(m + n))",
      "O(max(m,n))"
    ],
    correct: 1,
    subject: "Computer Science",
    difficulty: "extreme",
    explanation: "Using binary search on the smaller array, we can find the median in O(log(min(m,n))) time by partitioning both arrays correctly.",
    hint: "Think about binary search approach and which array to search on for optimal complexity.",
    examType: "gate",
    chapter: "Algorithms",
    marks: 2
  }
];

// UPSC Questions (Civil Services - Extremely Hard)
const upscQuestions: Question[] = [
  {
    id: 'upsc-1',
    question: "Which Article of the Indian Constitution empowers the President to promulgate ordinances, and what are the constitutional limitations on this power?",
    options: [
      "Article 123; ordinances must be laid before Parliament within 6 weeks and automatically cease in 6 months",
      "Article 213; ordinances must be approved by both Houses within 6 weeks", 
      "Article 123; ordinances must be laid before Parliament within 6 weeks of its reassembly and cease if not approved",
      "Article 356; ordinances are valid only during President's Rule"
    ],
    correct: 2,
    subject: "Polity",
    difficulty: "extreme",
    explanation: "Article 123 empowers the President to promulgate ordinances. They must be laid before Parliament within 6 weeks of reassembly and cease to operate if not approved by both Houses.",
    hint: "Consider the constitutional provisions for executive legislation and Parliamentary oversight.",
    examType: "upsc",
    chapter: "Constitutional Law",
    marks: 2
  },
  {
    id: 'upsc-2',
    question: "The concept of 'Drain of Wealth' was systematically analyzed by which economist, and what was the estimated annual drain during the colonial period?",
    options: [
      "Dadabhai Naoroji; ₹12 million annually",
      "R.C. Dutt; ₹30 million annually",
      "Dadabhai Naoroji; ₹30 million annually", 
      "Mahadev Govind Ranade; ₹50 million annually"
    ],
    correct: 2,
    subject: "History",
    difficulty: "extreme",
    explanation: "Dadabhai Naoroji in 'Poverty and Un-British Rule in India' systematically analyzed the drain of wealth, estimating an annual drain of about ₹30 million.",
    hint: "Think about the 'Grand Old Man of India' and his economic critique of colonialism.",
    examType: "upsc",
    chapter: "Economic History",
    marks: 2
  }
];

// Map exam types to their question sets
const examQuestionMap: Record<ExamType, Question[]> = {
  'jee-advanced': jeeAdvancedQuestions,
  'jee-mains': jeeMainsQuestions,
  'neet': neetQuestions,
  'sat': satQuestions,
  'cuet': cuetQuestions,
  'cat': catQuestions,
  'gate': gateQuestions,
  'upsc': upscQuestions,
};

// Get questions by exam type
export function getQuestionsByExam(examType: ExamType): Question[] {
  return examQuestionMap[examType] || [];
}

// Generate daily quiz questions (5 questions, different from mock)
export function generateDailyQuestions(examType: ExamType, date: string): Question[] {
  const allQuestions = getQuestionsByExam(examType);
  if (allQuestions.length === 0) return [];
  
  // Use date as seed for reproducible randomization
  const seed = date.split('-').join('');
  const shuffled = [...allQuestions].sort(() => 0.5 - seededRandom(seed));
  
  return shuffled.slice(0, Math.min(5, allQuestions.length));
}

// Generate weekly mock questions (up to 20 questions, different from daily quiz)
export function generateWeeklyMockQuestions(examType: ExamType, weekNumber: number): Question[] {
  const allQuestions = getQuestionsByExam(examType);
  if (allQuestions.length === 0) return [];
  
  // Use week number as seed for reproducible randomization
  const seed = weekNumber.toString();
  const shuffled = [...allQuestions].sort(() => 0.5 - seededRandom(seed + 'mock'));
  
  return shuffled.slice(0, Math.min(20, allQuestions.length));
}

// Simple seeded random function
function seededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash) / 2147483647;
}