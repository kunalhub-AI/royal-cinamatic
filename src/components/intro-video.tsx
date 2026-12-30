"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Volume2, VolumeX, FastForward } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteData } from "@/siteData";

type IntroVideoProps = {
  onComplete: () => void;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const INTRO_VIDEO_SRC = `${basePath}/royal-intro-v2.mp4`;

export default function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<"playing" | "fading" | "done">("playing");
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const finishIntro = useCallback(() => {
    setPhase((prev) => {
      if (prev !== "playing") return prev;
      onComplete();
      return "fading";
    });
  }, [onComplete]);

  // Remove overlay cleanly after fade-out completes
  useEffect(() => {
    if (phase !== "fading") return;
    const timer = setTimeout(() => {
      setPhase("done");
    }, 750);
    return () => clearTimeout(timer);
  }, [phase]);

  // Lock body scroll while intro overlay is active
  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Respect prefers-reduced-motion and attempt autoplay
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finishIntro();
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setNeedsManualPlay(true);
      });
    }
  }, [finishIntro]);

  // Allow Escape key to skip intro for accessibility
  useEffect(() => {
    if (phase !== "playing") return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, finishIntro]);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video
      .play()
      .then(() => {
        setNeedsManualPlay(false);
      })
      .catch(() => {
        finishIntro();
      });
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  if (phase === "done") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${siteData.brandName} intro video`}
      className={cn(
        "fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#050505] transition-opacity duration-700 ease-out",
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      )}
    >
      <video
        ref={videoRef}
        src={INTRO_VIDEO_SRC}
        autoPlay
        muted={isMuted}
        playsInline
        preload="auto"
        onEnded={finishIntro}
        onError={finishIntro}
        className="h-full w-full bg-[#050505] object-contain"
      />

      {/* Subtle dark vignette for legibility of corner controls */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      {/* Autoplay-blocked fallback Play Intro button */}
      {needsManualPlay && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-[#050505]/75 px-4 text-center backdrop-blur-sm">
          <p className="font-display text-3xl uppercase tracking-[0.06em] text-white sm:text-5xl">
            {siteData.brandName}
          </p>
          <button
            type="button"
            onClick={handleManualPlay}
            className="inline-flex items-center gap-3 bg-[#E11D2E] px-8 py-4 text-xs font-bold uppercase tracking-[0.24em] text-white shadow-[0_0_30px_rgba(225,29,46,0.4)] transition-all duration-300 hover:bg-[#c81625]"
          >
            <Play className="h-4 w-4 fill-current" />
            Play Intro
          </button>
        </div>
      )}

      {/* Top-Left Subtle Brand Watermark */}
      <div className="pointer-events-none absolute left-5 top-5 z-20 sm:left-8 sm:top-8">
        <span className="font-display text-sm uppercase tracking-[0.14em] text-white/75 sm:text-base">
          {siteData.brandName}
        </span>
      </div>

      {/* Bottom-Right Controls: Audio Toggle + Skip Intro */}
      <div className="absolute bottom-6 right-5 z-20 flex items-center gap-3 sm:bottom-8 sm:right-8">
        {!needsManualPlay && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
            className="inline-flex items-center gap-2 border border-white/20 bg-black/65 px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E]"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isMuted ? "Sound Off" : "Sound On"}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={finishIntro}
          aria-label="Skip intro video"
          className="inline-flex items-center gap-2 border border-white/25 bg-black/70 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#E11D2E] hover:bg-[#E11D2E]"
        >
          Skip Intro
          <FastForward className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
