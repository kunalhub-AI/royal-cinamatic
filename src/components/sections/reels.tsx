"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Film, Instagram, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteData } from "@/siteData";

type ReelsSectionProps = {
  animationState: "typing" | "revealing" | "done";
};

export default function ReelsSection({ animationState }: ReelsSectionProps) {
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

  return (
    <section id="reels" className="py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2
            className={cn(
              "font-headline text-4xl font-bold md:text-5xl transition-colors duration-1000",
              animationState !== "done" ? "text-background" : "text-foreground"
            )}
          >
            Our Work
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A collection of cinematic reels using local video previews from the
            Royal VISUAL and ADS portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {siteData.portfolio.map((item) => {
            const isUnmuted = activeVideoId === item.id;

            return (
              <Card
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/70 transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <CardHeader className="p-0">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-t-3xl bg-black">
                    <video
                      src={item.video}
                      autoPlay
                      loop
                      muted={!isUnmuted}
                      playsInline
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideoId(isUnmuted ? null : item.id)
                      }
                      className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/90 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-cyan-300/40 hover:bg-slate-900"
                    >
                      {isUnmuted ? (
                        <Volume2 className="h-4 w-4" />
                      ) : (
                        <VolumeX className="h-4 w-4" />
                      )}
                      {isUnmuted ? "Unmuted" : "Mute"}
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <CardTitle className="font-headline text-lg text-white">
                      {item.title}
                    </CardTitle>
                    <Film className="h-5 w-5 text-cyan-300" />
                  </div>
                  <CardDescription className="mt-3 text-sm text-slate-400">
                    Preview the cinematic style of Royal VISUAL and ADS with vertical
                    reel-ready edits.
                  </CardDescription>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <a
                      href={item.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-cyan-100 transition hover:border-pink-500/40 hover:text-pink-400"
                    >
                      <Instagram className="h-4 w-4" />
                      View on Instagram
                    </a>
                    <span className="rounded-full bg-slate-900/70 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                      {isUnmuted ? "Playing audio" : "Muted"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
