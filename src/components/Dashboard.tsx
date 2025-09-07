import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ProgressCard } from './ProgressCard';
import { ExamSelector } from './ExamSelector';
import { useUserStats } from '@/hooks/useUserStats';
import { getExamById } from '@/data/exams';
import { PerformanceData } from '@/types';
import { Target, Clock, FileText } from 'lucide-react';

export function Dashboard() {
  const { stats, getCurrentLimits, predictExamScore } = useUserStats();
  const limits = getCurrentLimits();
  const selectedExam = stats.selectedExam ? getExamById(stats.selectedExam) : null;

  const calculatePerformanceMetrics = () => {
    const performance = stats.performance || [];
    
    if (performance.length === 0) {
      return {
        predictedScore: '--',
        overallAccuracy: '--',
        totalQuestions: 0,
        improvementTrend: '--',
        weakAreas: 'None identified',
        confidenceLevel: 0
      };
    }

    let totalCorrect = 0;
    let totalQuestions = 0;
    let recentPerformance: number[] = [];
    let subjectAccuracy: Record<string, { correct: number; total: number }> = {};

    stats.performance?.forEach((performance: PerformanceData) => {
      totalCorrect += performance.score;
      totalQuestions += performance.total;
      recentPerformance.push(performance.accuracy);

      if (performance.subjectPerformance) {
        Object.keys(performance.subjectPerformance).forEach(subject => {
          if (!subjectAccuracy[subject]) {
            subjectAccuracy[subject] = { correct: 0, total: 0 };
          }
          subjectAccuracy[subject].correct += performance.subjectPerformance[subject].correct;
          subjectAccuracy[subject].total += performance.subjectPerformance[subject].total;
        });
      }
    });

    const overallAccuracy = Math.round((totalCorrect / totalQuestions) * 100);

    // Calculate improvement trend
    let trend = 'Stable';
    if (recentPerformance.length >= 3) {
      const recent = recentPerformance.slice(-3);
      const older = recentPerformance.slice(-6, -3);
      if (older.length > 0) {
        const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
        const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
        if (recentAvg > olderAvg + 5) trend = '↗ Improving';
        else if (recentAvg < olderAvg - 5) trend = '↘ Declining';
      }
    }

    // Identify weak areas
    let weakAreas: string[] = [];
    Object.keys(subjectAccuracy).forEach(subject => {
      const accuracy = (subjectAccuracy[subject].correct / subjectAccuracy[subject].total) * 100;
      if (accuracy < 60) {
        weakAreas.push(subject);
      }
    });

    // Predict score
    let baseScore = overallAccuracy;
    if (recentPerformance.length >= 3) {
      const recentAvg = recentPerformance.slice(-3).reduce((a, b) => a + b, 0) / 3;
      baseScore = (baseScore * 0.6) + (recentAvg * 0.4);
    }
    if (trend.includes('Improving')) baseScore += 5;
    else if (trend.includes('Declining')) baseScore -= 3;
    baseScore += 10; // Difficulty bonus

    const predictedScore = Math.min(100, Math.max(0, Math.round(baseScore)));

    // Calculate confidence
    let confidence = Math.min(stats.performance.length * 10, 70);
    if (overallAccuracy >= 80) confidence += 20;
    else if (overallAccuracy >= 60) confidence += 10;
    else if (overallAccuracy < 40) confidence -= 10;
    const confidenceLevel = Math.min(100, Math.max(0, confidence));

    return {
      predictedScore: predictedScore.toString(),
      overallAccuracy: overallAccuracy.toString(),
      totalQuestions,
      improvementTrend: trend,
      weakAreas: weakAreas.length > 0 ? weakAreas.join(', ') : 'None identified',
      confidenceLevel
    };
  };

  const metrics = calculatePerformanceMetrics();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
          Dashboard
        </h2>
        {selectedExam && (
          <div className="text-right">
            <h3 className="text-xl font-semibold text-primary">{selectedExam.name}</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {selectedExam.duration} min
              </div>
              <div className="flex items-center">
                <FileText className="h-4 w-4 mr-1" />
                {selectedExam.totalQuestions} questions
              </div>
              <div className="flex items-center">
                <Target className="h-4 w-4 mr-1" />
                {selectedExam.passingScore}% passing
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Usage Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <ProgressCard
          title="Daily Quiz"
          count={stats.dailyQuizCount}
          limit={stats.currentPlan === 'pro' ? '∞' : limits.dailyQuiz}
          color="primary"
        />
        <ProgressCard
          title="Weekly Quiz"
          count={stats.weeklyQuizCount}
          limit={stats.currentPlan === 'pro' ? '∞' : limits.weeklyQuiz}
          color="secondary"
        />
        <ProgressCard
          title="Daily Mock"
          count={stats.dailyMockCount}
          limit={stats.currentPlan === 'pro' ? '∞' : limits.dailyMock}
          color="accent"
        />
        <ProgressCard
          title="Weekly Mock"
          count={stats.weeklyMockCount}
          limit={stats.currentPlan === 'pro' ? '∞' : limits.weeklyMock}
          color="warning"
        />
      </div>

      {/* Exam Selector */}
      <div className="mb-8">
        <ExamSelector />
      </div>

      {/* Doubt Clarification Card */}
      <div className="mb-8">
        <Card className="shadow-card hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Doubt Clarification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold text-accent mb-1">
                  {stats.dailyDoubtCount}/{stats.currentPlan === 'pro' ? '∞' : limits.dailyDoubts}
                </div>
                <p className="text-sm text-muted-foreground">Today's doubts used</p>
              </div>
              <div className="text-right">
                <Badge variant={stats.currentPlan === 'pro' ? 'default' : 'secondary'}>
                  {stats.currentPlan === 'pro' ? 'Unlimited' : 'Free Plan'}
                </Badge>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.doubts?.length || 0} total doubts asked
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-card hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Performance Prediction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {predictExamScore()}%
              </div>
              <p className="text-muted-foreground mb-4">
                Predicted {selectedExam?.name || 'Exam'} Score
              </p>
              <div className="mt-4">
                <div className="text-sm text-muted-foreground mb-1">Confidence Level</div>
                <Progress value={metrics.confidenceLevel} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Recent Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Overall Accuracy:</span>
                <span className="font-semibold">{metrics.overallAccuracy}%</span>
              </div>
              <div className="flex justify-between">
                <span>Questions Attempted:</span>
                <span className="font-semibold">{metrics.totalQuestions}</span>
              </div>
              <div className="flex justify-between">
                <span>Improvement Trend:</span>
                <span className="font-semibold">{metrics.improvementTrend}</span>
              </div>
              <div className="flex justify-between">
                <span>Weak Areas:</span>
                <span className="font-semibold text-destructive">{metrics.weakAreas}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}