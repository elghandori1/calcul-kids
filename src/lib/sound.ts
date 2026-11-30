"use client";

import { isSoundOn } from "./progress";

/** Tiny sound effects made with the Web Audio API: no audio files to download. */
let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === "undefined" || !isSoundOn()) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, duration: number, type: OscillatorType = "sine", volume = 0.18) {
  const audio = context();
  if (!audio) return;
  const t = audio.currentTime + start;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + duration + 0.05);
}

export const sounds = {
  tap() {
    tone(660, 0, 0.06, "triangle", 0.08);
  },
  right() {
    tone(660, 0, 0.12, "triangle");
    tone(990, 0.1, 0.2, "triangle");
  },
  wrong() {
    tone(220, 0, 0.18, "square", 0.08);
    tone(165, 0.15, 0.25, "square", 0.08);
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25, "triangle"));
  },
};
