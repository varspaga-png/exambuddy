import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ProgressCard } from './ProgressCard';
import { ExamSelector } from './ExamSelector';
import { useUserStats } from '@/hooks/useUserStats';
import { getExamById } from '@/data/exams';
import { Target, Clock, FileText, TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';

export function Dashboard() {
  const { stats, getCurrentLimits, getPerformanceAnalytics } = useUserStats();
  const limits = getCurrentLimits();
  const selectedExam = stats.selectedExam ? getExamById(stats.selectedExam) : null;
  const analytics = getPerformanceAnalytics();

  const trendInfo = {
    improving: { icon: <TrendingUp className="text-green-500" />, label: "Improving" },
    declining: { icon: <TrendingDown className="text-red-500" />, label: "Declining" },
    stable: { icon: <Minus className="text-gray-500" />, label: "Stable" },
  }[analytics.improvementTrend];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
        <div className="flex justify-between items-start mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Performance Dashboard
            </h2>
            {selectedExam && (
                <div className="text-right p-3 rounded-lg bg-card border">
                    <h3 className="text-xl font-semibold text-primary">{selectedExam.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <span className="flex items-center"><Clock size={16} className="mr-1.5" />{selectedExam.duration} min</span>
                        <span className="flex items-center"><FileText size={16} className="mr-1.5" />{selectedExam.totalQuestions} Qs</span>
                        <span className="flex items-center"><Target size={16} className="mr-1.5" />{selectedExam.passingScore}% to pass</span>
                    </div>
                </div>
            )}
        </div>

        <div className="mb-8">
            <ExamSelector />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Card className="lg:col-span-1 shadow-lg border-primary/20">
                <CardHeader>
                    <CardTitle className="text-xl">Predicted Score</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <div className="text-6xl font-bold text-primary">{analytics.predictedScore}%</div>
                    <p className="text-sm text-muted-foreground mt-2">Confidence: {analytics.confidenceLevel}%</p>
                    <Progress value={analytics.confidenceLevel} className="h-2 mt-3" />
                </CardContent>
            </Card>

            <Card className="lg:col-span-2 shadow-lg">
                <CardHeader>
                    <CardTitle className="text-xl">Performance Summary</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="flex flex-col items-center p-4 bg-background rounded-lg">
                        <span className="text-sm text-muted-foreground">Overall Accuracy</span>
                        <span className="text-3xl font-semibold mt-1">{analytics.overallAccuracy}%</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-background rounded-lg">
                        <span className="text-sm text-muted-foreground">Total Questions</span>
                        <span className="text-3xl font-semibold mt-1">{analytics.totalQuestions}</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-background rounded-lg">
                        <span className="text-sm text-muted-foreground">Trend</span>
                        <div className="flex items-center mt-2">
                            {trendInfo.icon}
                            <span className="font-semibold ml-2">{trendInfo.label}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        {analytics.weakAreas.length > 0 && (
            <Card className="mb-8 shadow-lg border-destructive/20">
                <CardHeader className="flex-row items-center">
                    <AlertTriangle className="text-destructive mr-3" />
                    <CardTitle>Areas for Improvement</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {analytics.weakAreas.map(area => <Badge key={area} variant="destructive">{area}</Badge>)}
                    </div>
                </CardContent>
            </Card>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ProgressCard title="Daily Quizzes" count={stats.dailyQuizCount} limit={limits.dailyQuiz} />
            <ProgressCard title="Weekly Quizzes" count={stats.weeklyQuizCount} limit={limits.weeklyQuiz} />
            <ProgressCard title="Daily Mocks" count={stats.dailyMockCount} limit={limits.dailyMock} />
            <ProgressCard title="Weekly Mocks" count={stats.weeklyMockCount} limit={limits.weeklyMock} />
        </div>

        <div className="text-center mt-12 pt-6 border-t">
             <p className="text-sm text-muted-foreground">Crafted by Varshith</p>
        </div>
    </div>
  );
}
