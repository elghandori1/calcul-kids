"use client";

import { useSyncExternalStore } from "react";
import { LEVELS, MODES, type Level, type Mode } from "./questions";

/**
 * Progress saved in localStorage: best stars per game, stickers and sound.
 * Nothing leaves the device.
 */
export interface Progress {
  best: Partial<Record<string, number>>;
  sound: boolean;
}

const KEY = "calcul-kids:v1";
const EVENT = "calcul-kids:progress";
const EMPTY: Progress = { best: {}, sound: true };

/** One sticker per game (operation + level), won with 3 stars. */
export const STICKERS: Record<string, string> = Object.fromEntries(
  MODES.flatMap((mode, m) =>
    LEVELS.map((level, l) => [
      gameKey(mode, level),
      ["🐣", "🐯", "🚀", "🐼", "🦊", "🦄", "🐸", "🦁", "🐉", "🐝", "🐙", "🦖", "🐬", "🦉", "👑"][m * 3 + l],
    ]),
  ),
);

export function gameKey(mode: Mode, level: Level): string {
  return `${mode}-${level}`;
}

let cachedRaw: string | null | undefined;
let cachedValue: Progress = EMPTY;

function read(): Progress {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    // Storage can be blocked (private mode); play still works.
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    cachedValue = raw ? { ...EMPTY, ...(JSON.parse(raw) as Progress) } : EMPTY;
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function write(next: Progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** Saves a finished round. Returns the sticker if it was just unlocked. */
export function saveResult(mode: Mode, level: Level, stars: number): string | null {
  const current = read();
  const key = gameKey(mode, level);
  const previous = current.best[key] ?? 0;
  if (stars <= previous) return null;
  write({ ...current, best: { ...current.best, [key]: stars } });
  return stars === 3 && previous < 3 ? STICKERS[key] : null;
}

export function setSound(on: boolean) {
  write({ ...read(), sound: on });
}

export function isSoundOn(): boolean {
  return read().sound;
}
