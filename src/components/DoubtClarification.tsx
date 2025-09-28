import { useState } from 'react';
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
      toast({ title: "Missing fields", description: "Please select a subject and type your question.", variant: "destructive" });
      return;
    }
    if (!canAskDoubt()) {
      toast({ title: "Limit reached", description: "You have used all your doubts for today.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.example.com/ask-doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question.trim(), subject, examType: stats.selectedExam })
      });

      if (!response.ok) throw new Error('Failed to get a response from the AI tutor.');

      const data = await response.json();

      const newDoubt: DoubtQuery = {
        id: Date.now().toString(),
        question: question.trim(),
        subject,
        timestamp: Date.now(),
        status: 'answered',
        examType: stats.selectedExam!,
        response: data.answer
      };

      addDoubt(newDoubt);
      setQuestion('');
      setSubject('');
      toast({ title: "Doubt clarified!", description: "Your AI tutor has provided an explanation." });
    } catch (error) {
      toast({ title: "An error occurred", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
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

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
          AI Doubt Clarification
        </h2>
        <Badge variant={remainingDoubts > 0 ? "default" : "destructive"}>
            {stats.currentPlan === 'pro' ? 'Unlimited' : `${remainingDoubts} left today`}
        </Badge>
      </div>

      <Card className="shadow-card">
          <CardHeader>
              <CardTitle className="flex items-center"><MessageCircle className="mr-2 text-primary"/>Ask a New Doubt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
              <Select value={subject} onValueChange={setSubject} disabled={!stats.selectedExam}>
                  <SelectTrigger><SelectValue placeholder={stats.selectedExam ? "Select a subject" : "First, select an exam"} /></SelectTrigger>
                  <SelectContent>
                      {getSubjects().map(subj => <SelectItem key={subj} value={subj}>{subj}</SelectItem>)}
                  </SelectContent>
              </Select>
              <Textarea
                  placeholder="Describe your doubt in detail..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  rows={6}
                  disabled={!subject}
              />
              <Button onClick={handleSubmitDoubt} disabled={isSubmitting || !canAskDoubt() || !question.trim() || !subject} className="w-full" size="lg">
                  {isSubmitting ? <><Clock className="mr-2 animate-spin"/>Getting Answer...</> : <><Send className="mr-2"/>Ask AI Tutor</>}
              </Button>
          </CardContent>
      </Card>

      {stats.doubts && stats.doubts.length > 0 && (
        <Card className="mt-8 shadow-card">
            <CardHeader>
                <CardTitle className="flex items-center"><CheckCircle className="mr-2 text-primary"/>Recently Answered Doubts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[500px] overflow-y-auto">
                {stats.doubts.map(doubt => (
                    <div key={doubt.id} className="p-4 border rounded-lg bg-background">
                        <div className="flex justify-between items-start mb-2">
                            <Badge variant="secondary">{doubt.subject}</Badge>
                            <span className="text-xs text-muted-foreground">{new Date(doubt.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="font-semibold mb-2">{doubt.question}</p>
                        <div className="p-3 rounded-md bg-accent/50 whitespace-pre-wrap text-sm">{doubt.response}</div>
                    </div>
                ))}
            </CardContent>
        </Card>
      )}
      
      <div className="text-center mt-12 pt-6 border-t">
         <p className="text-sm text-muted-foreground">Crafted by Varshith</p>
      </div>
    </div>
  );
}
