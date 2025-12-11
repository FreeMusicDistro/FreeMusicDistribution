"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Play, Pause, Download, Music, Mic, Drum, Guitar } from "lucide-react";
import StemVisualizer from "@/components/StemVisualizer";

interface Stem {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  audioUrl: string;
}

const StemSeparator = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeStem, setActiveStem] = useState<string | null>(null);
  const [stems, setStems] = useState<Stem[]>([]);

  // Simulate stem separation process
  useEffect(() => {
    if (isProcessing) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsProcessing(false);
            // Generate mock stems when processing is complete
            setStems([
              {
                id: "vocals",
                name: "Vocals",
                icon: <Mic className="h-5 w-5" />,
                color: "#3b82f6",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
              },
              {
                id: "drums",
                name: "Drums",
                icon: <Drum className="h-5 w-5" />,
                color: "#ef4444",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
              },
              {
                id: "bass",
                name: "Bass",
                icon: <Guitar className="h-5 w-5" />,
                color: "#10b981",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
              },
              {
                id: "other",
                name: "Other Instruments",
                icon: <Music className="h-5 w-5" />,
                color: "#8b5cf6",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
              },
            ]);
            return 100;
          }
          return prev + 10;
        });
      }, 300);

      return () => clearInterval(interval);
    }
  }, [isProcessing]);

  const handleStartProcessing = () => {
    setIsProcessing(true);
    setProgress(0);
    setStems([]);
    setActiveStem(null);
  };

  const handlePlayStem = (stemId: string) => {
    setActiveStem(stemId);
  };

  const handleStopStem = () => {
    setActiveStem(null);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Stem Separation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {isProcessing && (
          <div className="space-y-4">
            <p className="text-center text-muted-foreground">
              Separating audio into stems...
            </p>
            <Progress value={progress} className="w-full" />
            <p className="text-center text-sm text-muted-foreground">
              {progress}% complete
            </p>
          </div>
        )}

        {!isProcessing && stems.length === 0 && (
          <div className="text-center py-8">
            <Music className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium">Ready to Separate</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Upload an audio file to begin separating it into individual stems
            </p>
            <Button 
              className="mt-4" 
              onClick={handleStartProcessing}
            >
              Start Processing
            </Button>
          </div>
        )}

        {stems.length > 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stems.map((stem) => (
                <StemVisualizer
                  key={stem.id}
                  stem={stem}
                  isPlaying={activeStem === stem.id}
                  onPlay={() => handlePlayStem(stem.id)}
                  onStop={handleStopStem}
                />
              ))}
            </div>
            
            <Separator />
            
            <div className="flex justify-center">
              <Button 
                onClick={handleStartProcessing}
                variant="secondary"
              >
                Process Another File
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StemSeparator;