"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-banner");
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

  useEffect(() => {
    if (animationState !== 'done') {
      document.body.style.overflowY = 'hidden';
    } else {
      document.body.style.overflowY = 'auto';
    }
    // Cleanup function to ensure scroll is restored if the component unmounts.
    return () => {
      document.body.style.overflowY = 'auto';
    };
  }, [animationState]);

  const handleScroll = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[80svh] w-full">
      {/* Background Image - always present but covered initially */}
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}

      {/* Black splash screen overlay - fades out */}
      <div
        className={cn(
          "absolute inset-0 z-30 bg-background transition-opacity duration-1000",
          animationState === "revealing" || animationState === "done" ? "opacity-0" : "opacity-100",
          animationState === "done" && "hidden"
        )}
      />
      
      {/* Final gradient overlay - fades in */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10 transition-opacity duration-1000",
        animationState === "revealing" || animationState === "done" ? "opacity-100" : "opacity-0"
      )} />

      {/* Centered Content */}
      <div className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center">
        <div className="relative space-y-6">
          <h1 
            className={cn(
              "font-headline text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl w-max mx-auto overflow-hidden whitespace-nowrap",
              animationState === 'typing' && "border-r-4 animate-typing-hero"
            )}
          >
            SK Cinematic
          </h1>
          <div className={cn(
            "space-y-6 transition-opacity duration-1000 delay-500",
            animationState === "revealing" || animationState === "done" ? "opacity-100" : "opacity-0",
          )}>
            <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
              Crafting Cinematic Stories That Resonate
            </p>
            <Button size="lg" onClick={handleScroll}>
              Explore Services
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
