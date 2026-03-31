"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/layout/header";
import HeroSection from "@/components/sections/hero";
import ReelsSection from "@/components/sections/reels";
import ServicesSection from "@/components/sections/services";
import Footer from "@/components/layout/footer";
import InquiryForm from "@/components/inquiry-form";

function InquiryFormWithSearchParams({
  onOpenChange,
}: {
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedPlan = searchParams.get("plan");
  const isFormOpen = !!selectedPlan;

  const handleFormClose = (open: boolean) => {
    if (!open) {
      router.push("/", { scroll: false });
    }
    onOpenChange(open);
  };

  if (!selectedPlan) {
    return null;
  }

  return (
    <InquiryForm
      isOpen={isFormOpen}
      onOpenChange={handleFormClose}
      planName={selectedPlan}
    />
  );
}

export default function Home() {
  const router = useRouter();
  const [animationState, setAnimationState] = useState("typing");

  useEffect(() => {
    const revealDelay = 2500; // Start fading after typing + a small pause
    const animationDoneDelay = revealDelay + 1000; // Fade duration is 1000ms

    const revealTimer = setTimeout(() => {
      setAnimationState("revealing");
    }, revealDelay);

    const doneTimer = setTimeout(() => {
      setAnimationState("done");
    }, animationDoneDelay);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const handlePlanSelect = (planName: string) => {
    router.push(`/?plan=${encodeURIComponent(planName)}`, { scroll: false });
  };

  const handleSearchFormOpenChange = (open: boolean) => {
    if (!open) {
      router.push("/", { scroll: false });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection animationState={animationState} />
        <ReelsSection animationState={animationState} />
        <ServicesSection onPlanSelect={handlePlanSelect} />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <InquiryFormWithSearchParams
          onOpenChange={handleSearchFormOpenChange}
        />
      </Suspense>
    </div>
  );
}
