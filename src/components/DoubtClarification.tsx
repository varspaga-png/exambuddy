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
    // Generate contextual AI response based on the actual question and subject
    const questionLower = question.toLowerCase();
    
    // Physics responses
    if (subject === 'Physics') {
      if (questionLower.includes('motion') || questionLower.includes('velocity') || questionLower.includes('acceleration')) {
        return `Great physics question about motion! Here's a detailed explanation:\n\n**Key Concepts:**\n• Kinematics equations relate displacement, velocity, acceleration, and time\n• v = u + at (velocity-time relation)\n• s = ut + ½at² (displacement-time relation)\n• v² = u² + 2as (velocity-displacement relation)\n\n**Solution Approach:**\n1. Identify given values (initial velocity, acceleration, time)\n2. Determine what needs to be found\n3. Choose the appropriate kinematic equation\n4. Substitute values and solve\n\n**Pro Tip:** Always draw a diagram and establish a coordinate system. Pay attention to the direction of motion and acceleration.`;
      } else if (questionLower.includes('force') || questionLower.includes('newton')) {
        return `Excellent question about forces! Let me explain:\n\n**Newton's Laws:**\n• First Law: Object at rest stays at rest, object in motion stays in motion (unless acted upon by force)\n• Second Law: F = ma (Force equals mass times acceleration)\n• Third Law: For every action, there's an equal and opposite reaction\n\n**Problem-Solving Steps:**\n1. Draw a free body diagram\n2. Identify all forces acting on the object\n3. Apply Newton's second law in component form\n4. Solve the resulting equations\n\n**Remember:** Always consider the direction of forces and use appropriate sign conventions.`;
      } else {
        return `Great physics question! Here's my analysis:\n\n**Understanding the Problem:**\n• Break down the given information\n• Identify the physical principles involved\n• Determine what you need to find\n\n**Solution Strategy:**\n1. Apply relevant physics laws and formulas\n2. Set up equations systematically\n3. Solve step by step\n4. Check units and reasonableness of answer\n\n**Key Insight:** Physics problems often involve multiple concepts working together. Focus on understanding the underlying principles rather than just memorizing formulas.`;
      }
    }
    
    // Chemistry responses
    if (subject === 'Chemistry') {
      if (questionLower.includes('reaction') || questionLower.includes('equation')) {
        return `Excellent chemistry question about reactions! Here's the approach:\n\n**Balancing Chemical Equations:**\n1. Count atoms of each element on both sides\n2. Start with the most complex molecule\n3. Balance one element at a time\n4. Check that all elements are balanced\n\n**Reaction Types:**\n• Synthesis: A + B → AB\n• Decomposition: AB → A + B\n• Single displacement: A + BC → AC + B\n• Double displacement: AB + CD → AD + CB\n\n**Remember:** Mass is conserved in chemical reactions - atoms are rearranged, not created or destroyed.`;
      } else if (questionLower.includes('mole') || questionLower.includes('stoichiometry')) {
        return `Great stoichiometry question! Let me guide you:\n\n**Mole Concept:**\n• 1 mole = 6.022 × 10²³ particles\n• Molar mass = mass of 1 mole of substance\n• n = m/M (moles = mass/molar mass)\n\n**Stoichiometric Calculations:**\n1. Write balanced chemical equation\n2. Convert given quantities to moles\n3. Use mole ratios from balanced equation\n4. Convert back to desired units\n\n**Pro Tip:** Always start with a balanced equation and use dimensional analysis to track your units.`;
      } else {
        return `Excellent chemistry question! Here's my detailed explanation:\n\n**Problem Analysis:**\n• Identify the chemical concepts involved\n• Determine what information is given\n• Clarify what you need to find\n\n**Solution Steps:**\n1. Apply relevant chemical principles\n2. Use appropriate formulas or concepts\n3. Perform calculations systematically\n4. Interpret results in chemical context\n\n**Key Point:** Chemistry often involves understanding molecular behavior and quantitative relationships between reactants and products.`;
      }
    }
    
    // Mathematics responses
    if (subject === 'Mathematics') {
      if (questionLower.includes('integral') || questionLower.includes('calculus')) {
        return `Great calculus question! Here's the systematic approach:\n\n**Integration Techniques:**\n• Power rule: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C\n• Substitution method for complex functions\n• Integration by parts: ∫u dv = uv - ∫v du\n\n**Problem-Solving Strategy:**\n1. Identify the type of integral\n2. Choose appropriate integration technique\n3. Apply the method step by step\n4. Don't forget the constant of integration\n\n**Practice Tip:** Master basic integrals first, then move to more complex techniques.`;
      } else if (questionLower.includes('derivative') || questionLower.includes('differentiation')) {
        return `Excellent differentiation question! Let me explain:\n\n**Differentiation Rules:**\n• Power rule: d/dx(xⁿ) = nxⁿ⁻¹\n• Product rule: d/dx(uv) = u'v + uv'\n• Chain rule: d/dx(f(g(x))) = f'(g(x)) · g'(x)\n\n**Solution Steps:**\n1. Identify the function type\n2. Apply appropriate differentiation rule\n3. Simplify the result\n4. Check your answer by differentiating again if needed\n\n**Remember:** Practice is key to mastering differentiation techniques.`;
      } else {
        return `Great mathematics question! Here's my approach:\n\n**Problem-Solving Framework:**\n1. Understand what's given and what's required\n2. Identify relevant mathematical concepts\n3. Choose the appropriate method or formula\n4. Execute the solution step by step\n5. Verify your answer\n\n**Mathematical Thinking:**\n• Look for patterns and relationships\n• Break complex problems into simpler parts\n• Use logical reasoning throughout\n\n**Study Tip:** Practice similar problems to build your problem-solving intuition.`;
      }
    }
    
    // Biology responses
    if (subject === 'Biology') {
      if (questionLower.includes('cell') || questionLower.includes('membrane')) {
        return `Excellent biology question about cells! Here's the explanation:\n\n**Cell Structure & Function:**\n• Cell membrane: Controls what enters/exits the cell\n• Nucleus: Contains genetic material (DNA)\n• Mitochondria: Powerhouses of the cell\n• Ribosomes: Protein synthesis sites\n\n**Key Processes:**\n• Transport across membrane (diffusion, osmosis, active transport)\n• Cellular respiration for energy production\n• Protein synthesis from DNA to RNA to proteins\n\n**Study Strategy:** Connect structure to function - understand how each organelle's structure enables its specific role.`;
      } else if (questionLower.includes('gene') || questionLower.includes('dna') || questionLower.includes('genetics')) {
        return `Great genetics question! Let me break it down:\n\n**DNA & Genetics Fundamentals:**\n• DNA → RNA → Protein (Central Dogma)\n• Genes code for specific traits\n• Alleles are different versions of genes\n• Inheritance patterns: dominant/recessive, codominance\n\n**Problem-Solving Approach:**\n1. Identify the inheritance pattern\n2. Set up Punnett squares if needed\n3. Calculate probabilities\n4. Interpret results in biological context\n\n**Remember:** Genetics problems often involve probability and careful tracking of alleles through generations.`;
      } else {
        return `Fantastic biology question! Here's my detailed explanation:\n\n**Biological Concept Analysis:**\n• Understand the biological system involved\n• Identify key processes and relationships\n• Consider the physiological significance\n\n**Systematic Approach:**\n1. Break down complex biological processes\n2. Connect molecular events to organism-level effects\n3. Apply biological principles and laws\n4. Consider evolutionary and ecological context\n\n**Study Tip:** Biology is about understanding living systems - focus on how different levels (molecular, cellular, organ, organism) interact.`;
      }
    }
    
    // Default response for other subjects
    return `Thank you for your ${subject} question! Here's a comprehensive explanation:\n\n**Problem Analysis:**\n• Let me break down your specific question\n• I'll identify the key concepts involved\n• Then provide a step-by-step solution approach\n\n**Solution Strategy:**\n1. Understand the fundamental principles\n2. Apply relevant formulas or methods\n3. Work through the problem systematically\n4. Verify the solution makes sense\n\n**Learning Tip:** Focus on understanding the underlying concepts rather than memorizing procedures. This will help you tackle similar problems confidently.`;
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