import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAllExams } from '@/data/exams';
import { useUserStats } from '@/hooks/useUserStats';
import { ExamType } from '@/types';
import { RefreshCw, GraduationCap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ExamSelectorProps {
  onExamChange?: () => void;
}

export function ExamSelector({ onExamChange }: ExamSelectorProps) {
  const { stats, selectExam } = useUserStats();
  const { toast } = useToast();
  const exams = getAllExams();
  const [selectedExam, setSelectedExam] = useState<ExamType>(stats.selectedExam || 'jee-mains');

  const handleExamChange = (examId: string) => {
    const examType = examId as ExamType;
    setSelectedExam(examType);
    selectExam(examType);
    
    const selectedExamData = exams.find(exam => exam.id === examType);
    toast({
      title: "Exam Changed",
      description: `Switched to ${selectedExamData?.name}. Your progress will be tracked separately for each exam.`,
    });
    
    onExamChange?.();
  };

  const currentExam = exams.find(exam => exam.id === stats.selectedExam);

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <GraduationCap className="h-5 w-5 mr-2 text-primary" />
          Current Exam
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Switch Exam</label>
          <Select value={selectedExam} onValueChange={handleExamChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select exam" />
            </SelectTrigger>
            <SelectContent>
              {exams.map((exam) => (
                <SelectItem key={exam.id} value={exam.id}>
                  <div className="flex items-center space-x-2">
                    <span>{exam.name}</span>
                    {exam.id === stats.selectedExam && (
                      <Badge variant="secondary" className="text-xs">Current</Badge>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {currentExam && (
          <div className="p-3 bg-accent/10 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-primary">{currentExam.name}</h4>
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              {currentExam.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {currentExam.subjects.map((subject) => (
                <Badge key={subject} variant="outline" className="text-xs">
                  {subject}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}