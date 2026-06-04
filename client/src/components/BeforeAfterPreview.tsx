import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface BeforeAfterPreviewProps {
  beforeImage: string;
  afterImage: string;
  onDownload: () => void;
  isDownloading?: boolean;
}

export default function BeforeAfterPreview({
  beforeImage,
  afterImage,
  onDownload,
  isDownloading = false,
}: BeforeAfterPreviewProps) {
  return (
    <div className="w-full space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-semibold text-foreground">
          Processing Complete
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Your image has been processed successfully
        </p>
      </div>

      {/* Before/After Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Before Image */}
        <Card className="overflow-hidden bg-card">
          <div className="space-y-3 p-4">
            <h3 className="text-sm font-medium text-foreground">Original</h3>
            <div className="relative bg-muted rounded-lg overflow-hidden aspect-square flex items-center justify-center">
              <img
                src={beforeImage}
                alt="Original image"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </Card>

        {/* After Image */}
        <Card className="overflow-hidden bg-card">
          <div className="space-y-3 p-4">
            <h3 className="text-sm font-medium text-foreground">
              Background Removed
            </h3>
            <div className="relative bg-gradient-to-br from-muted to-muted/50 rounded-lg overflow-hidden aspect-square flex items-center justify-center">
              {/* Checkerboard pattern for transparency */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc),
                                    linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc)`,
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 10px 10px',
                }}
              />
              <img
                src={afterImage}
                alt="Background removed"
                className="w-full h-full object-contain relative z-10"
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Download Button */}
      <div className="flex justify-center pt-4">
        <Button
          size="lg"
          onClick={onDownload}
          disabled={isDownloading}
          className="min-w-48"
        >
          {isDownloading ? 'Downloading...' : 'Download as PNG'}
        </Button>
      </div>

      {/* Info */}
      <div className="bg-muted/30 rounded-lg p-4 text-center">
        <p className="text-xs text-muted-foreground">
          Your image will be downloaded as a transparent PNG file
        </p>
      </div>
    </div>
  );
}
