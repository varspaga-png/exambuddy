import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { QuestionCard } from './QuestionCard';
import { useUserStats } from '@/hooks/useUserStats';
import { generateWeeklyMockQuestions } from '@/data/examQuestions';
import { PerformanceData } from '@/types';
import { AlertTriangle, Clock, Play, Square } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function MockTest() {
  const { stats, canTakeMock, updateMockCount, addPerformance } = useUserStats();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [testStarted, setTestStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const timerRef = useRef<NodeJS.Timeout>();
  
  // Get exam-specific mock questions for this week (ensure 20 questions)
  const currentWeek = Math.ceil((Date.now() - new Date(new Date().getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000));
  const mockQuestions = stats.selectedExam ? generateWeeklyMockQuestions(stats.selectedExam, currentWeek).slice(0, 20) : [];

  useEffect(() => {
    if (testStarted && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      submitTest();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [testStarted, timeLeft]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const startTest = () => {
    if (!canTakeMock()) return;
    
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setTestStarted(true);
    setTimeLeft(3600);
  };

  const handleAnswerSelect = (answer: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answer;
    setAnswers(newAnswers);
    
    // Auto-advance after selecting answer
    setTimeout(() => {
      if (currentQuestionIndex < mockQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }
    }, 500);
  };

  const submitTest = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    let correct = 0;
    let subjectPerformance: Record<string, { correct: number; total: number }> = {};

    answers.forEach((answer, index) => {
      if (index < mockQuestions.length) {
        const question = mockQuestions[index];
        const isCorrect = answer === question.correct;
        if (isCorrect) correct++;

        if (!subjectPerformance[question.subject]) {
          subjectPerformance[question.subject] = { correct: 0, total: 0 };
        }
        subjectPerformance[question.subject].total++;
        if (isCorrect) subjectPerformance[question.subject].correct++;
      }
    });

    const accuracy = Math.round((correct / mockQuestions.length) * 100);
    const timeUsed = 3600 - timeLeft;
    const timeUsedMinutes = Math.floor(timeUsed / 60);

    const performanceData: PerformanceData = {
      type: 'mock',
      score: correct,
      total: mockQuestions.length,
      accuracy,
      timeUsed,
      timestamp: Date.now(),
      subjectPerformance,
      examType: stats.selectedExam!
    };

    addPerformance(performanceData);
    updateMockCount();
    setTestStarted(false);

    toast({
      title: "Mock Test Complete!",
      description: `Score: ${correct}/${mockQuestions.length} (${accuracy}%) • Time: ${timeUsedMinutes} minutes`,
    });
  };

  if (!canTakeMock()) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Mock Test
        </h2>
        
        <Alert className="mb-6 border-warning/20 bg-warning/5">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning-foreground">
            <strong>Limit Reached!</strong> You've reached your daily mock test limit. Upgrade to Pro for unlimited access!
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!testStarted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Mock Test
        </h2>
        
        <Card className="shadow-card">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Clock className="h-12 w-12 text-accent" />
            </div>
            <CardTitle className="text-xl font-semibold">
              Full Length Mock Test
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="mb-6">
              <div className="text-2xl font-bold text-accent mb-2">20 Questions</div>
              <div className="text-lg text-muted-foreground mb-2">60 Minutes</div>
              <p className="text-sm text-muted-foreground">
                Extremely challenging {stats.selectedExam?.toUpperCase()} questions designed to simulate real exam conditions
              </p>
            </div>
            <Button onClick={startTest} size="lg" variant="accent" className="min-w-[200px]">
              <Play className="mr-2 h-4 w-4" />
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = mockQuestions[currentQuestionIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
          Mock Test
        </h2>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-mono font-bold text-accent">
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-muted-foreground">Time Remaining</div>
          </div>
          <Button 
            onClick={submitTest} 
            variant="destructive" 
            size="sm"
            className="ml-4"
          >
            <Square className="mr-2 h-4 w-4" />
            Submit Test
          </Button>
        </div>
      </div>
      
      <QuestionCard
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={mockQuestions.length}
        selectedAnswer={answers[currentQuestionIndex]}
        onAnswerSelect={handleAnswerSelect}
        onNext={() => {}}
        onPrevious={() => {}}
        canGoNext={false}
        canGoPrevious={false}
        isLastQuestion={currentQuestionIndex === mockQuestions.length - 1}
      />
      
      {/* By Varshith Footer */}
      <div className="text-center mt-8 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">By Varshith</p>
      </div>
    </div>
  );
}