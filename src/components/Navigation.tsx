import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUserStats } from '@/hooks/useUserStats';

interface NavigationProps {
  currentSection: string;
  onSectionChange: (section: string) => void;
}

export function Navigation({ currentSection, onSectionChange }: NavigationProps) {
  const { stats } = useUserStats();

  return (
    <nav className="bg-card shadow-card border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              ExamBuddy
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="nav"
              onClick={() => onSectionChange('dashboard')}
              className={currentSection === 'dashboard' ? 'text-primary' : ''}
            >
              Dashboard
            </Button>
            <Button
              variant="nav"
              onClick={() => onSectionChange('quiz')}
              className={currentSection === 'quiz' ? 'text-primary' : ''}
            >
              Quiz
            </Button>
            <Button
              variant="nav"
              onClick={() => onSectionChange('mock')}
              className={currentSection === 'mock' ? 'text-primary' : ''}
            >
              Mock Test
            </Button>
            <Button
              variant="nav"
              onClick={() => onSectionChange('doubts')}
              className={currentSection === 'doubts' ? 'text-primary' : ''}
            >
              Doubts
            </Button>
            <Button
              variant="nav"
              onClick={() => onSectionChange('payment')}
              className={currentSection === 'payment' ? 'text-primary' : ''}
            >
              Upgrade
            </Button>
            <Badge 
              variant={stats.currentPlan === 'pro' ? 'default' : 'secondary'}
              className={stats.currentPlan === 'pro' ? 'bg-gradient-secondary' : ''}
            >
              {stats.currentPlan === 'pro' ? 'Pro Plan' : 'Free Plan'}
            </Badge>
          </div>
        </div>
      </div>
    </nav>
  );
}