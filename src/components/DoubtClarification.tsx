import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { useUserStats } from '@/hooks/useUserStats';
import { DoubtQuery } from '@/types';
import { MessageCircle, AlertTriangle, Clock, CheckCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function DoubtClarification() {
  const { stats, canAskDoubt, addDoubt, getCurrentLimits } = useUserStats();
  const { toast } = useToast();
  const [question, setQuestion] = useState('');
  const [subject, setSubject] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const limits = getCurrentLimits();
  const remainingDoubts = limits.dailyDoubts - stats.dailyDoubtCount;

  const handleSubmitDoubt = async () => {
    if (!question.trim() || !subject) {
      toast({
        title: "Please fill all fields",
        description: "Question and subject are required",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate AI response generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const doubt: DoubtQuery = {
        id: Date.now().toString(),
        question: question.trim(),
        subject,
        timestamp: Date.now(),
        status: 'answered',
        examType: stats.selectedExam!,
        response: generateAIResponse(question, subject)
      };

      addDoubt(doubt);
      setQuestion('');
      setSubject('');

      toast({
        title: "Doubt clarified!",
        description: "Your AI tutor has provided a detailed explanation",
      });

      // Check if this was the last allowed doubt for today
      if (stats.dailyDoubtCount + 1 >= limits.dailyDoubts) {
        setTimeout(() => {
          toast({
            title: "Daily limit reached",
            description: "You've used all your doubt clarifications for today. Come back tomorrow for more!",
            variant: "destructive"
          });
        }, 2000);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process your doubt. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateAIResponse = (question: string, subject: string): string => {
    // Generate accurate, to-the-point responses based on the specific question asked
    const questionLower = question.toLowerCase();
    
    // For Physics questions
    if (subject === 'Physics') {
      if (questionLower.includes('newton') && questionLower.includes('law')) {
        return `**Newton's Laws of Motion:**

**First Law (Law of Inertia):** An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by an unbalanced force.

**Second Law:** F = ma. The acceleration of an object is directly proportional to the net force and inversely proportional to its mass.

**Third Law:** For every action, there is an equal and opposite reaction.

**Application:** Draw free body diagrams, identify all forces, apply ΣF = ma in component form, and solve systematically.`;
      } else if (questionLower.includes('kinematic') || questionLower.includes('motion')) {
        return `**Kinematic Equations for Constant Acceleration:**

• v = u + at
• s = ut + ½at²
• v² = u² + 2as
• s = (u + v)t/2

**Where:** u = initial velocity, v = final velocity, a = acceleration, t = time, s = displacement

**Problem-solving steps:**
1. List given values
2. Identify what to find
3. Choose appropriate equation
4. Substitute and solve
5. Check units and direction`;
      } else if (questionLower.includes('electric') || questionLower.includes('current')) {
        return `**Electrical Concepts:**

**Ohm's Law:** V = IR (Voltage = Current × Resistance)
**Power:** P = VI = I²R = V²/R

**Circuit Analysis:**
• Series: Same current, voltages add
• Parallel: Same voltage, currents add
• Total resistance: Series (R_total = R₁ + R₂), Parallel (1/R_total = 1/R₁ + 1/R₂)

**Key principle:** Apply Kirchhoff's laws for complex circuits.`;
      } else {
        return `**Physics Problem Approach:**

1. **Identify:** What physics principles apply?
2. **Analyze:** Draw diagrams, list knowns/unknowns
3. **Apply:** Use relevant formulas and laws
4. **Solve:** Work step-by-step with proper units
5. **Check:** Does the answer make physical sense?

**Remember:** Physics is about understanding cause and effect relationships in the natural world.`;
      }
    }
    
    // For Chemistry questions
    else if (subject === 'Chemistry') {
      if (questionLower.includes('mole') || questionLower.includes('stoichiometry')) {
        return `**Mole Calculations:**

**Key Formulas:**
• n = m/M (moles = mass/molar mass)
• n = PV/RT (ideal gas law)
• Molarity = moles/volume(L)

**Stoichiometry Steps:**
1. Write balanced equation
2. Convert given to moles
3. Use mole ratios from equation
4. Convert to desired units

**Avogadro's Number:** 6.022 × 10²³ particles/mol`;
      } else if (questionLower.includes('pH') || questionLower.includes('acid')) {
        return `**Acid-Base Chemistry:**

**pH Scale:** pH = -log[H⁺]
• pH < 7: Acidic
• pH = 7: Neutral  
• pH > 7: Basic

**Key Relationships:**
• pH + pOH = 14
• Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴

**Buffer Systems:** Resist pH changes using weak acid/conjugate base pairs.`;
      } else if (questionLower.includes('equilibrium') || questionLower.includes('reaction rate')) {
        return `**Chemical Equilibrium:**

**Le Chatelier's Principle:** System shifts to counteract stress
• ↑ Concentration of reactant → shifts right
• ↑ Temperature (endothermic) → shifts right
• ↑ Pressure → shifts to fewer gas molecules

**Rate Laws:** Rate = k[A]ᵐ[B]ⁿ
Order determined experimentally, not from balanced equation.`;
      } else {
        return `**Chemistry Problem Strategy:**

1. **Identify:** What type of chemical process?
2. **Balance:** Write correct chemical equations
3. **Calculate:** Use appropriate formulas
4. **Units:** Keep track of units throughout
5. **Context:** Interpret results chemically

**Remember:** Chemistry involves both qualitative understanding and quantitative calculations.`;
      }
    }
    
    // For Mathematics questions
    else if (subject === 'Mathematics') {
      if (questionLower.includes('derivative') || questionLower.includes('differentiation')) {
        return `**Differentiation Rules:**

**Basic Rules:**
• d/dx(xⁿ) = nxⁿ⁻¹ (Power rule)
• d/dx(eˣ) = eˣ
• d/dx(ln x) = 1/x
• d/dx(sin x) = cos x
• d/dx(cos x) = -sin x

**Advanced Rules:**
• Product rule: (uv)' = u'v + uv'
• Quotient rule: (u/v)' = (u'v - uv')/v²
• Chain rule: f(g(x))' = f'(g(x)) · g'(x)`;
      } else if (questionLower.includes('integral') || questionLower.includes('integration')) {
        return `**Integration Techniques:**

**Basic Integrals:**
• ∫xⁿ dx = xⁿ⁺¹/(n+1) + C
• ∫eˣ dx = eˣ + C
• ∫1/x dx = ln|x| + C
• ∫sin x dx = -cos x + C
• ∫cos x dx = sin x + C

**Methods:**
• Substitution: u = g(x), du = g'(x)dx
• Integration by parts: ∫u dv = uv - ∫v du
• Partial fractions for rational functions`;
      } else if (questionLower.includes('limit') || questionLower.includes('continuity')) {
        return `**Limits and Continuity:**

**Limit Laws:**
• lim(f ± g) = lim f ± lim g
• lim(fg) = (lim f)(lim g)
• lim(f/g) = (lim f)/(lim g), if lim g ≠ 0

**Indeterminate Forms:** Use L'Hôpital's rule for 0/0 or ∞/∞
**Continuity:** f is continuous at a if lim[x→a] f(x) = f(a)`;
      } else {
        return `**Mathematical Problem Solving:**

1. **Understand:** What is being asked?
2. **Plan:** What concepts/formulas apply?
3. **Execute:** Work systematically
4. **Check:** Does the answer make sense?

**Key Skills:** Pattern recognition, logical reasoning, and systematic approach to complex problems.`;
      }
    }
    
    // For Biology questions
    else if (subject === 'Biology') {
      if (questionLower.includes('cell') || questionLower.includes('organelle')) {
        return `**Cell Structure and Function:**

**Nucleus:** Controls cell activities, contains DNA
**Mitochondria:** ATP production (cellular respiration)
**Ribosomes:** Protein synthesis
**ER:** Rough (protein processing), Smooth (lipid synthesis)
**Golgi:** Modifies and packages proteins
**Cell membrane:** Selective permeability

**Transport:** Diffusion, osmosis, active transport, endocytosis, exocytosis`;
      } else if (questionLower.includes('dna') || questionLower.includes('gene') || questionLower.includes('protein')) {
        return `**Central Dogma: DNA → RNA → Protein**

**DNA Replication:** Semiconservative, DNA polymerase
**Transcription:** DNA → mRNA (RNA polymerase)
**Translation:** mRNA → Protein (ribosomes, tRNA)

**Genetic Code:**
• Triplet codons (3 bases = 1 amino acid)
• Start codon: AUG, Stop codons: UAA, UAG, UGA
• Degenerate: Multiple codons for same amino acid`;
      } else if (questionLower.includes('evolution') || questionLower.includes('natural selection')) {
        return `**Evolution by Natural Selection:**

**Darwin's Principles:**
1. Variation exists in populations
2. Some variations are heritable
3. More offspring than can survive
4. Differential reproductive success

**Evidence:** Fossil record, comparative anatomy, molecular biology, biogeography

**Mechanisms:** Mutation, gene flow, genetic drift, natural selection`;
      } else {
        return `**Biology Study Approach:**

1. **Structure ↔ Function:** How does form relate to function?
2. **Levels:** Molecule → Cell → Tissue → Organ → System → Organism
3. **Processes:** Understand the steps and their regulation
4. **Evolution:** How did this trait/process evolve?

**Key Themes:** Energy flow, information storage/transfer, homeostasis, evolution`;
      }
    }
    
    // Default response for any subject
    else {
      return `**Subject: ${subject}**

**Your Question Analysis:**
I understand you're asking about a ${subject} concept. Let me provide a focused explanation:

**Key Points:**
• Identify the core concepts in your question
• Break down complex problems into manageable steps
• Apply fundamental principles systematically
• Practice with similar problems to build understanding

**Study Strategy:**
1. Master fundamental concepts first
2. Practice regularly with varied problems
3. Connect new learning to existing knowledge
4. Seek clarification when concepts are unclear

**Remember:** Understanding the 'why' behind concepts is more valuable than memorizing procedures.`;
    }
  };

  const getSubjects = () => {
    if (!stats.selectedExam) return [];
    
    const examSubjects: Record<string, string[]> = {
      'jee-mains': ['Physics', 'Chemistry', 'Mathematics'],
      'jee-advanced': ['Physics', 'Chemistry', 'Mathematics'],
      'neet': ['Physics', 'Chemistry', 'Biology'],
      'cuet': ['English', 'General Knowledge', 'Domain Subject'],
      'sat': ['Mathematics', 'Evidence-Based Reading', 'Writing'],
      'cat': ['Verbal Ability', 'Data Interpretation', 'Quantitative Aptitude'],
      'gate': ['Engineering Mathematics', 'General Aptitude', 'Core Subject'],
      'upsc': ['General Studies', 'CSAT', 'Optional Subject']
    };

    return examSubjects[stats.selectedExam] || [];
  };

  if (!canAskDoubt()) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Doubt Clarification
        </h2>
        
        <Alert className="mb-6 border-warning/20 bg-warning/5">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning-foreground">
            <strong>Daily limit reached!</strong> You've used all {limits.dailyDoubts} doubt clarifications today. Come back tomorrow for more questions!
          </AlertDescription>
        </Alert>

        {/* Still show recent doubts even when limit is reached */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Your Recent Doubts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {!stats.doubts || stats.doubts.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No doubts yet.
                </p>
              ) : (
                stats.doubts
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((doubt) => (
                    <div key={doubt.id} className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary">{doubt.subject}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(doubt.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <p className="text-sm font-medium">{doubt.question}</p>
                      
                      {doubt.response && (
                        <div className="mt-3 p-3 bg-accent/10 rounded-md">
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                            {doubt.response}
                          </p>
                        </div>
                      )}
                    </div>
                  ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
          Doubt Clarification
        </h2>
        
        <div className="flex items-center space-x-4">
          <Badge variant={remainingDoubts > 0 ? "default" : "destructive"}>
            {stats.currentPlan === 'pro' ? 'Unlimited' : `${remainingDoubts} left today`}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ask New Doubt */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageCircle className="h-5 w-5 mr-2 text-primary" />
              Ask Your Doubt
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Subject</label>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {getSubjects().map((subj) => (
                    <SelectItem key={subj} value={subj}>
                      {subj}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Your Question</label>
              <Textarea
                placeholder="Describe your doubt in detail. The more specific you are, the better explanation you'll get!"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={5}
                className="resize-none"
              />
            </div>
            
            <Button 
              onClick={handleSubmitDoubt}
              disabled={isSubmitting || !canAskDoubt()}
              className="w-full"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  AI Tutor is thinking...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Get AI Explanation
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Recent Doubts */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Recent Doubts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {!stats.doubts || stats.doubts.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No doubts yet. Ask your first question!
                </p>
              ) : (
                stats.doubts
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((doubt) => (
                    <div key={doubt.id} className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary">{doubt.subject}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(doubt.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <p className="text-sm font-medium">{doubt.question}</p>
                      
                      {doubt.response && (
                        <div className="mt-3 p-3 bg-accent/10 rounded-md">
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                            {doubt.response}
                          </p>
                        </div>
                      )}
                    </div>
                  ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* By Varshith Footer */}
      <div className="text-center mt-8 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">By Varshith</p>
      </div>
    </div>
  );
}