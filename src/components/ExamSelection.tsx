import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getAllExams } from '@/data/exams';
import { useUserStats } from '@/hooks/useUserStats';
import { ExamType } from '@/types';
import { GraduationCap, Clock, FileText, Target } from 'lucide-react';

export function ExamSelection() {
  const { selectExam } = useUserStats();
  const [selectedExam, setSelectedExam] = useState<ExamType | null>(null);
  const exams = getAllExams();

  const handleExamSelect = (examId: ExamType) => {
    setSelectedExam(examId);
  };

  const confirmSelection = () => {
    if (selectedExam) {
      selectExam(selectedExam);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <GraduationCap className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
          Choose Your Exam
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Select the exam you're preparing for to get personalized questions, mock tests, and score predictions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {exams.map((exam) => (
          <Card 
            key={exam.id}
            className={`cursor-pointer transition-all duration-300 hover:shadow-card hover:scale-105 ${
              selectedExam === exam.id 
                ? 'ring-2 ring-primary shadow-glow bg-primary/5' 
                : 'hover:bg-accent/5'
            }`}
            onClick={() => handleExamSelect(exam.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-xl font-bold text-primary">
                  {exam.name}
                </CardTitle>
                {selectedExam === exam.id && (
                  <Badge variant="default" className="bg-primary">
                    Selected
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {exam.description}
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <Clock className="h-4 w-4 mr-2 text-accent" />
                  <span>{exam.duration} minutes</span>
                </div>
                <div className="flex items-center text-sm">
                  <FileText className="h-4 w-4 mr-2 text-accent" />
                  <span>{exam.totalQuestions} questions</span>
                </div>
                <div className="flex items-center text-sm">
                  <Target className="h-4 w-4 mr-2 text-accent" />
                  <span>Passing: {exam.passingScore}%</span>
                </div>
                <div className="mt-3">
                  <p className="text-xs font-medium text-muted-foreground mb-2">Subjects:</p>
                  <div className="flex flex-wrap gap-1">
                    {exam.subjects.map((subject) => (
                      <Badge key={subject} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedExam && (
        <div className="text-center animate-scale-in">
          <Button 
            onClick={confirmSelection} 
            size="lg" 
            className="min-w-[200px] shadow-button"
          >
            <GraduationCap className="mr-2 h-5 w-5" />
            Start Learning
          </Button>
        </div>
      )}
      
      {/* By Varshith Footer */}
      <div className="text-center mt-8 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">By Varshith</p>
      </div>
    </div>
  );
}