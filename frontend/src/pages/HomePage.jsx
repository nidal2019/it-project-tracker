import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/toaster';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroSection />
      <StatsSection />
      <Footer />
      <Toaster />
    </div>
  );
};

export default HomePage;