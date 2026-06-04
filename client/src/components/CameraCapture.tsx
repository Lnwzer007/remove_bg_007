import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

interface CameraCaptureProps {
  onCapture: (file: File, preview: string) => void;
  isLoading?: boolean;
}

export default function CameraCapture({ onCapture, isLoading = false }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to access camera';
      setError(message);
      console.error('Camera access error:', err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const context = canvasRef.current.getContext('2d');
    if (!context) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);

    canvasRef.current.toBlob((blob) => {
      if (!blob) return;

      const file = new File([blob], `camera-${Date.now()}.jpg`, { type: 'image/jpeg' });
      const preview = canvasRef.current!.toDataURL('image/jpeg');

      onCapture(file, preview);
      stopCamera();
    }, 'image/jpeg', 0.95);
  };

  if (!isCameraActive) {
    return (
      <Button
        onClick={startCamera}
        disabled={isLoading}
        variant="outline"
        className="w-full h-12 text-base font-medium"
      >
        Take Photo
      </Button>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button
          onClick={capturePhoto}
          disabled={isLoading}
          className="flex-1 h-12 text-base font-medium"
        >
          Capture
        </Button>
        <Button
          onClick={stopCamera}
          disabled={isLoading}
          variant="outline"
          className="flex-1 h-12 text-base font-medium"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}
