"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  Upload, 
  Music, 
  Play, 
  Pause, 
  Download, 
  Eye, 
  BarChart3, 
  Globe,
  Calendar,
  DollarSign
} from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Dashboard = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState<number | null>(null);

  const togglePlay = (index: number) => {
    if (activeTrack === index) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveTrack(index);
      setIsPlaying(true);
    }
  };

  const releases = [
    {
      id: 1,
      title: "Summer Vibes",
      artist: "DJ Harmony",
      date: "2023-06-15",
      status: "Distributed",
      platforms: 8,
      plays: "12.4K",
      revenue: "$245.60"
    },
    {
      id: 2,
      title: "Midnight Dreams",
      artist: "Luna Echo",
      date: "2023-05-22",
      status: "Processing",
      platforms: 0,
      plays: "0",
      revenue: "$0.00"
    },
    {
      id: 3,
      title: "Urban Pulse",
      artist: "City Beats",
      date: "2023-04-10",
      status: "Distributed",
      platforms: 12,
      plays: "45.2K",
      revenue: "$892.30"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600">Welcome back, Artist Name</p>
          </div>
          <Button className="mt-4 md:mt-0">
            <Upload className="mr-2 h-4 w-4" /> Upload Release
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Releases</CardTitle>
              <Music className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+2 from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Plays</CardTitle>
              <Play className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.2M</div>
              <p className="text-xs text-muted-foreground">+18% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$4,289</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Platforms</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">Connected services</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Releases</CardTitle>
                <CardDescription>Your latest music releases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {releases.map((release) => (
                    <div key={release.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                        <div>
                          <h3 className="font-medium">{release.title}</h3>
                          <p className="text-sm text-gray-500">{release.artist}</p>
                          <div className="flex items-center mt-1">
                            <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="text-xs text-gray-500">{release.date}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Badge variant={release.status === "Distributed" ? "default" : "secondary"}>
                          {release.status}
                        </Badge>
                        <div className="text-right">
                          <div className="flex items-center">
                            <BarChart3 className="h-4 w-4 mr-1 text-gray-400" />
                            <span className="text-sm">{release.plays}</span>
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                            <span className="text-sm">{release.revenue}</span>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => togglePlay(release.id)}
                        >
                          {activeTrack === release.id && isPlaying ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Upload New Release</CardTitle>
                <CardDescription>Share your music with the world</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Release Title</Label>
                    <Input id="title" placeholder="Enter release title" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="artist">Artist Name</Label>
                    <Input id="artist" placeholder="Enter artist name" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="genre">Genre</Label>
                    <Input id="genre" placeholder="Select genre" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe your release" />
                  </div>
                  
                  <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer">
                    <Upload className="mx-auto h-8 w-8 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-600">
                      <span className="font-medium text-primary">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">MP3, WAV, FLAC up to 100MB</p>
                  </div>
                  
                  <Button className="w-full">
                    <Upload className="mr-2 h-4 w-4" /> Upload Release
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Connected Platforms</CardTitle>
                <CardDescription>Where your music is distributed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["Spotify", "Apple Music", "YouTube Music", "Amazon Music", "Deezer", "Tidal"].map((platform) => (
                    <div key={platform} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8 mr-3" />
                        <span>{platform}</span>
                      </div>
                      <Badge variant="secondary">Connected</Badge>
                    </div>
                  ))}
                  <Separator />
                  <Button variant="ghost" className="w-full">
                    Connect More Platforms
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>Your music performance across platforms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium">Performance Data</h3>
                  <p className="text-gray-500">Your performance charts will appear here once you have distributed releases</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Dashboard;