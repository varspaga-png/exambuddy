import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { QuestionCard } from './QuestionCard';
import { useUserStats } from '@/hooks/useUserStats';
import { generateDailyQuestions } from '@/data/examQuestions';
import { PerformanceData } from '@/types';
import { AlertTriangle, Trophy, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function Quiz() {
  const { stats, canTakeQuiz, updateQuizCount, addPerformance } = useUserStats();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  
  // Get exam-specific questions for today (updates when lastQuestionRefresh changes)
  const today = new Date().toDateString();
  const quizQuestions = stats.selectedExam ? generateDailyQuestions(stats.selectedExam, stats.lastQuestionRefresh || today) : [];

  useEffect(() => {
    if (!canTakeQuiz()) {
      setQuizStarted(false);
      setShowResults(false);
    }
  }, [canTakeQuiz]);

  const startQuiz = () => {
    if (!canTakeQuiz()) return;
    
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setShowResults(false);
    setQuizStarted(true);
  };

  const handleAnswerSelect = (answer: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const finishQuiz = () => {
    let correct = 0;
    let subjectPerformance: Record<string, { correct: number; total: number }> = {};

    answers.forEach((answer, index) => {
      if (index < quizQuestions.length) {
        const question = quizQuestions[index];
        const isCorrect = answer === question.correct;
        if (isCorrect) correct++;

        if (!subjectPerformance[question.subject]) {
          subjectPerformance[question.subject] = { correct: 0, total: 0 };
        }
        subjectPerformance[question.subject].total++;
        if (isCorrect) subjectPerformance[question.subject].correct++;
      }
    });

    const accuracy = Math.round((correct / quizQuestions.length) * 100);
    const score = Math.round((correct / quizQuestions.length) * 100);

    const performanceData: PerformanceData = {
      type: 'quiz',
      score: correct,
      total: quizQuestions.length,
      accuracy,
      timestamp: Date.now(),
      subjectPerformance,
      examType: stats.selectedExam!
    };

    addPerformance(performanceData);
    updateQuizCount();
    setShowResults(true);
    setQuizStarted(false);

    // Show completion toast with score
    toast({
      title: "Quiz Completed!",
      description: `You scored ${score}% (${correct}/${quizQuestions.length} correct)`,
    });
  };

  const correctAnswers = answers.filter((answer, index) => answer === quizQuestions[index]?.correct).length;
  const accuracy = answers.length > 0 ? Math.round((correctAnswers / quizQuestions.length) * 100) : 0;
  const finalScore = Math.round((correctAnswers / quizQuestions.length) * 100);

  if (!canTakeQuiz()) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Quiz Practice
        </h2>
        
        <Alert className="mb-6 border-warning/20 bg-warning/5">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning-foreground">
            <strong>Limit Reached!</strong> You've reached your daily quiz limit. Come back tomorrow for more practice!
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Quiz Practice
        </h2>
        
        <Card className="shadow-card animate-scale-in">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Trophy className="h-12 w-12 text-warning" />
            </div>
            <CardTitle className="text-2xl font-bold">Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-6xl font-bold text-primary mb-4">
                {finalScore}%
              </div>
              <div className="text-2xl font-semibold text-primary mb-2">
                Your Score
              </div>
              <div className="text-lg text-muted-foreground mb-4">
                {correctAnswers}/{quizQuestions.length} questions correct
              </div>
              <div className="text-lg text-muted-foreground">
                Accuracy: {accuracy}%
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-gradient-secondary rounded-lg">
                <div className="text-2xl font-bold text-secondary-foreground">
                  {correctAnswers}
                </div>
                <div className="text-sm text-secondary-foreground/80">Correct</div>
              </div>
              <div className="text-center p-4 bg-destructive/10 rounded-lg">
                <div className="text-2xl font-bold text-destructive">
                  {quizQuestions.length - correctAnswers}
                </div>
                <div className="text-sm text-destructive/80">Incorrect</div>
              </div>
            </div>
            
            <Button 
              onClick={startQuiz} 
              className="w-full" 
              size="lg"
              disabled={!canTakeQuiz()}
            >
              <Target className="mr-2 h-4 w-4" />
              Start New Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Quiz Practice
        </h2>
        
        <Card className="shadow-card">
          <CardHeader className="text-center">
            <CardTitle className="text-xl font-semibold">
              Ready for Extremely Challenging Questions?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-6">
              Test yourself with 5 extremely difficult {stats.selectedExam?.toUpperCase()} questions.
              These questions are designed to challenge even the most advanced students preparing for {stats.selectedExam?.toUpperCase()}.
            </p>
            <Button onClick={startQuiz} size="lg" className="min-w-[200px]">
              <Target className="mr-2 h-4 w-4" />
              Start Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentQuestionIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
        Quiz Practice
      </h2>
      
      <QuestionCard
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={quizQuestions.length}
        selectedAnswer={answers[currentQuestionIndex]}
        onAnswerSelect={handleAnswerSelect}
        onNext={handleNext}
        onPrevious={handlePrevious}
        canGoNext={answers[currentQuestionIndex] !== undefined}
        canGoPrevious={currentQuestionIndex > 0}
        isLastQuestion={currentQuestionIndex === quizQuestions.length - 1}
      />
      
      {/* By Varshith Footer */}
      <div className="text-center mt-8 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">By Varshith</p>
      </div>
    </div>
  );
}