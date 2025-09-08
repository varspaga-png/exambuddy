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
    if (!canAskDoubt()) {
      toast({
        title: "Daily limit reached",
        description: "Upgrade to Pro for unlimited doubt clarification",
        variant: "destructive"
      });
      return;
    }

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
    // Simulate intelligent AI response based on subject and question
    const responses = {
      Physics: `This is a great ${subject} question! Let me break it down step by step:\n\n1. First, identify the key concepts involved\n2. Apply the relevant formulas and principles\n3. Consider the physical significance\n\nFor this specific problem, remember that ${subject.toLowerCase()} often involves understanding the fundamental forces and energy relationships. The solution approach typically involves setting up the right equations and solving systematically.\n\nWould you like me to explain any specific part in more detail?`,
      
      Chemistry: `Excellent ${subject} question! Here's my detailed explanation:\n\n1. Identify the type of reaction or concept\n2. Balance any chemical equations if needed\n3. Apply stoichiometry principles\n\nIn ${subject.toLowerCase()}, it's crucial to understand the molecular behavior and reaction mechanisms. This problem likely involves understanding electron movement, bond formation/breaking, or thermodynamic principles.\n\nLet me know if you need clarification on any chemical concepts!`,
      
      Mathematics: `Great ${subject} question! Let me solve this systematically:\n\n1. Analyze what's given and what we need to find\n2. Choose the appropriate mathematical method\n3. Apply the solution step by step\n\nIn ${subject.toLowerCase()}, the key is often pattern recognition and applying the right theorems or formulas. This problem appears to involve fundamental mathematical concepts that are essential for your exam preparation.\n\nFeel free to ask about any specific step!`,
      
      Biology: `Fantastic ${subject} question! Here's a comprehensive explanation:\n\n1. Understand the biological process involved\n2. Connect it to the broader biological systems\n3. Consider the physiological significance\n\nIn ${subject.toLowerCase()}, it's important to understand how different biological systems work together. This question touches on key concepts that are frequently tested in exams.\n\nWould you like more details about the biological mechanisms involved?`
    };

    return responses[subject as keyof typeof responses] || `Thank you for your ${subject} question! Here's a detailed explanation that will help you understand the concept better. The key is to break down complex problems into smaller, manageable parts and apply fundamental principles systematically.`;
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

  if (!canAskDoubt() && stats.currentPlan === 'free') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Doubt Clarification
        </h2>
        
        <Alert className="mb-6 border-warning/20 bg-warning/5">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning-foreground">
            <strong>Daily limit reached!</strong> You've used all {limits.dailyDoubts} doubt clarifications today. Upgrade to Pro for unlimited access!
          </AlertDescription>
        </Alert>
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