import { useLocalStorage } from './useLocalStorage';
import { UserStats, PerformanceData, PlanLimits, ExamType, DoubtQuery } from '@/types';

const initialStats: UserStats = {
  dailyQuizCount: 0,
  weeklyQuizCount: 0,
  dailyMockCount: 0,
  weeklyMockCount: 0,
  dailyDoubtCount: 0,
  currentPlan: 'free',
  selectedExam: null,
  performance: [],
  doubts: [],
  lastQuestionRefresh: '',
  lastMockRefresh: ''
};

const planLimits: Record<'free' | 'pro', PlanLimits> = {
  free: {
    dailyQuiz: 5,
    weeklyQuiz: 20,
    dailyMock: 1,
    weeklyMock: 3,
    dailyDoubts: 3
  },
  pro: {
    dailyQuiz: 999,
    weeklyQuiz: 999,
    dailyMock: 999,
    weeklyMock: 999,
    dailyDoubts: 999
  }
};

export function useUserStats() {
  const [stats, setStats] = useLocalStorage<UserStats>('examBuddyStats', initialStats);
  const [lastDailyReset, setLastDailyReset] = useLocalStorage('lastDailyReset', '');
  const [lastWeeklyReset, setLastWeeklyReset] = useLocalStorage('lastWeeklyReset', '');

  // Check and reset counters with daily question refresh
  const checkAndResetCounters = () => {
    const today = new Date().toDateString();
    const currentWeek = getWeekNumber(new Date());

    if (lastDailyReset !== today) {
      setStats(prev => ({
        ...prev,
        dailyQuizCount: 0,
        dailyMockCount: 0,
        dailyDoubtCount: 0,
        lastQuestionRefresh: today // Update question refresh date
      }));
      setLastDailyReset(today);
    }

    if (lastWeeklyReset !== currentWeek.toString()) {
      setStats(prev => ({
        ...prev,
        weeklyQuizCount: 0,
        weeklyMockCount: 0,
        lastMockRefresh: currentWeek.toString() // Update mock refresh date
      }));
      setLastWeeklyReset(currentWeek.toString());
    }
  };

  const getWeekNumber = (date: Date): number => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };

  const updateQuizCount = () => {
    setStats(prev => ({
      ...prev,
      dailyQuizCount: prev.dailyQuizCount + 1,
      weeklyQuizCount: prev.weeklyQuizCount + 1
    }));
  };

  const updateMockCount = () => {
    setStats(prev => ({
      ...prev,
      dailyMockCount: prev.dailyMockCount + 1,
      weeklyMockCount: prev.weeklyMockCount + 1
    }));
  };

  const addPerformance = (performance: PerformanceData) => {
    setStats(prev => ({
      ...prev,
      performance: [...prev.performance.slice(-49), performance] // Keep last 50 records
    }));
  };

  const upgradeToPro = () => {
    setStats(prev => ({
      ...prev,
      currentPlan: 'pro'
    }));
  };

  const getCurrentLimits = (): PlanLimits => {
    return planLimits[stats.currentPlan];
  };

  const canTakeQuiz = (): boolean => {
    const limits = getCurrentLimits();
    return stats.currentPlan === 'pro' || stats.dailyQuizCount < limits.dailyQuiz;
  };

  const canTakeMock = (): boolean => {
    const limits = getCurrentLimits();
    return stats.currentPlan === 'pro' || stats.dailyMockCount < limits.dailyMock;
  };

  const canAskDoubt = (): boolean => {
    const limits = getCurrentLimits();
    return stats.currentPlan === 'pro' || stats.dailyDoubtCount < limits.dailyDoubts;
  };

  const selectExam = (examType: ExamType) => {
    setStats(prev => ({
      ...prev,
      selectedExam: examType
    }));
  };

  const addDoubt = (doubt: DoubtQuery) => {
    setStats(prev => ({
      ...prev,
      doubts: [doubt, ...prev.doubts.slice(0, 49)], // Keep last 50 doubts
      dailyDoubtCount: prev.dailyDoubtCount + 1
    }));
  };

  const predictExamScore = (): number => {
    const performance = stats.performance || [];
    if (performance.length === 0) return 0;
    
    const recentPerformance = performance.slice(-10);
    const avgAccuracy = recentPerformance.reduce((sum, p) => sum + p.accuracy, 0) / recentPerformance.length;
    
    // Advanced prediction considering exam difficulty and user improvement
    let predictedScore = avgAccuracy;
    
    // Factor in improvement trend
    if (recentPerformance.length >= 3) {
      const recent = recentPerformance.slice(-3).reduce((sum, p) => sum + p.accuracy, 0) / 3;
      const older = recentPerformance.slice(0, 3).reduce((sum, p) => sum + p.accuracy, 0) / 3;
      const improvement = recent - older;
      predictedScore += improvement * 0.3;
    }
    
    // Adjust for exam difficulty
    const examAdjustments: Record<ExamType, number> = {
      'jee-advanced': -5,
      'neet': 0,
      'jee-mains': 2,
      'sat': 5,
      'cuet': 3,
      'cat': -3,
      'gate': -2,
      'upsc': -8
    };
    
    if (stats.selectedExam) {
      predictedScore += examAdjustments[stats.selectedExam] || 0;
    }
    
    return Math.min(100, Math.max(0, Math.round(predictedScore)));
  };

  const refreshQuestions = () => {
    const today = new Date().toDateString();
    setStats(prev => ({
      ...prev,
      lastQuestionRefresh: today
    }));
  };

  const refreshMockQuestions = () => {
    const currentWeek = getWeekNumber(new Date());
    setStats(prev => ({
      ...prev,
      lastMockRefresh: currentWeek.toString()
    }));
  };

  return {
    stats,
    checkAndResetCounters,
    updateQuizCount,
    updateMockCount,
    addPerformance,
    upgradeToPro,
    getCurrentLimits,
    canTakeQuiz,
    canTakeMock,
    canAskDoubt,
    selectExam,
    addDoubt,
    predictExamScore,
    refreshQuestions,
    refreshMockQuestions
  };
}