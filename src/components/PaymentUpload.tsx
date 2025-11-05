import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useUserStats } from '@/hooks/useUserStats';
import { PaymentRecord } from '@/types';
import { Upload, CheckCircle, XCircle, Loader2, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Tesseract from 'tesseract.js';

export function PaymentUpload() {
  const { addPayment, upgradeToPro } = useUserStats();
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<'success' | 'failed' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please upload an image file (PNG, JPG, etc.)",
          variant: "destructive"
        });
        return;
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 10MB",
          variant: "destructive"
        });
        return;
      }

      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
      setVerificationResult(null);
    }
  };

  const verifyPayment = async () => {
    if (!selectedFile || !previewUrl) return;

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      // Use Tesseract.js to extract text from the image
      const result = await Tesseract.recognize(previewUrl, 'eng', {
        logger: (m) => console.log(m)
      });

      const extractedText = result.data.text.toLowerCase();
      console.log('Extracted text:', extractedText);

      // Validation criteria
      const hasAmount = extractedText.includes('199') || extractedText.includes('₹199') || extractedText.includes('rs 199');
      const hasSuccess = extractedText.includes('success') || extractedText.includes('sent') || extractedText.includes('complete');
      const hasUpiId = extractedText.includes('7483767420') || extractedText.includes('pagadala') || extractedText.includes('varshith');
      const hasPaytm = extractedText.includes('paytm') || extractedText.includes('upi');

      // Check if payment is valid
      const isValid = hasAmount && hasSuccess && (hasUpiId || hasPaytm);

      if (isValid) {
        // Create payment record
        const payment: PaymentRecord = {
          id: Date.now().toString(),
          amount: 199,
          timestamp: Date.now(),
          status: 'verified',
          screenshotUrl: previewUrl,
          upiId: '7483767420@fam'
        };

        // Add payment and upgrade to pro
        addPayment(payment);
        
        // Set expiry to 1 year from now
        const oneYearFromNow = Date.now() + (365 * 24 * 60 * 60 * 1000);
        upgradeToPro(oneYearFromNow);

        setVerificationResult('success');
        toast({
          title: "Payment Verified! 🎉",
          description: "Welcome to ExamBuddy Pro! You now have unlimited access to all features.",
        });
      } else {
        setVerificationResult('failed');
        toast({
          title: "Verification Failed",
          description: "Could not verify payment details. Please ensure the screenshot shows: ₹199 payment to 7483767420@fam with success status.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('OCR Error:', error);
      setVerificationResult('failed');
      toast({
        title: "Verification Error",
        description: "Failed to process the image. Please try again with a clearer screenshot.",
        variant: "destructive"
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const resetUpload = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setVerificationResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Upload className="h-5 w-5 mr-2 text-primary" />
          Upload Payment Screenshot
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            <strong>Payment Details:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Amount: ₹199</li>
              <li>UPI ID: 7483767420@fam</li>
              <li>Name: Pagadala Lal Varshith</li>
            </ul>
            <p className="mt-2 text-sm">
              After making the payment, upload a screenshot showing the successful transaction.
            </p>
          </AlertDescription>
        </Alert>

        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
          {!previewUrl ? (
            <div>
              <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-4">
                Click to upload your payment screenshot
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="payment-upload"
              />
              <label htmlFor="payment-upload">
                <Button variant="outline" asChild>
                  <span>
                    <Upload className="h-4 w-4 mr-2" />
                    Choose File
                  </span>
                </Button>
              </label>
            </div>
          ) : (
            <div>
              <img
                src={previewUrl}
                alt="Payment screenshot preview"
                className="max-h-96 mx-auto rounded-lg shadow-md mb-4"
              />
              <div className="flex justify-center gap-2">
                <Button
                  onClick={verifyPayment}
                  disabled={isVerifying || verificationResult === 'success'}
                  className="min-w-[150px]"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : verificationResult === 'success' ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Verified
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Verify Payment
                    </>
                  )}
                </Button>
                {verificationResult !== 'success' && (
                  <Button variant="outline" onClick={resetUpload}>
                    Change Image
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {verificationResult === 'success' && (
          <Alert className="border-green-500 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <strong>Payment Verified Successfully!</strong>
              <p className="mt-1">
                You now have unlimited access to all ExamBuddy Pro features. Enjoy your learning journey!
              </p>
            </AlertDescription>
          </Alert>
        )}

        {verificationResult === 'failed' && (
          <Alert className="border-red-500 bg-red-50">
            <XCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Verification Failed</strong>
              <p className="mt-1">
                Please ensure your screenshot clearly shows:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                <li>Payment amount: ₹199</li>
                <li>Recipient UPI ID: 7483767420@fam</li>
                <li>Success/Completed status</li>
              </ul>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
