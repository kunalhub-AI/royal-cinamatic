"use client";

export type SoundEffect =
  | "navClick"
  | "navConfirm"
  | "heroWhoosh"
  | "exploreCta"
  | "sectionSweep"
  | "shutter"
  | "videoWhoosh"
  | "videoToggle"
  | "serviceCard"
  | "creativeChime"
  | "orderSweep"
  | "packageConfirm"
  | "contactNotify"
  | "socialClick";

class CinemaSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private uiVolume = 0.6;
  private introActive = false;
  private userInteracted = false;
  private videoAudioActive = false;
  private lastPlayedAt = new Map<string, number>();

  // Ambient cinema pad nodes
  private ambientGain: GainNode | null = null;
  private ambientOscs: OscillatorNode[] = [];
  private ambientRunning = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Soft pink-ish filtered noise for velvety whooshes and shutters
    let b0 = 0,
      b1 = 0,
      b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.syncAmbient();
  }

  setUiVolume(volume: number) {
    this.uiVolume = Math.max(0, Math.min(1, volume));
    this.syncAmbient();
  }

  setIntroActive(active: boolean) {
    this.introActive = active;
    if (active) {
      this.stopAmbient();
    } else {
      this.syncAmbient();
    }
  }

  setVideoAudioActive(active: boolean) {
    this.videoAudioActive = active;
    this.syncAmbient();
  }

  markUserInteracted() {
    if (this.introActive) return;
    this.userInteracted = true;
    this.ensureContext();
    this.syncAmbient();
  }

  private canPlay(): boolean {
    if (!this.enabled || this.introActive || !this.userInteracted) return false;
    if (this.uiVolume <= 0.001) return false;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return false;
    }
    return true;
  }

  private syncAmbient() {
    if (
      !this.enabled ||
      this.introActive ||
      !this.userInteracted ||
      this.videoAudioActive ||
      this.uiVolume <= 0.001
    ) {
      this.fadeAmbient(0);
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (!this.ambientRunning) {
      this.startAmbient(ctx);
    }
    // Ultra-subtle cinematic room tone (scales softly with UI volume)
    this.fadeAmbient(0.022 * this.uiVolume);
  }

  private startAmbient(ctx: AudioContext) {
    try {
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, ctx.currentTime);

      master.connect(filter);
      filter.connect(ctx.destination);

      // Warm dark cinema fifth drone (A1 + E2)
      const freqs = [55, 82.41];
      const oscs = freqs.map((f) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(master);
        osc.start();
        return osc;
      });

      this.ambientGain = master;
      this.ambientOscs = oscs;
      this.ambientRunning = true;
    } catch {
      // Ignore if AudioContext cannot start yet
    }
  }

  private fadeAmbient(targetGain: number) {
    if (!this.ctx || !this.ambientGain) return;
    const now = this.ctx.currentTime;
    try {
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.setTargetAtTime(
        Math.max(0.0001, targetGain),
        now,
        0.35
      );
    } catch {
      // Ignore
    }
  }

  private stopAmbient() {
    this.fadeAmbient(0.0001);
  }

  play(effect: SoundEffect, variant = 0) {
    if (!this.canPlay()) return;

    const nowMs = Date.now();
    const cooldown =
      effect === "sectionSweep" || effect === "heroWhoosh" ? 800 : 95;
    const key = `${effect}`;
    const last = this.lastPlayedAt.get(key) ?? 0;
    if (nowMs - last < cooldown) return;
    this.lastPlayedAt.set(key, nowMs);

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const v = this.uiVolume;

    switch (effect) {
      case "navClick":
        this.tone(ctx, 720, 420, 0.04, 0.08 * v, "sine", now);
        break;

      case "navConfirm":
        this.tone(ctx, 523.25, 523.25, 0.11, 0.065 * v, "sine", now);
        this.tone(ctx, 783.99, 783.99, 0.16, 0.055 * v, "sine", now + 0.055);
        break;

      case "heroWhoosh":
        this.whoosh(ctx, 140, 720, 0.42, 0.16 * v, now);
        this.tone(ctx, 110, 82, 0.35, 0.05 * v, "sine", now);
        break;

      case "exploreCta":
        this.whoosh(ctx, 200, 900, 0.24, 0.12 * v, now);
        this.tone(ctx, 440, 659.25, 0.18, 0.07 * v, "triangle", now + 0.02);
        break;

      case "sectionSweep":
        this.whoosh(ctx, 120, 520, 0.34, 0.11 * v, now);
        break;

      case "shutter":
        // Authentic 2-stage mechanical camera shutter
        this.noiseBurst(ctx, 1800, 2.2, 0.032, 0.16 * v, now);
        this.noiseBurst(ctx, 1250, 2.0, 0.042, 0.13 * v, now + 0.038);
        this.tone(ctx, 190, 95, 0.03, 0.06 * v, "triangle", now);
        break;

      case "videoWhoosh":
        this.whoosh(ctx, 180, 820, 0.28, 0.13 * v, now);
        break;

      case "videoToggle":
        this.tone(
          ctx,
          variant ? 460 : 620,
          variant ? 620 : 420,
          0.09,
          0.075 * v,
          "sine",
          now
        );
        break;

      case "serviceCard": {
        const notes = [392.0, 440.0, 493.88, 523.25, 587.33];
        const freq = notes[variant % notes.length];
        this.tone(ctx, freq, freq * 1.01, 0.11, 0.055 * v, "sine", now);
        break;
      }

      case "creativeChime": {
        const notes = [587.33, 659.25, 783.99, 880.0];
        const base = notes[variant % notes.length];
        this.tone(ctx, base, base, 0.09, 0.05 * v, "triangle", now);
        this.tone(ctx, base * 1.5, base * 1.5, 0.13, 0.035 * v, "sine", now + 0.03);
        break;
      }

      case "orderSweep":
        this.whoosh(ctx, 240, 1100, 0.2, 0.11 * v, now);
        this.tone(ctx, 523.25, 659.25, 0.15, 0.06 * v, "sine", now + 0.03);
        break;

      case "packageConfirm":
        // Luxury cinema triad confirmation (D4 - A4 - D5)
        this.whoosh(ctx, 150, 760, 0.3, 0.12 * v, now);
        this.tone(ctx, 293.66, 293.66, 0.26, 0.06 * v, "sine", now);
        this.tone(ctx, 440.0, 440.0, 0.28, 0.06 * v, "sine", now + 0.05);
        this.tone(ctx, 587.33, 587.33, 0.34, 0.065 * v, "sine", now + 0.1);
        break;

      case "contactNotify":
        this.tone(ctx, 659.25, 659.25, 0.1, 0.06 * v, "sine", now);
        this.tone(ctx, 880.0, 880.0, 0.18, 0.055 * v, "sine", now + 0.07);
        break;

      case "socialClick":
        this.tone(ctx, 640, 500, 0.045, 0.065 * v, "sine", now);
        break;
    }
  }

  private tone(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    duration: number,
    peakGain: number,
    type: OscillatorType,
    startTime: number
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (startFreq !== endFreq) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        startTime + duration
      );
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private whoosh(
    ctx: AudioContext,
    startFreq: number,
    peakFreq: number,
    duration: number,
    peakGain: number,
    startTime: number
  ) {
    const source = ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(1.4, startTime);
    filter.frequency.setValueAtTime(startFreq, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      peakFreq,
      startTime + duration * 0.45
    );
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(60, startFreq * 0.9),
      startTime + duration
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(startTime);
    source.stop(startTime + duration + 0.05);
  }

  private noiseBurst(
    ctx: AudioContext,
    freq: number,
    q: number,
    duration: number,
    peakGain: number,
    startTime: number
  ) {
    const source = ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(startTime);
    source.stop(startTime + duration + 0.02);
  }
}

export const soundEngine = new CinemaSoundEngine();
