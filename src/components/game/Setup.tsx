"use client";

import Image from "next/image";
import question from "@/assets/numbers/question.webp";
import type { PlayDictionary } from "@/i18n/dictionaries/en";
import { STICKERS, gameKey, setSound, useProgress } from "@/lib/progress";
import { LEVELS, MODES, type Level, type Mode } from "@/lib/questions";
import { OP_IMAGES } from "../op-images";
import { Stars } from "./Stars";

const MODE_STYLE: Record<Mode, string> = {
  add: "bg-sky-light ring-sky",
  sub: "bg-sun-light ring-sun",
  mul: "bg-coral-light ring-coral",
  div: "bg-grass-light ring-grass",
  mix: "bg-grape-light ring-grape",
};

const LEVEL_ICON: Record<Level, string> = { easy: "🐣", medium: "🐯", hard: "🚀" };

interface SetupProps {
  dict: PlayDictionary;
  mode: Mode;
  level: Level;
  onMode: (mode: Mode) => void;
  onLevel: (level: Level) => void;
  onStart: () => void;
}

export function Setup({ dict, mode, level, onMode, onLevel, onStart }: SetupProps) {
  const progress = useProgress();
  const unlocked = Object.entries(STICKERS).filter(([key]) => (progress.best[key] ?? 0) >= 3);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{dict.setupTitle}</h1>
        <button
          type="button"
          onClick={() => setSound(!progress.sound)}
          aria-pressed={progress.sound}
          aria-label={progress.sound ? dict.soundOff : dict.soundOn}
          title={dict.sound}
          className="grid size-14 place-items-center rounded-2xl bg-white text-2xl shadow-md"
        >
          <span aria-hidden>{progress.sound ? "🔊" : "🔇"}</span>
        </button>
      </div>

      <fieldset className="mt-8">
        <legend className="font-display text-2xl font-bold">{dict.chooseOperation}</legend>
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {MODES.map((m) => {
            const selected = m === mode;
            return (
              <label
                key={m}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-3xl p-3 transition-transform has-focus-visible:outline-4 has-focus-visible:outline-grape ${MODE_STYLE[m]} ${
                  selected ? "scale-105 shadow-lg ring-4" : "hover:-translate-y-1"
                }`}
              >
                <input
                  type="radio"
                  name="mode"
                  value={m}
                  checked={selected}
                  onChange={() => onMode(m)}
                  className="sr-only"
                />
                {m === "mix" ? (
                  <Image src={question} alt="" width={64} height={64} className="h-16 w-auto" />
                ) : (
                  <Image src={OP_IMAGES[m]} alt="" width={64} height={64} className="h-16 w-auto" />
                )}
                <span className="font-display text-xl font-bold">{dict.modes[m]}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="font-display text-2xl font-bold">{dict.chooseLevel}</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {LEVELS.map((l) => {
            const selected = l === level;
            const best = progress.best[gameKey(mode, l)] ?? 0;
            return (
              <label
                key={l}
                className={`flex cursor-pointer items-center gap-4 rounded-3xl bg-white p-4 shadow-md transition-transform has-focus-visible:outline-4 has-focus-visible:outline-grape ${
                  selected ? "scale-[1.03] ring-4 ring-sky" : "hover:-translate-y-1"
                }`}
              >
                <input
                  type="radio"
                  name="level"
                  value={l}
                  checked={selected}
                  onChange={() => onLevel(l)}
                  className="sr-only"
                />
                <span aria-hidden className="text-5xl">
                  {LEVEL_ICON[l]}
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-2xl font-bold">{dict.levels[l]}</span>
                  <span className="text-ink-soft">{dict.levelHints[l]}</span>
                  <Stars count={best} label={dict.stars} className="text-lg" />
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={onStart}
          className="btn-candy bg-coral px-12 py-6 text-3xl [--shade:var(--color-coral-dark)]"
        >
          {dict.start} <span aria-hidden>🚀</span>
        </button>
      </div>

      <section aria-labelledby="stickers-title" className="card mt-12 p-6">
        <h2 id="stickers-title" className="font-display text-2xl font-bold">
          {dict.stickersTitle} <span className="text-ink-soft">({unlocked.length}/{Object.keys(STICKERS).length})</span>
        </h2>
        {unlocked.length === 0 ? (
          <p className="mt-2 text-ink-soft">{dict.stickersEmpty}</p>
        ) : null}
        <ul className="mt-4 flex flex-wrap gap-2">
          {Object.entries(STICKERS).map(([key, emoji]) => {
            const has = (progress.best[key] ?? 0) >= 3;
            return (
              <li
                key={key}
                className={`grid size-12 place-items-center rounded-2xl text-3xl ${
                  has ? "bg-sun-light" : "bg-ink/5"
                }`}
              >
                {has ? (
                  <span role="img" aria-label={emoji}>
                    {emoji}
                  </span>
                ) : (
                  <span aria-hidden className="text-xl text-ink/25">
                    ?
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
