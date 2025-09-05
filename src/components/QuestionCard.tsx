import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Question } from '@/types';
import { Lightbulb, BookOpen, Eye, EyeOff, ChevronLeft, ChevronRight } from 'lucide-react';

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
  showResult?: boolean;
  showHints?: boolean;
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
  showResult = false,
  showHints = true
}: QuestionCardProps) {
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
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
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correct;
            const isIncorrect = showResult && isSelected && !isCorrect;
            const shouldHighlight = showResult && isCorrect;
            
            return (
              <label
                key={index}
                className={`
                  flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all duration-200
                  ${shouldHighlight 
                    ? 'border-green-500 bg-green-50' 
                    : isIncorrect 
                      ? 'border-red-500 bg-red-50'
                      : isSelected 
                        ? 'border-primary bg-primary/10' 
                        : 'border-border hover:border-accent hover:bg-accent/5'
                  }
                `}
              >
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  checked={isSelected}
                  onChange={() => !showResult && onAnswerSelect(index)}
                  className="sr-only"
                  disabled={showResult}
                />
                <div className={`
                  w-6 h-6 rounded-full border-2 mr-3 mt-0.5 flex items-center justify-center
                  ${shouldHighlight 
                    ? 'border-green-500 bg-green-500 text-white'
                    : isIncorrect 
                      ? 'border-red-500 bg-red-500 text-white'
                      : isSelected 
                        ? 'border-primary bg-primary text-primary-foreground' 
                        : 'border-muted-foreground'
                  }
                `}>
                  {(isSelected || shouldHighlight) && (
                    <div className="w-2 h-2 bg-current rounded-full" />
                  )}
                </div>
                <span className="text-sm font-medium leading-relaxed flex-1">
                  {option}
                </span>
              </label>
            );
          })}
        </div>

        {/* Hint and Explanation */}
        {showHints && question.hint && (
          <div className="mb-4">
            <Button variant="outline" size="sm" onClick={() => setShowHint(!showHint)} className="mb-2">
              <Lightbulb className="h-4 w-4 mr-2" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
            {showHint && (
              <Alert className="border-yellow-200 bg-yellow-50">
                <Lightbulb className="h-4 w-4 text-yellow-600" />
                <AlertDescription>
                  <strong>Hint:</strong> {question.hint}
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {showResult && question.explanation && (
          <div className="mb-4">
            <Button variant="outline" size="sm" onClick={() => setShowExplanation(!showExplanation)} className="mb-2">
              <BookOpen className="h-4 w-4 mr-2" />
              {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
            </Button>
            {showExplanation && (
              <Alert className="border-blue-200 bg-blue-50">
                <BookOpen className="h-4 w-4 text-blue-600" />
                <AlertDescription>
                  <strong>Explanation:</strong> {question.explanation}
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}
        
        {!showResult && (
          <div className="flex justify-between">
            <Button variant="outline" onClick={onPrevious} disabled={!canGoPrevious}>
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button onClick={onNext} disabled={!canGoNext} className="min-w-[120px]">
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
              {!isLastQuestion && <ChevronRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}