import { Card } from '@/components/ui/card';

interface ProcessingStatusProps {
  status: 'uploading' | 'processing' | 'complete';
  progress?: number;
}

export default function ProcessingStatus({
  status,
  progress = 0,
}: ProcessingStatusProps) {
  const statusMessages = {
    uploading: 'Uploading your image...',
    processing: 'Removing background...',
    complete: 'Complete',
  };

  const statusDescriptions = {
    uploading: 'Please wait while your image is being uploaded',
    processing: 'Using AI to remove the background from your image',
    complete: 'Your image is ready',
  };

  return (
    <Card className="w-full bg-card overflow-hidden">
      <div className="p-8 space-y-6">
        {/* Status Icon and Message */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative w-16 h-16">
            {status === 'complete' ? (
              <div className="w-full h-full rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-accent">Done</span>
              </div>
            ) : (
              <div className="w-full h-full rounded-full bg-accent/10 flex items-center justify-center">
                <div className="w-8 h-8 border-3 border-accent/20 border-t-accent rounded-full animate-spin" />
              </div>
            )}
          </div>

          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              {statusMessages[status]}
            </h3>
            <p className="text-sm text-muted-foreground">
              {statusDescriptions[status]}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        {status !== 'complete' && (
          <div className="space-y-2">
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              {Math.round(progress)}%
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
