"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteData } from "@/siteData";

type IntroVideoProps = {
  onComplete: () => void;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const INTRO_VIDEO_SRC = `${basePath}/royal-intro-v3.mp4`;

export default function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<"playing" | "fading" | "done">("playing");
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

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
    }, 650);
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

  // Start playback smoothly once buffered, attempting unmuted sound first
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

    let started = false;

    const startPlayback = () => {
      if (started) return;
      started = true;

      // 1. Attempt unmuted playback with full old-intro sound
      video.muted = false;
      video.volume = 1;
      const unmutedAttempt = video.play();

      if (unmutedAttempt !== undefined) {
        unmutedAttempt
          .then(() => {
            setIsMuted(false);
          })
          .catch(() => {
            // 2. Browser blocked unmuted autoplay -> start muted and show Sound Off toggle
            video.muted = true;
            setIsMuted(true);
            const mutedAttempt = video.play();
            if (mutedAttempt !== undefined) {
              mutedAttempt.catch(() => {
                setNeedsManualPlay(true);
              });
            }
          });
      }
    };

    if (video.readyState >= 3) {
      startPlayback();
    } else {
      video.addEventListener("canplay", startPlayback, { once: true });
    }

    return () => {
      video.removeEventListener("canplay", startPlayback);
    };
  }, [finishIntro]);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    video
      .play()
      .then(() => {
        setIsMuted(false);
        setNeedsManualPlay(false);
      })
      .catch(() => {
        finishIntro();
      });
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    video.volume = 1;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
    }
  };

  const handleVideoTap = () => {
    const video = videoRef.current;
    if (!video || !isMuted) return;
    video.muted = false;
    video.volume = 1;
    setIsMuted(false);
    if (video.paused) {
      void video.play().catch(() => {});
    }
  };

  if (phase === "done") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${siteData.brandName} intro video`}
      onClick={handleVideoTap}
      className={cn(
        "fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#050505] transition-opacity duration-600 ease-out",
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      )}
    >
      <video
        ref={videoRef}
        src={INTRO_VIDEO_SRC}
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onEnded={finishIntro}
        onError={finishIntro}
        className="h-full w-full transform-gpu bg-[#050505] object-contain will-change-transform"
      />

      {/* Autoplay-blocked fallback Play Intro button */}
      {needsManualPlay && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-[#050505]/80 px-4 text-center">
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

      {/* Bottom-Right Sound ON/OFF Toggle (No Skip Intro) */}
      {!needsManualPlay && (
        <div className="absolute bottom-6 right-5 z-20 sm:bottom-8 sm:right-8">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isMuted ? "Turn intro sound on" : "Turn intro sound off"}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all duration-300",
              isMuted
                ? "border-[#E11D2E] bg-[#E11D2E] shadow-[0_0_25px_rgba(225,29,46,0.45)] hover:bg-[#c81625]"
                : "border-white/20 bg-black/70 hover:border-[#E11D2E] hover:bg-[#E11D2E]"
            )}
          >
            {isMuted ? (
              <>
                <VolumeX className="h-4 w-4" />
                <span>Sound Off · Tap for Sound</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4" />
                <span>Sound On</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
