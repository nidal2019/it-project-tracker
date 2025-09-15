import React, { useState } from 'react';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';

const HeroSection = () => {
  const { toast } = useToast();
  
  const handleLogin = () => {
    toast({
      title: "Login",
      description: "Login functionality will be available soon!",
    });
  };
  
  const handleRegister = () => {
    toast({
      title: "Registration", 
      description: "Registration functionality will be available soon!",
    });
  };
  return (
    <div className="relative h-[600px] bg-cover bg-center bg-no-repeat" 
         style={{
           backgroundImage: 'url(https://images.pexels.com/photos/4474036/pexels-photo-4474036.jpeg?auto=compress&cs=tinysrgb&w=1920)',
           backgroundPosition: 'center center'
         }}>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"></div>
      
      {/* KOSTAL Logo */}
      <div className="absolute top-8 left-8 z-20">
        <div className="text-4xl font-bold text-blue-600" style={{fontFamily: 'Arial, sans-serif', letterSpacing: '0.1em'}}>
          KOSTAL
        </div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-8 lg:px-16">
        <div className="max-w-2xl">
          {/* Main Title */}
          <h1 className="text-6xl lg:text-7xl font-normal text-slate-700 mb-12" 
              style={{fontFamily: 'Arial, sans-serif', fontWeight: '300'}}>
            Solar Portal
          </h1>
          
          {/* Action Buttons */}
          <div className="flex flex-col space-y-4 w-80">
            <Button 
              onClick={handleLogin}
              className="bg-slate-700 hover:bg-slate-800 text-white py-4 text-lg font-medium rounded-md transition-all duration-200 hover:scale-105"
              size="lg"
            >
              Einloggen
            </Button>
            
            <Button 
              onClick={handleRegister}
              variant="outline" 
              className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 py-4 text-lg font-medium rounded-md transition-all duration-200 hover:scale-105"
              size="lg"
            >
              Registrieren
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;