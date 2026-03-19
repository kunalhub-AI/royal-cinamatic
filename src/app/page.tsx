"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/layout/header";
import HeroSection from "@/components/sections/hero";
import ReelsSection from "@/components/sections/reels";
import ServicesSection from "@/components/sections/services";
import Footer from "@/components/layout/footer";
import InquiryForm from "@/components/inquiry-form";

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedPlan = searchParams.get("plan");
  const isFormOpen = !!selectedPlan;

  const handlePlanSelect = (planName: string) => {
    router.push(`/?plan=${encodeURIComponent(planName)}`, { scroll: false });
  };

  const handleFormClose = (open: boolean) => {
    if (!open) {
      router.push("/", { scroll: false });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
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
