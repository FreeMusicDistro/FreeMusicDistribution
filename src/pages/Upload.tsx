"use client";

import React, { useState } from "react";
import AudioUploader from "@/components/AudioUploader";
import DistributionPlatforms from "@/components/DistributionPlatforms";
import ReleaseForm from "@/components/ReleaseForm";
import ReleaseStatus from "@/components/ReleaseStatus";
import { Card, CardContent } from "@/components/ui/card";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useToast } from "@/hooks/use-toast";
import { showSuccess } from "@/utils/toast";

const UploadPage = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [releaseSubmitted, setReleaseSubmitted] = useState(false);
  const { toast } = useToast();

  const handleUploadComplete = (file: File) => {
    setAudioFile(file);
    setUploadComplete(true);
    showSuccess("File uploaded successfully! Now fill in the release details.");
  };

  const handleReleaseComplete = () => {
    setReleaseSubmitted(true);
    showSuccess("Release submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Upload Release</h1>
            <p className="text-gray-600">Distribute your music to all platforms</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {!uploadComplete ? (
              <AudioUploader onUploadComplete={handleUploadComplete} />
            ) : !releaseSubmitted ? (
              <ReleaseForm 
                audioFile={audioFile} 
                onReleaseComplete={handleReleaseComplete} 
              />
            ) : (
              <ReleaseStatus 
                title={audioFile?.name.split('.')[0] || "Untitled Release"}
                artist="Artist Name"
                releaseDate={new Date().toISOString().split('T')[0]}
                status="processing"
                platforms={12}
              />
            )}
            
            {uploadComplete && !releaseSubmitted && (
              <DistributionPlatforms />
            )}
          </div>
          
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-medium text-lg mb-4">Distribution Process</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold mr-3">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium">Upload Audio</h4>
                      <p className="text-sm text-gray-600">Upload your high-quality audio file</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 h-6 w-6 rounded-full ${uploadComplete ? 'bg-primary' : 'bg-gray-300'} flex items-center justify-center text-white text-xs font-bold mr-3`}>
                      2
                    </div>
                    <div>
                      <h4 className="font-medium">Add Metadata</h4>
                      <p className="text-sm text-gray-600">Enter release details and track information</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 h-6 w-6 rounded-full ${releaseSubmitted ? 'bg-primary' : 'bg-gray-300'} flex items-center justify-center text-white text-xs font-bold mr-3`}>
                      3
                    </div>
                    <div>
                      <h4 className="font-medium">Select Platforms</h4>
                      <p className="text-sm text-gray-600">Choose where to distribute your music</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 h-6 w-6 rounded-full ${releaseSubmitted ? 'bg-primary' : 'bg-gray-300'} flex items-center justify-center text-white text-xs font-bold mr-3`}>
                      4
                    </div>
                    <div>
                      <h4 className="font-medium">Go Live</h4>
                      <p className="text-sm text-gray-600">Your music will be live within 3-7 days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardContent className="p-6">
                <h3 className="font-medium text-lg mb-4">Distribution Tips</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 mr-2"></div>
                    <span>Use high-quality audio files (24-bit/48kHz or higher)</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 mr-2"></div>
                    <span>Ensure all metadata is accurate and complete</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 mr-2"></div>
                    <span>Choose release dates at least 2 weeks in advance</span>
                  </li>
                  <li className="flex items-start">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 mr-2"></div>
                    <span>Review platform selections carefully</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default UploadPage;