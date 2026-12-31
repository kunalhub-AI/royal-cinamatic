"use client";

import { useState, useEffect, useRef } from "react";
import { Film, Instagram, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteData } from "@/siteData";
import { Reveal } from "@/components/ui/reveal";
import { useSound } from "@/components/sound-provider";

type ReelsSectionProps = {
  animationState: "typing" | "revealing" | "done";
  deferMedia?: boolean;
};

export default function ReelsSection({
  animationState,
  deferMedia = false,
}: ReelsSectionProps) {
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);
  const { playSound, setVideoAudioActive } = useSound();
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedSectionSweep = useRef(false);

  useEffect(() => {
    setVideoAudioActive(activeVideoId !== null);
    return () => setVideoAudioActive(false);
  }, [activeVideoId, setVideoAudioActive]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedSectionSweep.current) {
          hasPlayedSectionSweep.current = true;
          playSound("sectionSweep");
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [playSound]);

  return (
    <section
      ref={sectionRef}
      id="reels"
      className="relative border-b border-dashed border-white/10 bg-[#050505] py-20 md:py-28"
    >
      <div className="cinema-grid-bg pointer-events-none absolute inset-0 opacity-40" />

      <div className="container relative z-10">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
            Selected <span className="text-[#E11D2E]">Works</span>
          </p>
          <h2
            className={cn(
              "font-display text-5xl uppercase tracking-[0.02em] text-white transition-opacity duration-1000 sm:text-6xl md:text-7xl",
              animationState === "typing" ? "opacity-80" : "opacity-100"
            )}
          >
            Our Work
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">
            A collection of cinematic reels using local video previews from the
            ROYAL VISUALS &amp; ADS portfolio.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {siteData.portfolio.map((item, index) => {
            const isUnmuted = activeVideoId === item.id;
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <Reveal key={item.id} delay={index * 120}>
                <article
                  onMouseEnter={() => playSound("videoWhoosh")}
                  className="group flex h-full flex-col border border-white/10 bg-[#0a0a0a] transition-all duration-500 hover:border-[#E11D2E]/50 hover:shadow-[0_0_40px_rgba(225,29,46,0.12)]"
                >
                  {/* Editorial Top Bar */}
                  <div className="flex items-center justify-between border-b border-dashed border-white/10 px-5 py-3.5">
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-300">
                      <span className="text-[#E11D2E]">{indexLabel}</span>
                      <span className="text-neutral-600">/</span>
                      <span>{item.title}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[0, 1, 2, 3].map((dot) => (
                        <span
                          key={dot}
                          className={cn(
                            "h-1.5 w-1.5",
                            dot <= index
                              ? "bg-[#E11D2E]"
                              : "bg-white/15"
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Video Container */}
                  <div className="relative aspect-[9/16] overflow-hidden bg-black">
                    {!deferMedia && (
                      <video
                        src={item.video}
                        autoPlay
                        loop
                        muted={!isUnmuted}
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent" />

                    <button
                      type="button"
                      onClick={() => {
                        const nextId = isUnmuted ? null : item.id;
                        playSound("videoToggle", nextId ? 1 : 0);
                        setActiveVideoId(nextId);
                      }}
                      className="absolute bottom-4 left-4 inline-flex items-center gap-2 border border-white/20 bg-[#050505]/85 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E]"
                    >
                      {isUnmuted ? (
                        <Volume2 className="h-3.5 w-3.5" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5" />
                      )}
                      {isUnmuted ? "Unmuted" : "Mute"}
                    </button>

                    <span className="absolute bottom-4 right-4 border border-white/10 bg-[#050505]/80 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-300 backdrop-blur-sm">
                      {isUnmuted ? "Playing audio" : "Muted"}
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display text-2xl uppercase tracking-[0.04em] text-white">
                          {item.title}
                        </h3>
                        <Film className="h-4 w-4 text-[#E11D2E]" />
                      </div>
                      <p className="mt-3 text-sm leading-6 text-neutral-400">
                        Preview the cinematic style of ROYAL VISUALS &amp; ADS with
                        vertical reel-ready edits.
                      </p>
                    </div>

                    <div className="mt-6 border-t border-dashed border-white/10 pt-5">
                      <a
                        href={item.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSound("shutter")}
                        className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.03] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#E11D2E] hover:bg-[#E11D2E]"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        View on Instagram
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
