import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ImageUploadProps {
  onImageSelect: (file: File, preview: string) => void;
  isLoading?: boolean;
}

export default function ImageUpload({ onImageSelect, isLoading = false }: ImageUploadProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    if (!acceptedFormats.includes(file.type)) {
      return {
        valid: false,
        error: 'Please upload a JPG, PNG, or WEBP image',
      };
    }
    if (file.size > maxFileSize) {
      return {
        valid: false,
        error: 'File size must be less than 10MB',
      };
    }
    return { valid: true };
  };

  const handleFile = (file: File) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = e.target?.result as string;
      onImageSelect(file, preview);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card
      className={`w-full border-2 border-dashed transition-all duration-200 ${
        isDragActive
          ? 'border-accent bg-accent/5'
          : 'border-border hover:border-accent/50'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={!isLoading ? handleClick : undefined}
    >
      <div className="flex flex-col items-center justify-center px-6 py-12 md:py-16">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-accent/10">
            <span className="text-2xl font-bold text-accent">Image</span>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {isDragActive ? 'Drop your image here' : 'Upload your image'}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Drag and drop your image or click to browse
            </p>
          </div>

          <div className="pt-2">
            <p className="text-xs text-muted-foreground">
              Supported formats: JPG, PNG, WEBP (max 10MB)
            </p>
          </div>

          <Button
            onClick={handleClick}
            disabled={isLoading}
            className="mt-4"
            size="lg"
          >
            {isLoading ? 'Processing...' : 'Select Image'}
          </Button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleFileInput}
        className="hidden"
        disabled={isLoading}
      />
    </Card>
  );
}
