"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Play, 
  Pause, 
  Download, 
  Eye,
  Calendar,
  BarChart3,
  DollarSign
} from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";

const ReleasesPage = () => {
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
    },
    {
      id: 4,
      title: "Ocean Waves",
      artist: "Coastal Sounds",
      date: "2023-03-18",
      status: "Distributed",
      platforms: 10,
      plays: "32.1K",
      revenue: "$645.80"
    },
    {
      id: 5,
      title: "Mountain High",
      artist: "Peak Performers",
      date: "2023-02-28",
      status: "Distributed",
      platforms: 7,
      plays: "18.7K",
      revenue: "$320.40"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Releases</h1>
            <p className="text-gray-600">Manage all your music releases</p>
          </div>
          <div className="flex space-x-2 mt-4 md:mt-0">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input placeholder="Search releases..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4" />
            </Button>
            <Button>
              <Play className="mr-2 h-4 w-4" /> New Release
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Releases</CardTitle>
            <CardDescription>Your complete release catalog</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {releases.map((release) => (
                <div key={release.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mr-4" />
                    <div>
                      <h3 className="font-medium">{release.title}</h3>
                      <p className="text-sm text-gray-500">{release.artist}</p>
                      <div className="flex items-center mt-1">
                        <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                        <span className="text-xs text-gray-500">{release.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <Badge variant={release.status === "Distributed" ? "default" : "secondary"}>
                      {release.status}
                    </Badge>
                    
                    <div className="flex items-center text-sm">
                      <Globe className="h-4 w-4 mr-1 text-gray-400" />
                      <span>{release.platforms} platforms</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <BarChart3 className="h-4 w-4 mr-1 text-gray-400" />
                      <span>{release.plays}</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                      <span>{release.revenue}</span>
                    </div>
                    
                    <div className="flex space-x-2">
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
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <div className="mt-8 flex justify-between items-center">
          <p className="text-sm text-gray-500">Showing 5 of 24 releases</p>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
        
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default ReleasesPage;