import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUserStats } from '@/hooks/useUserStats';
import { useToast } from '@/hooks/use-toast';
import { Check, Crown, Star, Zap } from 'lucide-react';

export function Payment() {
  const { stats, upgradeToPro } = useUserStats();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');

  const handleUpgrade = () => {
    const confirmed = confirm('Upgrade to Pro Plan for unlimited access to all features?');
    if (confirmed) {
      upgradeToPro();
      toast({
        title: "🎉 Payment Successful!",
        description: "Welcome to ExamBuddy Pro! You now have unlimited access to all features.",
      });
    }
  };

  const monthlyPrice = 499;
  const yearlyPrice = 4999;
  const currentPrice = selectedPlan === 'monthly' ? monthlyPrice : yearlyPrice;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-hero bg-clip-text text-transparent">
        Choose Your Plan
      </h2>
      
      <div className="flex justify-center mb-8">
        <div className="bg-muted p-1 rounded-lg">
          <Button
            variant={selectedPlan === 'monthly' ? 'default' : 'ghost'}
            onClick={() => setSelectedPlan('monthly')}
            className="px-6 py-2 rounded-md"
          >
            Monthly
          </Button>
          <Button
            variant={selectedPlan === 'yearly' ? 'default' : 'ghost'}
            onClick={() => setSelectedPlan('yearly')}
            className="px-6 py-2 rounded-md"
          >
            Yearly
            <Badge variant="secondary" className="ml-2 bg-gradient-secondary text-xs">
              Save 20%
            </Badge>
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Plan */}
        <Card className="shadow-card hover:shadow-lg transition-all duration-300">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Star className="h-8 w-8 text-muted-foreground" />
            </div>
            <CardTitle className="text-2xl font-bold">Free Plan</CardTitle>
            <div className="text-4xl font-bold mt-4">
              ₹0<span className="text-lg font-normal text-muted-foreground">/month</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>5 quiz questions/day</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>20 quiz questions/week</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>1 mock test/day</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>3 mock tests/week</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>Basic performance tracking</span>
              </li>
            </ul>
            <Button 
              className="w-full" 
              variant="outline" 
              disabled={stats.currentPlan === 'free'}
            >
              {stats.currentPlan === 'free' ? 'Current Plan' : 'Downgrade to Free'}
            </Button>
          </CardContent>
        </Card>

        {/* Pro Plan */}
        <Card className="shadow-accent border-2 border-accent/20 relative hover:shadow-xl transition-all duration-300">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-gradient-accent px-4 py-1 text-accent-foreground font-semibold">
              RECOMMENDED
            </Badge>
          </div>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Crown className="h-8 w-8 text-warning" />
            </div>
            <CardTitle className="text-2xl font-bold">Pro Plan</CardTitle>
            <div className="text-4xl font-bold mt-4">
              ₹{currentPrice.toLocaleString()}
              <span className="text-lg font-normal text-muted-foreground">
                /{selectedPlan}
              </span>
            </div>
            {selectedPlan === 'yearly' && (
              <div className="text-sm text-secondary font-medium">
                Save ₹{(monthlyPrice * 12 - yearlyPrice).toLocaleString()} per year!
              </div>
            )}
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <Zap className="h-4 w-4 text-warning mr-2" />
                <span className="font-medium">Unlimited quiz questions</span>
              </li>
              <li className="flex items-center">
                <Zap className="h-4 w-4 text-warning mr-2" />
                <span className="font-medium">Unlimited mock tests</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>Advanced performance prediction</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>Detailed analytics & insights</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>Priority support</span>
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-secondary mr-2" />
                <span>Question refresh system</span>
              </li>
            </ul>
            
            {stats.currentPlan === 'pro' ? (
              <Button className="w-full" variant="secondary" disabled>
                <Crown className="mr-2 h-4 w-4" />
                Current Plan
              </Button>
            ) : (
              <Button 
                onClick={handleUpgrade} 
                className="w-full" 
                size="lg"
                variant="premium"
              >
                <Crown className="mr-2 h-4 w-4" />
                Upgrade Now
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}