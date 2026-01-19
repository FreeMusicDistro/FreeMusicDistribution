"use client";

import React from "react";
import SignupForm from "@/components/SignupForm";
import { Card, CardContent } from "@/components/ui/card";
import { Music } from "lucide-react";
import { MadeWithDyad } from "@/components/made-with-dyad";

const SignupPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col">
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-primary p-3 rounded-full">
                <Music className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold">MusicDistro</h1>
            <p className="text-gray-600">Free Unlimited Music Distribution</p>
          </div>
          
          <SignupForm />
        </div>
      </div>
      
      <div className="py-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default SignupPage;