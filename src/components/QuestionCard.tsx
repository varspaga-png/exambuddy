import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Question } from '@/types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer?: number;
  onAnswerSelect: (answer: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
  isLastQuestion: boolean;
  showResults?: boolean;
  isCorrect?: boolean;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious,
  isLastQuestion,
  showResults = false,
  isCorrect
}: QuestionCardProps) {
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <Card className="shadow-card animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </div>
          <Badge variant="outline" className="text-red-600 border-red-200">
            Difficulty: Extremely Hard
          </Badge>
        </div>
        <Progress value={progress} className="h-2 mb-4" />
        <CardTitle className="text-xl font-semibold leading-relaxed">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            let buttonVariant: "outline" | "default" | "secondary" | "destructive" = "outline";
            
            if (showResults) {
              if (index === question.correct) {
                buttonVariant = "secondary";
              } else if (index === selectedAnswer && !isCorrect) {
                buttonVariant = "destructive";
              }
            } else if (selectedAnswer === index) {
              buttonVariant = "default";
            }

            return (
              <Button
                key={index}
                variant={buttonVariant}
                className="w-full p-4 text-left justify-start h-auto min-h-[60px] transition-all duration-200"
                onClick={() => !showResults && onAnswerSelect(index)}
                disabled={showResults}
              >
                <span className="text-base leading-relaxed">{option}</span>
              </Button>
            );
          })}
        </div>
        
        {!showResults && (
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={!canGoPrevious}
            >
              Previous
            </Button>
            <Button
              onClick={onNext}
              disabled={!canGoNext}
              className="min-w-[120px]"
            >
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}