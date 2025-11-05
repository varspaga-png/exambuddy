import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Clock, Sparkles } from 'lucide-react';
import { PaymentUpload } from './PaymentUpload';
import { useUserStats } from '@/hooks/useUserStats';
import { useState } from 'react';

export function Payment() {
  const { stats } = useUserStats();
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
      <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-hero bg-clip-text text-transparent">
        Choose Your Plan
      </h2>

      {stats.currentPlan === 'pro' && (
        <div className="mb-8 text-center">
          <Badge className="bg-gradient-primary text-primary-foreground px-6 py-2 text-lg">
            <Sparkles className="h-5 w-5 mr-2 inline" />
            You are on Pro Plan - Unlimited Access!
          </Badge>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Plan */}
        <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Free Plan</CardTitle>
            <div className="text-3xl font-bold text-primary mt-2">₹0</div>
            <p className="text-muted-foreground">Perfect for getting started</p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span>5 daily quiz questions</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span>1 daily mock test</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span>2 daily doubt clarifications</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span>Performance tracking</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span>Score prediction</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span>Extremely challenging questions</span>
              </li>
            </ul>
            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </CardContent>
        </Card>

        {/* Pro Plan */}
        <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-2 border-primary/20 relative">
          {stats.currentPlan === 'pro' && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-green-500 text-white px-4 py-1">
                ACTIVE
              </Badge>
            </div>
          )}
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
              <Crown className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Pro Plan</CardTitle>
            <div className="text-3xl font-bold text-primary mt-2">₹199</div>
            <p className="text-muted-foreground">For serious exam preparation</p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium">Unlimited quiz questions</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium">Unlimited mock tests</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium">Unlimited doubt clarifications</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium">Advanced performance analytics</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium">AI-powered study recommendations</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-primary mr-3" />
                <span className="font-medium">Priority support</span>
              </li>
            </ul>
            {stats.currentPlan === 'pro' ? (
              <Button className="w-full" variant="outline" disabled>
                <Check className="mr-2 h-4 w-4" />
                Current Plan
              </Button>
            ) : (
              <Button 
                className="w-full" 
                onClick={() => setShowUpload(!showUpload)}
              >
                <Crown className="mr-2 h-4 w-4" />
                {showUpload ? 'Hide Upload' : 'Upgrade Now'}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Payment Upload Section */}
      {showUpload && stats.currentPlan !== 'pro' && (
        <div className="mt-8 animate-fade-in">
          <PaymentUpload />
        </div>
      )}

      <div className="mt-12 text-center">
        <h3 className="text-xl font-semibold mb-4">Why Choose ExamBuddy?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h4 className="font-semibold mb-2">Extremely Challenging Questions</h4>
            <p className="text-sm text-muted-foreground">
              Questions designed to push your limits and prepare you for the toughest exam scenarios.
            </p>
          </Card>
          <Card className="p-6">
            <h4 className="font-semibold mb-2">Smart Performance Tracking</h4>
            <p className="text-sm text-muted-foreground">
              Advanced analytics to identify weak areas and track improvement trends.
            </p>
          </Card>
          <Card className="p-6">
            <h4 className="font-semibold mb-2">Exam-Specific Preparation</h4>
            <p className="text-sm text-muted-foreground">
              Tailored content for JEE, NEET, SAT, CUET, CAT, GATE, and UPSC exams.
            </p>
          </Card>
        </div>
      </div>
      
      {/* By Varshith Footer */}
      <div className="text-center mt-8 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">By Varshith</p>
      </div>
    </div>
  );
}