"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Upload, Music } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { showSuccess, showError } from "@/utils/toast";

interface ReleaseFormProps {
  audioFile: File | null;
  onReleaseComplete: () => void;
}

const ReleaseForm = ({ audioFile, onReleaseComplete }: ReleaseFormProps) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    genre: '',
    releaseDate: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.artist || !formData.genre || !formData.releaseDate) {
      showError("Please fill in all required fields");
      return;
    }
    
    if (!audioFile) {
      showError("Please upload an audio file");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate submission process
    setTimeout(() => {
      setIsSubmitting(false);
      showSuccess("Release submitted successfully! Distribution will begin shortly.");
      onReleaseComplete();
    }, 2000);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Release Information</CardTitle>
        <CardDescription>
          Provide details about your release
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title">Release Title *</Label>
              <Input 
                id="title" 
                placeholder="Enter release title" 
                value={formData.title}
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="artist">Primary Artist *</Label>
              <Input 
                id="artist" 
                placeholder="Enter primary artist name" 
                value={formData.artist}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="genre">Genre *</Label>
              <Input 
                id="genre" 
                placeholder="Select genre" 
                value={formData.genre}
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="releaseDate">Release Date *</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="releaseDate" 
                  type="date" 
                  className="pl-10" 
                  value={formData.releaseDate}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              placeholder="Describe your release" 
              rows={4}
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Audio File</Label>
            <div className="border-2 border-dashed rounded-lg p-6 text-center">
              {audioFile ? (
                <div className="flex items-center justify-center gap-3">
                  <Music className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">{audioFile.name}</p>
                    <p className="text-sm text-gray-500">
                      {(audioFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Upload className="h-8 w-8 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">No file uploaded</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                  Submitting Release...
                </>
              ) : (
                'Distribute Release'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ReleaseForm;