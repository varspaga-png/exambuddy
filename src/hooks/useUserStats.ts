import { useLocalStorage } from './useLocalStorage';
import { UserStats, PerformanceData, PlanLimits } from '@/types';

const initialStats: UserStats = {
  dailyQuizCount: 0,
  weeklyQuizCount: 0,
  dailyMockCount: 0,
  weeklyMockCount: 0,
  currentPlan: 'free',
  performance: []
};

const planLimits: Record<'free' | 'pro', PlanLimits> = {
  free: {
    dailyQuiz: 5,
    weeklyQuiz: 20,
    dailyMock: 1,
    weeklyMock: 3
  },
  pro: {
    dailyQuiz: 999,
    weeklyQuiz: 999,
    dailyMock: 999,
    weeklyMock: 999
  }
};

export function useUserStats() {
  const [stats, setStats] = useLocalStorage<UserStats>('examBuddyStats', initialStats);
  const [lastDailyReset, setLastDailyReset] = useLocalStorage('lastDailyReset', '');
  const [lastWeeklyReset, setLastWeeklyReset] = useLocalStorage('lastWeeklyReset', '');

  // Check and reset counters
  const checkAndResetCounters = () => {
    const today = new Date().toDateString();
    const currentWeek = getWeekNumber(new Date());

    if (lastDailyReset !== today) {
      setStats(prev => ({
        ...prev,
        dailyQuizCount: 0,
        dailyMockCount: 0
      }));
      setLastDailyReset(today);
    }

    if (lastWeeklyReset !== currentWeek.toString()) {
      setStats(prev => ({
        ...prev,
        weeklyQuizCount: 0,
        weeklyMockCount: 0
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

  return {
    stats,
    checkAndResetCounters,
    updateQuizCount,
    updateMockCount,
    addPerformance,
    upgradeToPro,
    getCurrentLimits,
    canTakeQuiz,
    canTakeMock
  };
}