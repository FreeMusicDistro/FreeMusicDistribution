"use client";

import React, { useCallback, useState } from "react";
import { Upload, FileAudio, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { showSuccess, showError } from "@/utils/toast";

interface AudioUploaderProps {
  onUploadComplete: (file: File) => void;
}

const AudioUploader = ({ onUploadComplete }: AudioUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      processFile(file);
    } else if (file) {
      showError("Please upload a valid audio file (MP3, WAV, FLAC, etc.)");
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      processFile(file);
    } else if (file) {
      showError("Please upload a valid audio file (MP3, WAV, FLAC, etc.)");
    }
  }, []);

  const processFile = (file: File) => {
    setIsUploading(true);
    
    // Simulate file processing
    setTimeout(() => {
      setIsUploading(false);
      onUploadComplete(file);
      showSuccess(`"${file.name}" uploaded successfully!`);
    }, 1500);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileAudio className="h-6 w-6" />
          Upload Audio File
        </CardTitle>
        <CardDescription>
          Upload an audio file to distribute to streaming platforms
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div 
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-primary'}`}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => document.getElementById("audio-upload")?.click()}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-4 text-lg font-medium">
            {isDragging ? 'Drop your file here' : 'Drag and drop your audio file here'}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            or click to browse files
          </p>
          <p className="mt-2 text-xs text-gray-400">
            Supported formats: MP3, WAV, FLAC, OGG (Max 100MB)
          </p>
          
          <Button 
            className="mt-4" 
            disabled={isUploading}
            variant={isUploading ? "secondary" : "default"}
          >
            {isUploading ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                Processing...
              </>
            ) : (
              'Select File'
            )}
          </Button>
          
          <input 
            id="audio-upload" 
            type="file" 
            accept="audio/*" 
            className="hidden" 
            onChange={handleFileChange}
            disabled={isUploading}
          />
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>By uploading, you confirm you have the rights to distribute this music.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default AudioUploader;