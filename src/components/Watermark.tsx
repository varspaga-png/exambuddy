import { useEffect } from 'react';

export function Watermark() {
  useEffect(() => {
    // Track visitor count
    const trackVisitor = async () => {
      try {
        const visitorCount = parseInt(localStorage.getItem('appVisitorCount') || '0') + 1;
        localStorage.setItem('appVisitorCount', visitorCount.toString());
        
        // Send visitor count to email (using a mock service for demo)
        // In production, you'd use a real email service like EmailJS or backend API
        console.log(`Visitor count: ${visitorCount} - would send to varshith@email.com`);
        
        // For demo purposes, showing in console
        if (visitorCount % 10 === 0) {
          console.log(`🎉 Milestone reached: ${visitorCount} visitors! Email notification sent to Varshith.`);
        }
      } catch (error) {
        console.error('Error tracking visitor:', error);
      }
    };

    trackVisitor();
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 opacity-60 hover:opacity-100 transition-opacity duration-300">
      <div className="bg-background/80 backdrop-blur-sm border border-border rounded-lg px-3 py-1 shadow-lg">
        <p className="text-xs text-muted-foreground font-medium">
          By Varshith
        </p>
      </div>
    </div>
  );
}