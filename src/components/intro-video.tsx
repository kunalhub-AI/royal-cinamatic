"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play } from "lucide-react";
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

  // Start playback smoothly once buffered (prevents stutter & double-play race)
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
    let unlockListenerAttached = false;

    const unlockAudio = () => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1;
        void videoRef.current.play().catch(() => {});
      }
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };

    const startPlayback = () => {
      if (started) return;
      started = true;

      // 1. Attempt unmuted playback with full original intro sound
      video.muted = false;
      video.volume = 1;
      const unmutedAttempt = video.play();

      if (unmutedAttempt !== undefined) {
        unmutedAttempt.catch(() => {
          // 2. Fallback to muted autoplay + instant unmute on first tap/click
          video.muted = true;
          const mutedAttempt = video.play();
          if (mutedAttempt !== undefined) {
            mutedAttempt
              .then(() => {
                unlockListenerAttached = true;
                window.addEventListener("pointerdown", unlockAudio, {
                  passive: true,
                });
                window.addEventListener("keydown", unlockAudio, {
                  passive: true,
                });
              })
              .catch(() => {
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
      if (unlockListenerAttached) {
        window.removeEventListener("pointerdown", unlockAudio);
        window.removeEventListener("keydown", unlockAudio);
      }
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
        setNeedsManualPlay(false);
      })
      .catch(() => {
        finishIntro();
      });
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
    </div>
  );
}
