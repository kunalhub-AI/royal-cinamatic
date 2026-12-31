"use client";

import { useState, useEffect, Suspense, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/layout/header";
import HeroSection from "@/components/sections/hero";
import ReelsSection from "@/components/sections/reels";
import ServicesSection from "@/components/sections/services";
import InquiryForm from "@/components/inquiry-form";
import IntroVideo from "@/components/intro-video";
import { useSound } from "@/components/sound-provider";

let hasPlayedIntroInSession = false;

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
  const { setIntroActive } = useSound();
  const [shouldRenderIntro] = useState(() => !hasPlayedIntroInSession);
  const [introFinished, setIntroFinished] = useState(hasPlayedIntroInSession);
  const [animationState, setAnimationState] = useState<
    "typing" | "revealing" | "done"
  >(hasPlayedIntroInSession ? "done" : "typing");

  useEffect(() => {
    setIntroActive(!introFinished);
    return () => setIntroActive(false);
  }, [introFinished, setIntroActive]);

  const handleIntroComplete = useCallback(() => {
    hasPlayedIntroInSession = true;
    setIntroFinished(true);
    setIntroActive(false);
  }, [setIntroActive]);

  useEffect(() => {
    if (!introFinished) return;

    const revealDelay = 150;
    const animationDoneDelay = revealDelay + 900;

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
  }, [introFinished]);

  const handlePlanSelect = (planName: string) => {
    router.push(`/?plan=${encodeURIComponent(planName)}`, { scroll: false });
  };

  const handleSearchFormOpenChange = (open: boolean) => {
    if (!open) {
      router.push("/", { scroll: false });
    }
  };

  return (
    <>
      {shouldRenderIntro && (
        <IntroVideo onComplete={handleIntroComplete} />
      )}
      <div
        className={`flex min-h-screen flex-col transition-opacity duration-700 ${
          introFinished ? "opacity-100" : "opacity-0"
        }`}
      >
        <Header />
        <main className="flex-1">
          <HeroSection animationState={animationState} />
          <ReelsSection
            animationState={animationState}
            deferMedia={!introFinished}
          />
          <ServicesSection onPlanSelect={handlePlanSelect} />
        </main>
        <Suspense fallback={null}>
          <InquiryFormWithSearchParams
            onOpenChange={handleSearchFormOpenChange}
          />
        </Suspense>
      </div>
    </>
  );
}
