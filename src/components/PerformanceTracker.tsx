import { useEffect, useRef } from 'react';
import { useUserStats } from '@/hooks/useUserStats';

export function PerformanceTracker() {
  const { stats, checkAndResetCounters, refreshQuestions, refreshMockQuestions } = useUserStats();
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!isInitializedRef.current) {
      // Initial check and reset
      checkAndResetCounters();
      isInitializedRef.current = true;
    }
    
    // Set up interval to check for daily/weekly resets every minute
    const interval = setInterval(() => {
      checkAndResetCounters();
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []); // Empty dependency array to prevent infinite loops

  useEffect(() => {
    // Check if questions need to be refreshed daily
    const today = new Date().toDateString();
    if (stats.lastQuestionRefresh !== today) {
      refreshQuestions();
    }
  }, [stats.lastQuestionRefresh]); // Only depend on the actual value

  useEffect(() => {
    // Check if mock questions need to be refreshed weekly
    const currentWeek = Math.ceil((new Date().getTime() - new Date(new Date().getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000));
    if (stats.lastMockRefresh !== currentWeek.toString()) {
      refreshMockQuestions();
    }
  }, [stats.lastMockRefresh]); // Only depend on the actual value

  // This component doesn't render anything visible
  return null;
}