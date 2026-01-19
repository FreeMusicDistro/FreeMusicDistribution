"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, CheckCircle, Clock, Globe, Music } from "lucide-react";

interface ReleaseStatusProps {
  title: string;
  artist: string;
  releaseDate: string;
  status: 'processing' | 'distributed' | 'scheduled';
  platforms: number;
}

const ReleaseStatus = ({ title, artist, releaseDate, status, platforms }: ReleaseStatusProps) => {
  const getStatusInfo = () => {
    switch (status) {
      case 'processing':
        return {
          text: 'Processing',
          icon: <Clock className="h-4 w-4" />,
          color: 'bg-yellow-500',
          progress: 60
        };
      case 'distributed':
        return {
          text: 'Distributed',
          icon: <CheckCircle className="h-4 w-4" />,
          color: 'bg-green-500',
          progress: 100
        };
      case 'scheduled':
        return {
          text: 'Scheduled',
          icon: <Calendar className="h-4 w-4" />,
          color: 'bg-blue-500',
          progress: 0
        };
      default:
        return {
          text: 'Unknown',
          icon: <Clock className="h-4 w-4" />,
          color: 'bg-gray-500',
          progress: 0
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Music className="h-5 w-5" />
          Release Status
        </CardTitle>
        <CardDescription>
          Track the distribution of your release
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-lg">
          <div>
            <h3 className="font-medium text-lg">{title}</h3>
            <p className="text-sm text-gray-500">{artist}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${statusInfo.color}`}></div>
              {statusInfo.text}
            </Badge>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span className="text-sm">Release Date</span>
            </div>
            <span className="text-sm font-medium">{releaseDate}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-gray-500" />
              <span className="text-sm">Platforms</span>
            </div>
            <span className="text-sm font-medium">{platforms} selected</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{statusInfo.progress}%</span>
          </div>
          <Progress value={statusInfo.progress} />
        </div>
        
        <div className="text-sm text-gray-600">
          {status === 'processing' && (
            <p>Your release is being processed and will be distributed to all selected platforms within 3-7 business days.</p>
          )}
          {status === 'distributed' && (
            <p>Your release is now live on all selected platforms. You can view analytics in the dashboard.</p>
          )}
          {status === 'scheduled' && (
            <p>Your release is scheduled for distribution on {releaseDate}.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ReleaseStatus;