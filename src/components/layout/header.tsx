"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Film, Volume2, VolumeX, SlidersHorizontal } from "lucide-react";
import { siteData } from "@/siteData";
import { useSound } from "@/components/sound-provider";

export default function Header() {
  const { enabled, volume, toggleSound, setVolume, playSound } = useSound();
  const [showVolumeMenu, setShowVolumeMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showVolumeMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowVolumeMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showVolumeMenu]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-dashed border-white/10 bg-[#050505]/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          onClick={() => playSound("navConfirm")}
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#E11D2E]/50 bg-[#E11D2E]/10 text-[#E11D2E] transition-colors group-hover:bg-[#E11D2E] group-hover:text-white">
            <Film className="h-4 w-4" />
          </span>
          <span className="font-display text-base uppercase tracking-[0.08em] text-white sm:text-xl">
            {siteData.brandName}
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6">
          <Link
            href="/#reels"
            onMouseEnter={() => playSound("navClick")}
            onClick={() => playSound("navConfirm")}
            className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:text-white md:inline-block"
          >
            Our Work
          </Link>
          <Link
            href="/#services"
            onMouseEnter={() => playSound("navClick")}
            onClick={() => playSound("navConfirm")}
            className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:text-white md:inline-block"
          >
            Services
          </Link>
          <Link
            href="/about"
            onMouseEnter={() => playSound("navClick")}
            onClick={() => playSound("navConfirm")}
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-300 transition-colors hover:text-[#E11D2E]"
          >
            About
          </Link>

          {/* Sound ON/OFF + Independent UI Volume Control */}
          <div ref={menuRef} className="relative flex items-center">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={enabled ? "Turn sound off" : "Turn sound on"}
              title={enabled ? "Sound ON" : "Sound OFF"}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                enabled
                  ? "border-[#E11D2E]/60 bg-[#E11D2E]/10 text-white hover:bg-[#E11D2E]/20"
                  : "border-white/15 bg-white/[0.03] text-neutral-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {enabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#E11D2E]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {enabled ? "Sound On" : "Sound Off"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowVolumeMenu((v) => !v)}
              aria-label="Adjust UI sound volume"
              title="Sound Volume"
              className="inline-flex items-center justify-center border border-l-0 border-white/15 bg-white/[0.03] p-2 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>

            {showVolumeMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 border border-white/15 bg-[#0a0a0a] p-4 shadow-2xl">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  <span>UI Volume</span>
                  <span className="text-white">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(e) => {
                    const next = Number(e.target.value) / 100;
                    setVolume(next);
                  }}
                  onMouseUp={() => playSound("navClick")}
                  onTouchEnd={() => playSound("navClick")}
                  aria-label="UI Sound Volume"
                  className="mt-3 h-1 w-full cursor-pointer appearance-none bg-white/15 accent-[#E11D2E]"
                />
                <p className="mt-2.5 text-[10px] text-neutral-500">
                  Independent from video playback audio.
                </p>
              </div>
            )}
          </div>

          <a
            href={siteData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound("contactNotify")}
            className="inline-flex items-center justify-center bg-[#E11D2E] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#c81625] sm:px-5 sm:py-2.5 sm:text-[11px]"
          >
            Talk to Us
          </a>
        </nav>
      </div>
    </header>
  );
}
