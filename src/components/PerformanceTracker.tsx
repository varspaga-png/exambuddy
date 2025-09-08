import { useEffect } from 'react';
import { useUserStats } from '@/hooks/useUserStats';

export function PerformanceTracker() {
  const { stats, checkAndResetCounters, refreshQuestions, refreshMockQuestions } = useUserStats();

  useEffect(() => {
    // Check and reset counters on component mount and periodically
    checkAndResetCounters();
    
    // Set up interval to check for daily/weekly resets every minute
    const interval = setInterval(() => {
      checkAndResetCounters();
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [checkAndResetCounters]);

  useEffect(() => {
    // Check if questions need to be refreshed daily
    const today = new Date().toDateString();
    if (stats.lastQuestionRefresh !== today) {
      refreshQuestions();
    }
  }, [stats.lastQuestionRefresh, refreshQuestions]);

  useEffect(() => {
    // Check if mock questions need to be refreshed weekly
    const currentWeek = Math.ceil((new Date().getTime() - new Date(new Date().getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000));
    if (stats.lastMockRefresh !== currentWeek.toString()) {
      refreshMockQuestions();
    }
  }, [stats.lastMockRefresh, refreshMockQuestions]);

  // This component doesn't render anything visible
  return null;
}