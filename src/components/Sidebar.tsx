"use client";

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Upload, 
  BarChart3, 
  Music, 
  User, 
  Settings,
  HelpCircle,
  LogOut
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Upload", href: "/upload", icon: Upload },
    { name: "Releases", href: "/releases", icon: Music },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings }
  ];

  return (
    <div className="flex flex-col h-full border-r bg-white">
      <div className="p-6">
        <h1 className="text-2xl font-bold">MusicDistro</h1>
        <p className="text-sm text-gray-500">Free Unlimited Distribution</p>
      </div>
      
      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link to={item.href}>
                <Button
                  variant={location.pathname === item.href ? "secondary" : "ghost"}
                  className="w-full justify-start"
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t">
        <ul className="space-y-1">
          <li>
            <Button variant="ghost" className="w-full justify-start">
              <HelpCircle className="mr-2 h-4 w-4" />
              Help Center
            </Button>
          </li>
          <li>
            <Button variant="ghost" className="w-full justify-start">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;