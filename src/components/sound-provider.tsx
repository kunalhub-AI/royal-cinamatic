"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { soundEngine, type SoundEffect } from "@/lib/sound-engine";

type SoundContextValue = {
  enabled: boolean;
  volume: number;
  introActive: boolean;
  toggleSound: () => void;
  setVolume: (value: number) => void;
  setIntroActive: (active: boolean) => void;
  setVideoAudioActive: (active: boolean) => void;
  playSound: (effect: SoundEffect, variant?: number) => void;
};

const STORAGE_ENABLED_KEY = "royal_visuals_sound_enabled";
const STORAGE_VOLUME_KEY = "royal_visuals_sound_volume";

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolumeState] = useState(0.6);
  const [introActive, setIntroActiveState] = useState(false);

  // Restore visitor's sound preferences from localStorage
  useEffect(() => {
    try {
      const savedEnabled = localStorage.getItem(STORAGE_ENABLED_KEY);
      if (savedEnabled !== null) {
        const parsed = savedEnabled === "true";
        setEnabled(parsed);
        soundEngine.setEnabled(parsed);
      }
      const savedVolume = localStorage.getItem(STORAGE_VOLUME_KEY);
      if (savedVolume !== null) {
        const parsedVol = Number(savedVolume);
        if (!Number.isNaN(parsedVol) && parsedVol >= 0 && parsedVol <= 1) {
          setVolumeState(parsedVol);
          soundEngine.setUiVolume(parsedVol);
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  // Unlock Web Audio ONLY after visitor interacts with the main website (never during intro)
  useEffect(() => {
    if (introActive) return;

    const unlock = () => {
      soundEngine.markUserInteracted();
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [introActive]);

  const setIntroActive = useCallback((active: boolean) => {
    setIntroActiveState(active);
    soundEngine.setIntroActive(active);
  }, []);

  const setVideoAudioActive = useCallback((active: boolean) => {
    soundEngine.setVideoAudioActive(active);
  }, []);

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      try {
        localStorage.setItem(STORAGE_ENABLED_KEY, String(next));
      } catch {
        // Ignore
      }
      if (next) {
        soundEngine.markUserInteracted();
        soundEngine.play("navConfirm");
      }
      return next;
    });
  }, []);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(1, value));
    setVolumeState(clamped);
    soundEngine.setUiVolume(clamped);
    try {
      localStorage.setItem(STORAGE_VOLUME_KEY, String(clamped));
    } catch {
      // Ignore
    }
  }, []);

  const playSound = useCallback((effect: SoundEffect, variant?: number) => {
    soundEngine.play(effect, variant);
  }, []);

  return (
    <SoundContext.Provider
      value={{
        enabled,
        volume,
        introActive,
        toggleSound,
        setVolume,
        setIntroActive,
        setVideoAudioActive,
        playSound,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return {
      enabled: false,
      volume: 0.6,
      introActive: false,
      toggleSound: () => {},
      setVolume: () => {},
      setIntroActive: () => {},
      setVideoAudioActive: () => {},
      playSound: () => {},
    };
  }
  return ctx;
}
