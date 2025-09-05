import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Dashboard } from '@/components/Dashboard';
import { Quiz } from '@/components/Quiz';
import { MockTest } from '@/components/MockTest';
import { Payment } from '@/components/Payment';
import { useUserStats } from '@/hooks/useUserStats';

const Index = () => {
  const [currentSection, setCurrentSection] = useState('dashboard');
  const { checkAndResetCounters } = useUserStats();

  useEffect(() => {
    checkAndResetCounters();
  }, [checkAndResetCounters]);

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'quiz':
        return <Quiz />;
      case 'mock':
        return <MockTest />;
      case 'payment':
        return <Payment />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-stats">
      <Navigation 
        currentSection={currentSection} 
        onSectionChange={setCurrentSection} 
      />
      <main>
        {renderCurrentSection()}
      </main>
    </div>
  );
};

export default Index;
