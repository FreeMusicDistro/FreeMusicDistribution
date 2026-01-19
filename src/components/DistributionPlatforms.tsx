"use client";

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Globe, Music, Play, Radio } from "lucide-react";

interface Platform {
  id: string;
  name: string;
  icon: React.ReactNode;
  category: 'streaming' | 'store' | 'radio';
  selected: boolean;
}

const DistributionPlatforms = () => {
  const [platforms, setPlatforms] = useState<Platform[]>([
    // Streaming platforms
    { id: 'spotify', name: 'Spotify', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: true },
    { id: 'apple', name: 'Apple Music', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: true },
    { id: 'youtube', name: 'YouTube Music', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: true },
    { id: 'amazon', name: 'Amazon Music', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: true },
    { id: 'deezer', name: 'Deezer', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: true },
    { id: 'tidal', name: 'Tidal', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: false },
    { id: 'soundcloud', name: 'SoundCloud', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: true },
    { id: 'bandcamp', name: 'Bandcamp', icon: <Music className="h-4 w-4" />, category: 'streaming', selected: false },
    
    // Stores
    { id: 'itunes', name: 'iTunes Store', icon: <Play className="h-4 w-4" />, category: 'store', selected: true },
    { id: 'google', name: 'Google Play', icon: <Play className="h-4 w-4" />, category: 'store', selected: true },
    { id: 'amazon-store', name: 'Amazon Store', icon: <Play className="h-4 w-4" />, category: 'store', selected: false },
    
    // Radio
    { id: 'pandora', name: 'Pandora', icon: <Radio className="h-4 w-4" />, category: 'radio', selected: false },
    { id: 'iheart', name: 'iHeartRadio', icon: <Radio className="h-4 w-4" />, category: 'radio', selected: false },
  ]);

  const togglePlatform = (id: string) => {
    setPlatforms(platforms.map(platform => 
      platform.id === id ? { ...platform, selected: !platform.selected } : platform
    ));
  };

  const selectAll = (category: 'streaming' | 'store' | 'radio') => {
    setPlatforms(platforms.map(platform => 
      platform.category === category ? { ...platform, selected: true } : platform
    ));
  };

  const deselectAll = (category: 'streaming' | 'store' | 'radio') => {
    setPlatforms(platforms.map(platform => 
      platform.category === category ? { ...platform, selected: false } : platform
    ));
  };

  const selectedCount = platforms.filter(p => p.selected).length;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5" />
          Distribution Platforms
        </CardTitle>
        <CardDescription>
          Select where you want your music distributed
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium flex items-center gap-2">
              <Music className="h-4 w-4" />
              Streaming Platforms
            </h3>
            <div className="space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => selectAll('streaming')}
              >
                Select All
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => deselectAll('streaming')}
              >
                Deselect All
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {platforms
              .filter(p => p.category === 'streaming')
              .map(platform => (
                <div 
                  key={platform.id} 
                  className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Checkbox 
                    id={platform.id}
                    checked={platform.selected}
                    onCheckedChange={() => togglePlatform(platform.id)}
                  />
                  <label 
                    htmlFor={platform.id} 
                    className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {platform.icon}
                    {platform.name}
                  </label>
                </div>
              ))}
          </div>
        </div>
        
        <Separator />
        
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium flex items-center gap-2">
              <Play className="h-4 w-4" />
              Digital Stores
            </h3>
            <div className="space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => selectAll('store')}
              >
                Select All
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => deselectAll('store')}
              >
                Deselect All
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {platforms
              .filter(p => p.category === 'store')
              .map(platform => (
                <div 
                  key={platform.id} 
                  className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Checkbox 
                    id={platform.id}
                    checked={platform.selected}
                    onCheckedChange={() => togglePlatform(platform.id)}
                  />
                  <label 
                    htmlFor={platform.id} 
                    className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {platform.icon}
                    {platform.name}
                  </label>
                </div>
              ))}
          </div>
        </div>
        
        <Separator />
        
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium flex items-center gap-2">
              <Radio className="h-4 w-4" />
              Radio & Podcast
            </h3>
            <div className="space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => selectAll('radio')}
              >
                Select All
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => deselectAll('radio')}
              >
                Deselect All
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {platforms
              .filter(p => p.category === 'radio')
              .map(platform => (
                <div 
                  key={platform.id} 
                  className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Checkbox 
                    id={platform.id}
                    checked={platform.selected}
                    onCheckedChange={() => togglePlatform(platform.id)}
                  />
                  <label 
                    htmlFor={platform.id} 
                    className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {platform.icon}
                    {platform.name}
                  </label>
                </div>
              ))}
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm">
            <span className="font-medium">{selectedCount} platforms</span> selected for distribution. 
            Your music will be live on all selected platforms within 3-7 business days.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default DistributionPlatforms;