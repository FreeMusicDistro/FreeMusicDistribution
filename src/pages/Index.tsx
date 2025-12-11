"use client";

import React, { useState } from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import AudioUploader from "@/components/AudioUploader";
import StemSeparator from "@/components/StemSeparator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4">AI-Powered</Badge>
          <h1 className="text-4xl font-bold mb-4">Vocal Remover & Stem Separator</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Separate vocals, drums, bass, and other instruments from any audio file with AI
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {!uploadedFile ? (
            <AudioUploader 
              onFileUpload={handleFileUpload} 
              isProcessing={isProcessing} 
            />
          ) : (
            <StemSeparator />
          )}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>
                Our AI analyzes your audio and separates it into individual components
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">1</span>
                </div>
                <h3 className="font-medium mb-1">Upload</h3>
                <p className="text-sm text-muted-foreground">
                  Upload any audio file
                </p>
              </div>
              <div className="text-center p-4">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">2</span>
                </div>
                <h3 className="font-medium mb-1">Process</h3>
                <p className="text-sm text-muted-foreground">
                  AI separates the audio
                </p>
              </div>
              <div className="text-center p-4">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">3</span>
                </div>
                <h3 className="font-medium mb-1">Preview</h3>
                <p className="text-sm text-muted-foreground">
                  Listen to each stem
                </p>
              </div>
              <div className="text-center p-4">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">4</span>
                </div>
                <h3 className="font-medium mb-1">Download</h3>
                <p className="text-sm text-muted-foreground">
                  Get your separated tracks
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;