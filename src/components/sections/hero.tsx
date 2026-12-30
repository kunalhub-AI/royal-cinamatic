"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSound } from "@/components/sound-provider";

type HeroSectionProps = {
  animationState: "typing" | "revealing" | "done";
};

export default function HeroSection({ animationState }: HeroSectionProps) {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-banner");
  const { playSound } = useSound();

  useEffect(() => {
    if (animationState === "revealing") {
      playSound("heroWhoosh");
    }
  }, [animationState, playSound]);

  const handleScroll = () => {
    playSound("exploreCta");
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex min-h-[90svh] w-full items-center justify-center overflow-hidden border-b border-dashed border-white/10 bg-[#050505]">
      {/* Background Cinematic Image with High-Contrast Film Treatment */}
      {heroImage && (
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="animate-hero-zoom object-cover opacity-35 grayscale contrast-125"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        </div>
      )}

      {/* Architectural Dashed Grid Overlay */}
      <div className="cinema-grid-bg pointer-events-none absolute inset-0 z-10 opacity-70" />

      {/* Subtle Crimson Atmospheric Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[120px] sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            "radial-gradient(circle, rgba(225,29,46,0.65) 0%, rgba(120,10,20,0.2) 55%, transparent 75%)",
        }}
      />

      {/* Cinematic Vignette */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#050505]/70 via-[#050505]/40 to-[#050505]" />

      {/* Opening Curtain Fade */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-20 bg-[#050505] transition-opacity duration-1000",
          animationState === "typing" ? "opacity-90" : "opacity-0"
        )}
      />

      {/* Main Editorial Content */}
      <div className="container relative z-30 flex flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#E11D2E]" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-neutral-300">
            Film &amp; <span className="text-[#E11D2E]">Visual Studio</span>
          </p>
          <span className="h-[1px] w-8 bg-[#E11D2E]" />
        </div>

        <h1
          className={cn(
            "font-display mx-auto max-w-6xl text-5xl uppercase leading-[0.95] tracking-[0.02em] text-white sm:text-7xl md:text-8xl lg:text-[7.25rem]",
            "transition-all duration-1000 ease-out",
            animationState === "typing"
              ? "translate-y-4 opacity-90"
              : "translate-y-0 opacity-100"
          )}
        >
          ROYAL VISUALS &amp; ADS
        </h1>

        <div
          className={cn(
            "mt-8 flex flex-col items-center space-y-8 transition-all duration-1000 delay-200",
            animationState === "revealing" || animationState === "done"
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <p className="max-w-xl text-sm uppercase tracking-[0.24em] text-neutral-300 sm:text-base">
            Crafting Cinematic Stories That Resonate
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={handleScroll}
              className="group rounded-none bg-[#E11D2E] px-8 py-6 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-[0_0_30px_rgba(225,29,46,0.3)] transition-all duration-300 hover:bg-[#c81625] hover:shadow-[0_0_40px_rgba(225,29,46,0.45)]"
            >
              Explore Services
              <ArrowDown className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-500">
          Scroll
        </span>
        <div className="relative h-10 w-[1px] overflow-hidden bg-white/15">
          <div className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-[#E11D2E]" />
        </div>
      </div>
    </section>
  );
}
