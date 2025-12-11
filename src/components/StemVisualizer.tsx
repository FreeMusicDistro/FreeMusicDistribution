"use client";

import React, { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Play, Pause } from "lucide-react";
import WaveSurfer from "wavesurfer.js";

interface StemVisualizerProps {
  stem: {
    name: string;
    color: string;
    audioUrl: string;
  };
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}

const StemVisualizer = ({ stem, isPlaying, onPlay, onStop }: StemVisualizerProps) => {
  const waveformRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);

  useEffect(() => {
    if (waveformRef.current && stem.audioUrl) {
      wavesurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: stem.color,
        progressColor: `${stem.color}80`,
        height: 80,
        barWidth: 2,
        responsive: true,
        normalize: true,
      });

      wavesurferRef.current.load(stem.audioUrl);

      return () => {
        wavesurferRef.current?.destroy();
      };
    }
  }, [stem.audioUrl, stem.color]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = stem.audioUrl;
    link.download = `${stem.name}.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium">{stem.name}</CardTitle>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            onClick={isPlaying ? onStop : onPlay}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleDownload}
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div ref={waveformRef} className="w-full" />
      </CardContent>
    </Card>
  );
};

export default StemVisualizer;