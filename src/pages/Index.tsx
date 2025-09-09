import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Dashboard } from '@/components/Dashboard';
import { Quiz } from '@/components/Quiz';
import { MockTest } from '@/components/MockTest';
import { Payment } from '@/components/Payment';
import { ExamSelection } from '@/components/ExamSelection';
import { DoubtClarification } from '@/components/DoubtClarification';
import { useUserStats } from '@/hooks/useUserStats';

const Index = () => {
  const [currentSection, setCurrentSection] = useState('dashboard');
  const { stats, checkAndResetCounters } = useUserStats();

  useEffect(() => {
    checkAndResetCounters();
  }, []); // Empty dependency to prevent infinite loops

  const renderCurrentSection = () => {
    // Show exam selection if no exam is selected
    if (!stats.selectedExam) {
      return <ExamSelection />;
    }

    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'quiz':
        return <Quiz />;
      case 'mock':
        return <MockTest />;
      case 'doubts':
        return <DoubtClarification />;
      case 'payment':
        return <Payment />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-stats">
      {stats.selectedExam && (
        <Navigation 
          currentSection={currentSection} 
          onSectionChange={setCurrentSection} 
        />
      )}
      <main>
        {renderCurrentSection()}
      </main>
    </div>
  );
};

export default Index;
