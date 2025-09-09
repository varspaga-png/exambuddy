import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ProgressCardProps {
  title: string;
  count: number;
  limit: number | string;
  color: 'primary' | 'secondary' | 'accent' | 'warning';
  className?: string;
}

const colorClasses = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  accent: 'text-accent',
  warning: 'text-warning'
};

export function ProgressCard({ title, count, limit, color, className }: ProgressCardProps) {
  const numericLimit = typeof limit === 'number' ? limit : 999;
  const progress = numericLimit === 999 ? 0 : Math.min((count / numericLimit) * 100, 100);
  const displayLimit = numericLimit === 999 ? '∞' : limit;

  return (
    <Card className={`shadow-card hover:shadow-lg transition-all duration-300 ${className}`}>
      <CardHeader className="pb-2">
        <CardTitle className={`text-lg font-semibold ${colorClasses[color]}`}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold mb-2">
          <span className={colorClasses[color]}>{count}</span>
          <span className="text-muted-foreground">/{displayLimit}</span>
        </div>
        <Progress 
          value={progress} 
          className="h-2"
          data-color={color}
        />
      </CardContent>
    </Card>
  );
}