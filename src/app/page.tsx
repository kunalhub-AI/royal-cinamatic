"use client";

import { useState, useEffect } from "react";
import Header from "@/components/layout/header";
import HeroSection from "@/components/sections/hero";
import ReelsSection from "@/components/sections/reels";
import ServicesSection from "@/components/sections/services";
import Footer from "@/components/layout/footer";
import InquiryForm from "@/components/inquiry-form";
import SplashScreen from "@/components/splash-screen";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000); // Total duration for the splash screen

    return () => clearTimeout(timer);
  }, []);

  const handlePlanSelect = (planName: string) => {
    setSelectedPlan(planName);
    setIsFormOpen(true);
  };

  const handleFormClose = (open: boolean) => {
    if (!open) {
      setIsFormOpen(false);
      // Delay setting plan to null to avoid flicker during closing animation
      setTimeout(() => {
        setSelectedPlan(null);
      }, 300);
    } else {
      setIsFormOpen(true);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      {showSplash && <SplashScreen />}
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ReelsSection />
        <ServicesSection onPlanSelect={handlePlanSelect} />
      </main>
      <Footer />
      {selectedPlan && (
        <InquiryForm
          isOpen={isFormOpen}
          onOpenChange={handleFormClose}
          planName={selectedPlan}
        />
      )}
    </div>
  );
}
