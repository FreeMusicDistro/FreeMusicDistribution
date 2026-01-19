"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Upload, 
  Music, 
  Calendar,
  Globe,
  Info
} from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";

const UploadPage = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const handleUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Upload Release</h1>
            <p className="text-gray-600">Distribute your music to all platforms</p>
          </div>
          <Button variant="outline" className="mt-4 md:mt-0">
            <Info className="mr-2 h-4 w-4" /> Help Center
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Release Information</CardTitle>
                <CardDescription>Basic details about your release</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Release Title *</Label>
                  <Input id="title" placeholder="Enter release title" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="artist">Primary Artist *</Label>
                  <Input id="artist" placeholder="Enter primary artist name" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="genre">Genre *</Label>
                    <Input id="genre" placeholder="Select genre" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subgenre">Subgenre</Label>
                    <Input id="subgenre" placeholder="Select subgenre" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="releaseDate">Release Date *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="releaseDate" type="date" className="pl-10" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="language">Language *</Label>
                    <Input id="language" placeholder="Select language" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe your release" rows={4} />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="coverArt">Cover Art *</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-4 text-lg font-medium">Upload Cover Art</p>
                    <p className="mt-2 text-sm text-gray-500">
                      JPG, PNG at least 3000x3000 pixels
                    </p>
                    <Button variant="secondary" className="mt-4">
                      Choose File
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Audio Files</CardTitle>
                <CardDescription>Upload your audio tracks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer">
                  <Music className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-4 text-lg font-medium">Upload Audio Files</p>
                  <p className="mt-2 text-sm text-gray-500">
                    MP3, WAV, FLAC up to 100MB per file
                  </p>
                  <Button variant="secondary" className="mt-4">
                    Choose Files
                  </Button>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Track Information</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((track) => (
                      <div key={track} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 mr-4" />
                            <div>
                              <h4 className="font-medium">Track {track}</h4>
                              <p className="text-sm text-gray-500">0:00</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Remove
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                          <div className="space-y-2">
                            <Label>Title *</Label>
                            <Input placeholder="Track title" />
                          </div>
                          
                          <div className="space-y-2">
                            <Label>ISRC</Label>
                            <Input placeholder="ISRC code (optional)" />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                          <div className="space-y-2">
                            <Label>Primary Artist *</Label>
                            <Input placeholder="Artist name" />
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Featured Artists</Label>
                            <Input placeholder="Artist 1, Artist 2" />
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Genre</Label>
                            <Input placeholder="Track genre" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Distribution</CardTitle>
                <CardDescription>Select where to distribute your music</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Streaming Platforms</h3>
                  <div className="space-y-3">
                    {[
                      { name: "Spotify", checked: true },
                      { name: "Apple Music", checked: true },
                      { name: "YouTube Music", checked: true },
                      { name: "Amazon Music", checked: true },
                      { name: "Deezer", checked: true },
                      { name: "Tidal", checked: false },
                      { name: "SoundCloud", checked: true },
                      { name: "Bandcamp", checked: false }
                    ].map((platform) => (
                      <div key={platform.name} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8 mr-3" />
                          <span>{platform.name}</span>
                        </div>
                        <Checkbox defaultChecked={platform.checked} />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Storefronts</h3>
                  <div className="space-y-3">
                    {[
                      { name: "iTunes Store", checked: true },
                      { name: "Google Play", checked: true },
                      { name: "Amazon Store", checked: false }
                    ].map((store) => (
                      <div key={store.name} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8 mr-3" />
                          <span>{store.name}</span>
                        </div>
                        <Checkbox defaultChecked={store.checked} />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="w-full" onClick={handleUpload} disabled={isUploading}>
                    {isUploading ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                        Uploading... {uploadProgress}%
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4" /> Distribute Release
                      </>
                    )}
                  </Button>
                  
                  <p className="text-xs text-gray-500 mt-3 text-center">
                    By distributing, you agree to our terms and confirm you have all necessary rights.
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Release Schedule</CardTitle>
                <CardDescription>When your music will be live</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 text-blue-500 mr-2" />
                    <span>Global Release</span>
                  </div>
                  <span className="font-medium">Immediately</span>
                </div>
                
                <div className="mt-4 text-sm">
                  <p className="font-medium mb-2">Estimated Timeline:</p>
                  <ul className="space-y-1 text-gray-600">
                    <li className="flex">
                      <span className="w-24">Processing:</span>
                      <span>1-2 business days</span>
                    </li>
                    <li className="flex">
                      <span className="w-24">Distribution:</span>
                      <span>3-5 business days</span>
                    </li>
                    <li className="flex">
                      <span className="w-24">Live on Stores:</span>
                      <span>7-10 business days</span>
                    </li>
                  </ul>
                </div>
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