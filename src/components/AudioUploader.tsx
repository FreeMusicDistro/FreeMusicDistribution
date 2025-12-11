"use client";

import React, { useCallback } from "react";
import { Upload, FileAudio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface AudioUploaderProps {
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
}

const AudioUploader = ({ onFileUpload, isProcessing }: AudioUploaderProps) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      onFileUpload(file);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      onFileUpload(file);
    }
  }, [onFileUpload]);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileAudio className="h-6 w-6" />
          Upload Audio File
        </CardTitle>
        <CardDescription>
          Upload an audio file to separate vocals and instruments
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div 
          className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-primary"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => document.getElementById("audio-upload")?.click()}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-4 text-lg font-medium">
            Drag and drop your audio file here
          </p>
          <p className="mt-2 text-sm text-gray-500">
            or click to browse files
          </p>
          <p className="mt-2 text-xs text-gray-400">
            Supported formats: MP3, WAV, FLAC, OGG
          </p>
          <Button 
            className="mt-4" 
            disabled={isProcessing}
            variant="secondary"
          >
            {isProcessing ? "Processing..." : "Select File"}
          </Button>
          <input
            id="audio-upload"
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={handleFileChange}
            disabled={isProcessing}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default AudioUploader;