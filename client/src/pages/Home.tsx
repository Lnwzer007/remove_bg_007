import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { getLoginUrl } from '@/const';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import ImageUpload from '@/components/ImageUpload';
import CameraCapture from '@/components/CameraCapture';
import BeforeAfterPreview from '@/components/BeforeAfterPreview';
import ProcessingStatus from '@/components/ProcessingStatus';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingTime, setProcessingTime] = useState(0);
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'camera' | null>(null);

  const removeBackgroundMutation = trpc.bgRemover.removeBackground.useMutation();

  const handleImageSelect = async (file: File, preview: string) => {
    setSelectedImage(preview);
    setProcessedImage(null);
    setUploadMethod('upload');

    const startTime = Date.now();
    setIsProcessing(true);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Data = e.target?.result as string;
        const base64String = base64Data.split(',')[1];

        try {
          const result = await removeBackgroundMutation.mutateAsync({
            imageData: base64String,
            fileName: file.name,
          });

          setProcessedImage(result.url);
          const elapsed = Math.round((Date.now() - startTime) / 1000);
          setProcessingTime(elapsed);
          toast.success(`Background removed in ${elapsed}s`);
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Processing failed';
          toast.error(message);
          setSelectedImage(null);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error processing image:', error);
      toast.error('Failed to process image');
      setSelectedImage(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!processedImage) return;

    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `bg-removed-${new Date().toISOString().split('T')[0]}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Image downloaded');
  };

  const handleReset = () => {
    setSelectedImage(null);
    setProcessedImage(null);
    setUploadMethod(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Remove Image Backgrounds
            </h1>
            <p className="text-muted-foreground text-base md:text-lg">
              Upload your image and our AI will instantly remove the background. Download your result as a transparent PNG.
            </p>
          </div>

          <a href={getLoginUrl()}>
            <Button size="lg" className="w-full">
              Sign In to Get Started
            </Button>
          </a>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">
              No account? Sign in with your email to get started for free.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Main Content */}
      <main className="flex-1 container py-6 md:py-12 px-4 md:px-6">
        {!selectedImage ? (
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center space-y-3">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Remove Image Backgrounds
              </h1>
              <p className="text-muted-foreground text-base md:text-lg">
                Upload your image and our AI will instantly remove the background. Download your result as a transparent PNG.
              </p>
            </div>

            {/* Upload Method Selection */}
            {!uploadMethod && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setUploadMethod('upload')}
                  className="p-4 border-2 border-dashed border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                >
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-accent">Upload</div>
                    <p className="text-sm text-muted-foreground">Choose from your device</p>
                  </div>
                </button>

                {typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia !== undefined && (
                  <button
                    onClick={() => setUploadMethod('camera')}
                    className="p-4 border-2 border-dashed border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                  >
                    <div className="text-center space-y-2">
                      <div className="text-2xl font-bold text-accent">Camera</div>
                      <p className="text-sm text-muted-foreground">Take a photo</p>
                    </div>
                  </button>
                )}
              </div>
            )}

            {/* Upload Component */}
            {uploadMethod === 'upload' && (
              <div className="space-y-4">
                <ImageUpload onImageSelect={handleImageSelect} isLoading={isProcessing} />
                <Button
                  onClick={() => setUploadMethod(null)}
                  variant="outline"
                  className="w-full"
                >
                  Back
                </Button>
              </div>
            )}

            {/* Camera Component */}
            {uploadMethod === 'camera' && (
              <div className="space-y-4">
                <CameraCapture onCapture={handleImageSelect} isLoading={isProcessing} />
                <Button
                  onClick={() => setUploadMethod(null)}
                  variant="outline"
                  className="w-full"
                >
                  Back
                </Button>
              </div>
            )}

            {/* Processing Status */}
            {isProcessing && <ProcessingStatus status="processing" progress={50} />}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Preview Section */}
            <div className="space-y-4">
              {isProcessing && <ProcessingStatus status="processing" progress={50} />}

              {processedImage && (
                <>
                  <BeforeAfterPreview 
                    beforeImage={selectedImage} 
                    afterImage={processedImage}
                    onDownload={handleDownload}
                  />

                  {processingTime > 0 && (
                    <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">
                        Processing completed in <span className="font-semibold text-foreground">{processingTime}s</span>
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Button
                      onClick={handleDownload}
                      size="lg"
                      className="w-full h-12 text-base font-medium"
                    >
                      Download PNG
                    </Button>
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      size="lg"
                      className="w-full h-12 text-base font-medium"
                    >
                      Process Another
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50 mt-auto">
        <div className="container py-6 md:py-8 px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-foreground transition-colors">About</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#privacy" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#terms" className="hover:text-foreground transition-colors">Terms</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-2">
              <h3 className="font-semibold text-foreground mb-3">About</h3>
              <p className="text-sm text-muted-foreground">
                Background Remover Pro - Powered by AI
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
            <p>Your images are processed securely and not stored after processing.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
