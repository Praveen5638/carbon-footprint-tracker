'use client';

import React, { useState, useRef } from 'react';
import { Upload, Camera, FileText } from 'lucide-react';

interface UploadZoneProps {
  onFileSelect: (base64: string, file: File) => void;
  type: 'image' | 'bill';
  previewUrl: string;
  onClear: () => void;
}

export default function UploadZone({ onFileSelect, type, previewUrl, onClear }: UploadZoneProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file) return;
    
    // Validate file type
    if (type === 'image' && !file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, JPEG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (reader.result) {
        onFileSelect(reader.result as string, file);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="w-full space-y-4">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
          isDragActive 
            ? 'border-primary-green bg-primary-green/5' 
            : 'border-card-border hover:border-primary-green/50 bg-brand-500/[0.02]'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleChange}
          accept={type === 'image' ? 'image/*' : 'image/*,application/pdf'}
          className="hidden"
        />

        {previewUrl ? (
          <div className="relative max-h-60 w-full flex items-center justify-center rounded-2xl overflow-hidden">
            <img src={previewUrl} alt="Upload Preview" className="max-h-60 object-contain rounded-2xl" />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-6">
            <div className="bg-primary-green/10 p-4 rounded-full text-primary-green">
              {type === 'image' ? <Camera className="h-6 w-6" /> : <FileText className="h-6 w-6" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-foreground">Drag & drop files or click to upload</h4>
              <span className="text-[10px] text-muted-gray block mt-1">
                Supports {type === 'image' ? 'PNG, JPG, WEBP' : 'PDF, PNG, JPG'} up to 5MB
              </span>
            </div>
          </div>
        )}
      </div>

      {previewUrl && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClear();
          }}
          className="w-full text-center text-xs text-danger-red hover:underline font-bold"
        >
          Remove and choose another file
        </button>
      )}
    </div>
  );
}
