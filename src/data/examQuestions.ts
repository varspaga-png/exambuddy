import { Question, ExamType } from '@/types';

// JEE Advanced Quiz Questions (5 questions)
const jeeAdvancedQuizQuestions: Question[] = [
  {
    id: 'jee-adv-quiz-1',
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
    id: 'jee-adv-quiz-2',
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
  },
  {
    id: 'jee-adv-quiz-3',
    question: "Find the number of 4×4 matrices with entries in {0,1} that have exactly one 1 in each row and column.",
    options: ["16", "24", "120", "256"],
    correct: 1,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "These are permutation matrices. Number of permutations of 4 elements = 4! = 24",
    hint: "Think about permutation matrices and arrangement of elements.",
    examType: "jee-advanced",
    chapter: "Matrices",
    marks: 4
  },
  {
    id: 'jee-adv-quiz-4',
    question: "A conducting wire bent into a semicircle of radius R rotates with angular velocity ω in a uniform magnetic field B perpendicular to the plane. What is the EMF induced?",
    options: ["BωR²/2", "BωR²", "πBωR²/2", "2BωR²"],
    correct: 0,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "EMF = ∫(v × B)·dl = BωR²/2 by integrating the motional EMF along the semicircle",
    hint: "Use Faraday's law for a rotating conductor in magnetic field.",
    examType: "jee-advanced",
    chapter: "Electromagnetic Induction",
    marks: 4
  },
  {
    id: 'jee-adv-quiz-5',
    question: "What is the hybridization and bond angle in IF₅?",
    options: ["sp³d, 90°", "sp³d², 90°", "sp³d², 72°", "sp³d, 120°"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "IF₅ has 6 electron pairs (5 bonding, 1 lone pair) around I, so sp³d² hybridization with square pyramidal geometry and 90° bond angles",
    hint: "Consider VSEPR theory and electron pair geometry around iodine.",
    examType: "jee-advanced",
    chapter: "Chemical Bonding",
    marks: 4
  }
];

// JEE Advanced Mock Questions (20 questions)
const jeeAdvancedMockQuestions: Question[] = [
  {
    id: 'jee-adv-mock-1',
    question: "In a double-slit experiment with electrons, if the velocity of electrons is halved, how does the fringe width change?",
    options: ["Doubles", "Halves", "Quadruples", "Remains same"],
    correct: 0,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "λ = h/p = h/(mv). If v halves, λ doubles. Since fringe width ∝ λ, fringe width doubles.",
    hint: "Use de Broglie wavelength and its relationship with fringe width.",
    examType: "jee-advanced",
    chapter: "Wave Particle Duality",
    marks: 4
  },
  {
    id: 'jee-adv-mock-2',
    question: "Find the coefficient of x⁷ in the expansion of (1-x)⁻¹(1-x²)⁻¹(1-x³)⁻¹",
    options: ["7", "8", "10", "12"],
    correct: 1,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "This is the number of partitions of 7 using parts 1, 2, 3. Counting systematically gives 8 partitions.",
    hint: "Think about generating functions and partitions of integers.",
    examType: "jee-advanced",
    chapter: "Combinatorics",
    marks: 4
  },
  {
    id: 'jee-adv-mock-3',
    question: "What is the major product when 2-methylbut-2-ene reacts with HBr in presence of peroxides?",
    options: ["2-bromo-2-methylbutane", "1-bromo-2-methylbutane", "3-bromo-2-methylbutane", "2-bromo-3-methylbutane"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "In presence of peroxides, anti-Markovnikov addition occurs via free radical mechanism, giving 1-bromo-2-methylbutane.",
    hint: "Consider the effect of peroxides on the mechanism of HBr addition.",
    examType: "jee-advanced",
    chapter: "Organic Chemistry",
    marks: 4
  },
  {
    id: 'jee-adv-mock-4',
    question: "A hydrogen atom in its ground state is placed in a uniform electric field E. What is the first-order energy correction due to the Stark effect?",
    options: ["0", "-eEa₀", "eEa₀", "-e²E²a₀²/(4E₁)"],
    correct: 0,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "Ground state of hydrogen has spherical symmetry, so first-order Stark shift is zero. Second-order correction is needed.",
    hint: "Consider the parity and symmetry of the ground state wavefunction.",
    examType: "jee-advanced",
    chapter: "Quantum Mechanics",
    marks: 4
  },
  {
    id: 'jee-adv-mock-5',
    question: "If A is a 3×3 matrix with eigenvalues 1, 2, 3, what are the eigenvalues of A² - 3A + 2I?",
    options: ["0, 0, 2", "-1, 0, 1", "0, 1, 2", "1, 2, 3"],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "If λ is eigenvalue of A, then eigenvalue of A² - 3A + 2I is λ² - 3λ + 2 = (λ-1)(λ-2). For λ = 1,2,3: 0,0,2",
    hint: "Use the property that if λ is eigenvalue of A, then p(λ) is eigenvalue of p(A).",
    examType: "jee-advanced",
    chapter: "Linear Algebra",
    marks: 4
  }
];

// NEET Quiz Questions (5 questions)
const neetQuizQuestions: Question[] = [
  {
    id: 'neet-quiz-1',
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
    id: 'neet-quiz-2',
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
  },
  {
    id: 'neet-quiz-3',
    question: "In mammalian kidney, which structure is responsible for the final concentration of urine and what hormone regulates it?",
    options: [
      "Proximal tubule; Aldosterone",
      "Loop of Henle; ADH",
      "Collecting duct; ADH", 
      "Distal tubule; Aldosterone"
    ],
    correct: 2,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "The collecting duct is the final site for urine concentration, regulated by ADH (antidiuretic hormone) which controls water permeability.",
    hint: "Consider where final water reabsorption occurs and which hormone controls water balance.",
    examType: "neet",
    chapter: "Human Physiology",
    marks: 4
  },
  {
    id: 'neet-quiz-4',
    question: "What is the products when benzene reacts with acetyl chloride in presence of anhydrous AlCl₃?",
    options: ["Acetophenone", "Phenylacetic acid", "Benzyl acetate", "Phenol"],
    correct: 0,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "This is Friedel-Crafts acylation reaction producing acetophenone (phenyl methyl ketone).",
    hint: "Consider Friedel-Crafts acylation mechanism with acid chlorides.",
    examType: "neet",
    chapter: "Aromatic Chemistry",
    marks: 4
  },
  {
    id: 'neet-quiz-5',
    question: "During muscle contraction, what happens to the I-band and A-band?",
    options: [
      "Both shorten",
      "I-band shortens, A-band remains constant",
      "I-band remains constant, A-band shortens",
      "Both remain constant"
    ],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "During contraction, I-band (containing only actin) shortens as actin slides over myosin. A-band (length of myosin) remains constant.",
    hint: "Consider the sliding filament theory and what each band represents.",
    examType: "neet",
    chapter: "Muscle Physiology",
    marks: 4
  }
];

// NEET Mock Questions (20 questions)
const neetMockQuestions: Question[] = [
  {
    id: 'neet-mock-1',
    question: "Which amino acid sequence motif is essential for nuclear localization signal (NLS)?",
    options: [
      "Lys-Lys-Lys-Arg-Lys",
      "Pro-Lys-Lys-Lys-Arg-Lys-Val",
      "Gly-Pro-Pro-Gly",
      "Leu-Leu-Leu-Leu"
    ],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "The classical NLS contains clusters of basic amino acids like Pro-Lys-Lys-Lys-Arg-Lys-Val sequence found in SV40 T antigen.",
    hint: "Think about the charge properties needed for nuclear transport.",
    examType: "neet",
    chapter: "Cell Biology",
    marks: 4
  },
  {
    id: 'neet-mock-2',
    question: "What is the stereochemistry of the product when (R)-2-bromobutane undergoes SN2 reaction with OH⁻?",
    options: ["(R)-2-butanol", "(S)-2-butanol", "Racemic mixture", "No reaction"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "SN2 mechanism involves backside attack leading to inversion of configuration. (R)-substrate gives (S)-product.",
    hint: "Remember SN2 mechanism always involves inversion of stereochemistry.",
    examType: "neet",
    chapter: "Organic Mechanisms",
    marks: 4
  },
  {
    id: 'neet-mock-3',
    question: "Which enzyme deficiency leads to phenylketonuria (PKU) and what is the accumulated metabolite?",
    options: [
      "Tyrosinase; Tyrosine",
      "Phenylalanine hydroxylase; Phenylalanine",
      "Tyrosine aminotransferase; Phenylpyruvate",
      "Homogentisate oxidase; Homogentisic acid"
    ],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "PKU is caused by deficiency of phenylalanine hydroxylase, leading to accumulation of phenylalanine and its metabolites.",
    hint: "Consider the first step in phenylalanine catabolism pathway.",
    examType: "neet",
    chapter: "Biochemistry",
    marks: 4
  },
  {
    id: 'neet-mock-4',
    question: "In ECG, what does the T-wave represent and what ion movement causes it?",
    options: [
      "Atrial depolarization; Na⁺ influx",
      "Ventricular depolarization; Na⁺ influx",
      "Ventricular repolarization; K⁺ efflux",
      "Atrial repolarization; K⁺ efflux"
    ],
    correct: 2,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "T-wave represents ventricular repolarization caused by K⁺ efflux, restoring the resting membrane potential.",
    hint: "Consider what happens after ventricular contraction in cardiac cycle.",
    examType: "neet",
    chapter: "Cardiovascular System",
    marks: 4
  },
  {
    id: 'neet-mock-5',
    question: "What is the coordination number and oxidation state of central metal in [Co(NH₃)₆]Cl₃?",
    options: ["6, +2", "6, +3", "3, +3", "3, +6"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Six NH₃ ligands give coordination number 6. Three Cl⁻ ions balance +3 charge on [Co(NH₃)₆]³⁺, so Co is +3.",
    hint: "Count ligands for coordination number and balance charges for oxidation state.",
    examType: "neet",
    chapter: "Coordination Chemistry",
    marks: 4
  }
];

// Combine all exam questions
const examQuestionMap: Record<ExamType, Question[]> = {
  'jee-advanced': [...jeeAdvancedQuizQuestions, ...jeeAdvancedMockQuestions],
  'neet': [...neetQuizQuestions, ...neetMockQuestions],
  'jee-mains': [...jeeAdvancedQuizQuestions, ...jeeAdvancedMockQuestions], // Reuse for now
  'sat': [...jeeAdvancedQuizQuestions, ...jeeAdvancedMockQuestions], // Reuse for now  
  'cuet': [...neetQuizQuestions, ...neetMockQuestions], // Reuse for now
  'cat': [...jeeAdvancedQuizQuestions, ...jeeAdvancedMockQuestions], // Reuse for now
  'gate': [...jeeAdvancedQuizQuestions, ...jeeAdvancedMockQuestions], // Reuse for now
  'upsc': [...neetQuizQuestions, ...neetMockQuestions], // Reuse for now
};

// Get questions by exam type
export function getQuestionsByExam(examType: ExamType): Question[] {
  return examQuestionMap[examType] || [];
}

// Generate daily quiz questions (5 questions only)
export function generateDailyQuestions(examType: ExamType, date: string): Question[] {
  const allQuestions = getQuestionsByExam(examType);
  const quizQuestions = allQuestions.filter(q => q.id.includes('-quiz-'));
  
  if (quizQuestions.length === 0) return [];
  
  // Use date as seed for reproducible randomization
  const seed = date.split('-').join('');
  const shuffled = [...quizQuestions].sort(() => 0.5 - seededRandom(seed));
  
  return shuffled.slice(0, 5);
}

// Generate weekly mock questions (20 questions, different from quiz)
export function generateWeeklyMockQuestions(examType: ExamType, weekNumber: number): Question[] {
  const allQuestions = getQuestionsByExam(examType);
  const mockQuestions = allQuestions.filter(q => q.id.includes('-mock-'));
  
  if (mockQuestions.length === 0) return [];
  
  // Use week number as seed for reproducible randomization
  const seed = weekNumber.toString();
  const shuffled = [...mockQuestions].sort(() => 0.5 - seededRandom(seed));
  
  return shuffled.slice(0, 20);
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