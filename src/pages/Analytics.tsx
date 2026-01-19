"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  Play, 
  Download, 
  Globe,
  Calendar,
  Filter,
  MoreHorizontal
} from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";

const AnalyticsPage = () => {
  const stats = [
    { title: "Total Streams", value: "1.2M", change: "+18%", icon: Play },
    { title: "Downloads", value: "45.2K", change: "+12%", icon: Download },
    { title: "Revenue", value: "$4,289", change: "+8%", icon: Globe },
    { title: "Active Listeners", value: "89.3K", change: "+5%", icon: BarChart3 }
  ];

  const topTracks = [
    { title: "Summer Vibes", artist: "DJ Harmony", streams: "245K", change: "+12%", revenue: "$420" },
    { title: "Midnight Dreams", artist: "Luna Echo", streams: "189K", change: "+8%", revenue: "$320" },
    { title: "Urban Pulse", artist: "City Beats", streams: "156K", change: "+5%", revenue: "$280" },
    { title: "Ocean Waves", artist: "Coastal Sounds", streams: "98K", change: "+3%", revenue: "$180" },
    { title: "Mountain High", artist: "Peak Performers", streams: "76K", change: "+2%", revenue: "$140" }
  ];

  const platforms = [
    { name: "Spotify", streams: "520K", revenue: "$1,240", color: "bg-green-500" },
    { name: "Apple Music", streams: "340K", revenue: "$980", color: "bg-pink-500" },
    { name: "YouTube Music", streams: "210K", revenue: "$620", color: "bg-red-500" },
    { name: "Amazon Music", streams: "89K", revenue: "$320", color: "bg-orange-500" },
    { name: "Deezer", streams: "45K", revenue: "$129", color: "bg-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-gray-600">Track your music performance across platforms</p>
          </div>
          <div className="flex space-x-2 mt-4 md:mt-0">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" /> Last 30 Days
            </Button>
            <Button variant="outline">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600 flex items-center">
                  {stat.change} from last period
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>Your streams and revenue over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="mx-auto h-16 w-16 text-gray-400" />
                    <h3 className="mt-4 text-lg font-medium">Performance Chart</h3>
                    <p className="text-gray-500 mt-2">
                      Your performance data will be displayed here once you have distributed releases
                    </p>
                    <Button className="mt-4">View Detailed Reports</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Top Performing Tracks</CardTitle>
                <CardDescription>Your most popular releases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topTracks.map((track, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 mr-4" />
                        <div>
                          <h3 className="font-medium">{track.title}</h3>
                          <p className="text-sm text-gray-500">{track.artist}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <div className="font-medium">{track.streams}</div>
                          <div className="text-sm text-green-600">{track.change}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{track.revenue}</div>
                          <div className="text-sm text-gray-500">Revenue</div>
                        </div>
                        <Button size="sm" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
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
                <CardTitle>Platform Performance</CardTitle>
                <CardDescription>Streams and revenue by platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {platforms.map((platform, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${platform.color} mr-3`}></div>
                        <span>{platform.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{platform.streams}</div>
                        <div className="text-sm text-gray-500">{platform.revenue}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t">
                  <h3 className="font-medium mb-3">Top Countries</h3>
                  <div className="space-y-3">
                    {[
                      { country: "United States", streams: "320K", percentage: "27%" },
                      { country: "United Kingdom", streams: "180K", percentage: "15%" },
                      { country: "Germany", streams: "120K", percentage: "10%" },
                      { country: "France", streams: "95K", percentage: "8%" },
                      { country: "Canada", streams: "78K", percentage: "7%" }
                    ].map((country, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span>{country.country}</span>
                        <div className="text-right">
                          <div className="font-medium">{country.streams}</div>
                          <div className="text-sm text-gray-500">{country.percentage}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest performance updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: "New streams", detail: "Summer Vibes reached 100K streams", time: "2 hours ago" },
                    { action: "Revenue earned", detail: "$245 from 3 platforms", time: "5 hours ago" },
                    { action: "New playlist", detail: "Summer Vibes added to 'Chill Vibes'", time: "1 day ago" },
                    { action: "Milestone", detail: "Midnight Dreams reached 50K streams", time: "2 days ago" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <Play className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.detail}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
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

export default AnalyticsPage;