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
  },
  {
    id: 'jee-adv-mock-6',
    question: "A uniform electric field E exists in a region. A charged particle enters with velocity v perpendicular to E. What is the trajectory?",
    options: ["Straight line", "Parabola", "Circle", "Ellipse"],
    correct: 1,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "Particle experiences constant acceleration perpendicular to initial velocity, resulting in parabolic motion like projectile motion.",
    hint: "Compare with projectile motion under gravity.",
    examType: "jee-advanced",
    chapter: "Electrostatics",
    marks: 4
  },
  {
    id: 'jee-adv-mock-7',
    question: "What is the product when benzaldehyde reacts with nitromethane in presence of base (Henry reaction)?",
    options: ["β-nitrostyrene", "Phenylnitromethane", "Benzyl nitrite", "Nitrobenzene"],
    correct: 0,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Henry reaction between benzaldehyde and nitromethane gives β-nitrostyrene via aldol-type condensation.",
    hint: "Consider aldol condensation mechanism with nitroalkanes.",
    examType: "jee-advanced",
    chapter: "Organic Reactions",
    marks: 4
  },
  {
    id: 'jee-adv-mock-8',
    question: "Find the sum of the series: 1² + 2² + 3² + ... + n²",
    options: ["n(n+1)/2", "n(n+1)(2n+1)/6", "n²(n+1)²/4", "n(2n+1)/3"],
    correct: 1,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "The sum of squares formula is n(n+1)(2n+1)/6, derivable by mathematical induction.",
    hint: "Use the standard formula for sum of squares of first n natural numbers.",
    examType: "jee-advanced",
    chapter: "Sequences and Series",
    marks: 4
  },
  {
    id: 'jee-adv-mock-9',
    question: "In photoelectric effect, if frequency is doubled while keeping intensity constant, how does maximum kinetic energy change?",
    options: ["Remains same", "Doubles", "Increases by hf", "Quadruples"],
    correct: 2,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "KEmax = hf - φ. If frequency doubles, KEmax increases by hf (one quantum of original frequency).",
    hint: "Use Einstein's photoelectric equation and analyze the change in frequency.",
    examType: "jee-advanced",
    chapter: "Photoelectric Effect",
    marks: 4
  },
  {
    id: 'jee-adv-mock-10',
    question: "What is the IUPAC name of the compound with structure (CH₃)₃C-CH₂-CHBr-CH₃?",
    options: ["2-bromo-4,4-dimethylpentane", "4-bromo-2,2-dimethylpentane", "2-bromo-4-methylpentane", "4-bromo-2-methylpentane"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Longest chain has 5 carbons. Br at position 4, two methyl groups at position 2. Name: 4-bromo-2,2-dimethylpentane.",
    hint: "Find longest carbon chain and number to give substituents lowest numbers.",
    examType: "jee-advanced",
    chapter: "Nomenclature",
    marks: 4
  },
  {
    id: 'jee-adv-mock-11',
    question: "If cos⁻¹x + cos⁻¹y = π/3, find the value of x² + y² + xy",
    options: ["1", "3/4", "1/2", "2/3"],
    correct: 1,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "Taking cosine of both sides and using cos(A+B) formula leads to x² + y² + xy = 3/4.",
    hint: "Apply cosine to both sides and use the addition formula for cosine.",
    examType: "jee-advanced",
    chapter: "Inverse Trigonometry",
    marks: 4
  },
  {
    id: 'jee-adv-mock-12',
    question: "A LC circuit has L = 10 mH and C = 100 μF. What is the resonant frequency?",
    options: ["159 Hz", "318 Hz", "50 Hz", "100 Hz"],
    correct: 0,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "f = 1/(2π√LC) = 1/(2π√(10×10⁻³×100×10⁻⁶)) = 159 Hz",
    hint: "Use the resonant frequency formula for LC circuits.",
    examType: "jee-advanced",
    chapter: "AC Circuits",
    marks: 4
  },
  {
    id: 'jee-adv-mock-13',
    question: "Which reagent converts primary alcohol to aldehyde without over-oxidation?",
    options: ["KMnO₄", "K₂Cr₂O₇", "PCC", "CrO₃"],
    correct: 2,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "PCC (Pyridinium chlorochromate) is a mild oxidizing agent that stops at aldehyde stage.",
    hint: "Consider selective oxidizing agents that don't over-oxidize.",
    examType: "jee-advanced",
    chapter: "Alcohols",
    marks: 4
  },
  {
    id: 'jee-adv-mock-14',
    question: "If f(x) = x³ - 3x + 1, find the number of real roots in interval [0, 2]",
    options: ["0", "1", "2", "3"],
    correct: 2,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "f(0) = 1, f(1) = -1, f(2) = 3. By intermediate value theorem, roots exist in (0,1) and (1,2).",
    hint: "Apply intermediate value theorem and check sign changes.",
    examType: "jee-advanced",
    chapter: "Functions",
    marks: 4
  },
  {
    id: 'jee-adv-mock-15',
    question: "In Compton scattering, if photon scatters at 90°, what fraction of initial energy does it retain?",
    options: ["1/(1 + 2α)", "1/(1 + α)", "α/(1 + α)", "2α/(1 + α)"],
    correct: 0,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "E' = E/(1 + (E/mec²)(1-cos θ)). At θ=90°, E'/E = 1/(1 + 2α) where α = E/mec².",
    hint: "Use Compton scattering formula with θ = 90°.",
    examType: "jee-advanced",
    chapter: "Modern Physics",
    marks: 4
  },
  {
    id: 'jee-adv-mock-16',
    question: "What is the major product of Diels-Alder reaction between butadiene and maleic anhydride?",
    options: ["Cyclohexene derivative", "Benzene derivative", "Cyclohexane derivative", "Linear product"],
    correct: 0,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Diels-Alder reaction gives six-membered ring with cyclohexene-type structure containing anhydride group.",
    hint: "Consider [4+2] cycloaddition mechanism in Diels-Alder reactions.",
    examType: "jee-advanced",
    chapter: "Pericyclic Reactions",
    marks: 4
  },
  {
    id: 'jee-adv-mock-17',
    question: "If vectors a⃗ and b⃗ are perpendicular and |a⃗| = 3, |b⃗| = 4, find |a⃗ + b⃗|",
    options: ["5", "7", "1", "12"],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "|a⃗ + b⃗|² = |a⃗|² + |b⃗|² + 2a⃗·b⃗ = 9 + 16 + 0 = 25. Therefore |a⃗ + b⃗| = 5.",
    hint: "Use the property that perpendicular vectors have zero dot product.",
    examType: "jee-advanced",
    chapter: "Vectors",
    marks: 4
  },
  {
    id: 'jee-adv-mock-18',
    question: "A wire carries current I. If its resistance doubles and voltage remains same, power becomes:",
    options: ["Same", "Double", "Half", "Quarter"],
    correct: 2,
    subject: "Physics",
    difficulty: "extreme",
    explanation: "P = V²/R. If R doubles while V remains constant, power becomes half.",
    hint: "Use P = V²/R relationship when voltage is constant.",
    examType: "jee-advanced",
    chapter: "Electric Circuits",
    marks: 4
  },
  {
    id: 'jee-adv-mock-19',
    question: "Which compound shows optical isomerism?",
    options: ["CHCl₃", "CH₃CHBrCl", "CH₂BrCH₂Br", "CBr₄"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "CH₃CHBrCl has a chiral carbon (attached to 4 different groups: H, CH₃, Br, Cl), showing optical isomerism.",
    hint: "Look for carbon atoms attached to four different groups (chiral centers).",
    examType: "jee-advanced",
    chapter: "Stereochemistry",
    marks: 4
  },
  {
    id: 'jee-adv-mock-20',
    question: "Find the area bounded by y = x² and y = √x",
    options: ["1/3", "2/3", "1/6", "1/2"],
    correct: 0,
    subject: "Mathematics",
    difficulty: "extreme",
    explanation: "Intersection points at (0,0) and (1,1). Area = ∫₀¹(√x - x²)dx = [2x³/²/3 - x³/3]₀¹ = 2/3 - 1/3 = 1/3.",
    hint: "Find intersection points and integrate the difference of functions.",
    examType: "jee-advanced",
    chapter: "Integration",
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
  },
  {
    id: 'neet-mock-6',
    question: "Which tissue is responsible for secondary growth in dicot stems?",
    options: ["Cork cambium only", "Vascular cambium only", "Both cork and vascular cambium", "Apical meristem"],
    correct: 2,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Secondary growth involves both vascular cambium (producing secondary xylem and phloem) and cork cambium (producing cork).",
    hint: "Consider all meristematic tissues involved in increasing girth.",
    examType: "neet",
    chapter: "Plant Anatomy",
    marks: 4
  },
  {
    id: 'neet-mock-7',
    question: "What is the end product of purine catabolism in humans?",
    options: ["Urea", "Uric acid", "Ammonia", "Allantoin"],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Humans lack uricase enzyme, so purine catabolism ends at uric acid, which can cause gout if accumulated.",
    hint: "Consider what causes gout in humans and the missing enzyme.",
    examType: "neet",
    chapter: "Metabolism",
    marks: 4
  },
  {
    id: 'neet-mock-8',
    question: "Which functional group is present in glucose?",
    options: ["Ketone only", "Aldehyde only", "Both aldehyde and alcohol", "Ether only"],
    correct: 2,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Glucose has an aldehyde group at C-1 and hydroxyl groups at C-2, C-3, C-4, C-5, and C-6.",
    hint: "Consider the structure of glucose and identify all functional groups.",
    examType: "neet",
    chapter: "Carbohydrates",
    marks: 4
  },
  {
    id: 'neet-mock-9',
    question: "During meiosis I, crossing over occurs in which phase?",
    options: ["Prophase I", "Metaphase I", "Anaphase I", "Telophase I"],
    correct: 0,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Crossing over occurs during prophase I of meiosis, specifically during pachytene stage when homologous chromosomes are paired.",
    hint: "Think about when homologous chromosomes are closest together during meiosis.",
    examType: "neet",
    chapter: "Cell Division",
    marks: 4
  },
  {
    id: 'neet-mock-10',
    question: "What is the hybridization of carbon in diamond?",
    options: ["sp", "sp²", "sp³", "sp³d"],
    correct: 2,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "In diamond, each carbon is bonded to four other carbons in tetrahedral arrangement, indicating sp³ hybridization.",
    hint: "Consider the bonding pattern and geometry of carbon in diamond structure.",
    examType: "neet",
    chapter: "Chemical Bonding",
    marks: 4
  },
  {
    id: 'neet-mock-11',
    question: "Which hormone is responsible for milk ejection reflex?",
    options: ["Prolactin", "Oxytocin", "Growth hormone", "Insulin"],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Oxytocin causes contraction of mammary gland muscles, leading to milk ejection. Prolactin stimulates milk production.",
    hint: "Distinguish between milk production and milk ejection hormones.",
    examType: "neet",
    chapter: "Endocrinology",
    marks: 4
  },
  {
    id: 'neet-mock-12',
    question: "What happens to entropy during a spontaneous process?",
    options: ["Always decreases", "Always increases", "May increase or decrease", "Remains constant"],
    correct: 2,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "For spontaneous processes, total entropy of universe increases, but system entropy may increase or decrease.",
    hint: "Consider the second law of thermodynamics and distinguish between system and universe.",
    examType: "neet",
    chapter: "Thermodynamics",
    marks: 4
  },
  {
    id: 'neet-mock-13',
    question: "In which part of nephron does maximum water reabsorption occur?",
    options: ["Glomerulus", "Proximal convoluted tubule", "Loop of Henle", "Distal convoluted tubule"],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Proximal convoluted tubule reabsorbs about 65% of filtered water along with most solutes.",
    hint: "Consider where bulk reabsorption occurs in the nephron.",
    examType: "neet",
    chapter: "Excretion",
    marks: 4
  },
  {
    id: 'neet-mock-14',
    question: "Which type of reaction is represented by: RCH₂OH → RCHO?",
    options: ["Reduction", "Oxidation", "Substitution", "Addition"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Primary alcohol converting to aldehyde involves loss of hydrogen, which is an oxidation reaction.",
    hint: "Consider the change in oxidation state of carbon during the reaction.",
    examType: "neet",
    chapter: "Redox Reactions",
    marks: 4
  },
  {
    id: 'neet-mock-15',
    question: "Which phase of cell cycle is longest in most cells?",
    options: ["G1 phase", "S phase", "G2 phase", "M phase"],
    correct: 0,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "G1 phase is typically the longest, where cells grow and accumulate materials and energy needed for replication.",
    hint: "Consider which phase involves most cell growth and metabolic activity.",
    examType: "neet",
    chapter: "Cell Cycle",
    marks: 4
  },
  {
    id: 'neet-mock-16',
    question: "What is the pH of 0.001 M HCl solution?",
    options: ["1", "2", "3", "4"],
    correct: 2,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "HCl is strong acid, so [H⁺] = 0.001 M = 10⁻³ M. pH = -log[H⁺] = -log(10⁻³) = 3",
    hint: "Use pH = -log[H⁺] for strong acids where complete ionization occurs.",
    examType: "neet",
    chapter: "Acids and Bases",
    marks: 4
  },
  {
    id: 'neet-mock-17',
    question: "Which enzyme is deficient in phenylketonuria?",
    options: ["Phenylalanine hydroxylase", "Tyrosinase", "Tryptophan hydroxylase", "Histidase"],
    correct: 0,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Phenylketonuria results from deficiency of phenylalanine hydroxylase, causing accumulation of phenylalanine.",
    hint: "Consider which enzyme converts phenylalanine to tyrosine.",
    examType: "neet",
    chapter: "Metabolism Disorders",
    marks: 4
  },
  {
    id: 'neet-mock-18',
    question: "What is the IUPAC name of CH₃CH₂COOH?",
    options: ["Ethanoic acid", "Propanoic acid", "Propionic acid", "Acetic acid"],
    correct: 1,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "CH₃CH₂COOH has 3 carbons with carboxyl group, so IUPAC name is propanoic acid.",
    hint: "Count carbon atoms including the carboxyl carbon for IUPAC nomenclature.",
    examType: "neet",
    chapter: "Carboxylic Acids",
    marks: 4
  },
  {
    id: 'neet-mock-19',
    question: "Which blood vessel carries oxygenated blood from lungs to heart?",
    options: ["Pulmonary artery", "Pulmonary vein", "Vena cava", "Aorta"],
    correct: 1,
    subject: "Biology",
    difficulty: "extreme",
    explanation: "Pulmonary veins carry oxygenated blood from lungs to left atrium of heart.",
    hint: "Remember that pulmonary circulation is an exception to usual artery-vein rule.",
    examType: "neet",
    chapter: "Circulatory System",
    marks: 4
  },
  {
    id: 'neet-mock-20',
    question: "What is the molecular formula of benzene?",
    options: ["C₆H₆", "C₆H₁₂", "C₆H₁₄", "C₆H₁₀"],
    correct: 0,
    subject: "Chemistry",
    difficulty: "extreme",
    explanation: "Benzene has 6 carbon atoms in a ring with alternating double bonds, giving molecular formula C₆H₆.",
    hint: "Consider the structure of benzene ring and count atoms.",
    examType: "neet",
    chapter: "Aromatic Compounds",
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
  
  // Use exam type + date as seed for reproducible but exam-specific randomization
  const seed = examType + date.split('-').join('');
  const shuffled = [...quizQuestions].sort(() => 0.5 - seededRandom(seed));
  
  return shuffled.slice(0, 5);
}

// Generate weekly mock questions (20 questions, different from quiz)
export function generateWeeklyMockQuestions(examType: ExamType, weekNumber: number): Question[] {
  const allQuestions = getQuestionsByExam(examType);
  const mockQuestions = allQuestions.filter(q => q.id.includes('-mock-'));
  
  if (mockQuestions.length === 0) return [];
  
  // Use exam type + week number as seed for reproducible but exam-specific randomization
  const seed = examType + weekNumber.toString();
  const shuffled = [...mockQuestions].sort(() => 0.5 - seededRandom(seed));
  
  return shuffled.slice(0, 20);
}

// Enhanced seeded random function for better distribution
function seededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  // Use a multiplier and modulo for better distribution
  return Math.abs(hash * 9301 + 49297) % 233280 / 233280;
}