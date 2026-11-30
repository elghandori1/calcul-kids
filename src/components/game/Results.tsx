"use client";

import type { PlayDictionary } from "@/i18n/dictionaries/en";
import type { Result } from "./Game";
import { Stars } from "./Stars";

const CONFETTI_COLORS = ["#36b9e6", "#ffc531", "#ff6b6b", "#3fbf6a", "#8b5cf6"];

export function Results({
  dict,
  result,
  onAgain,
  onChange,
}: {
  dict: PlayDictionary;
  result: Result;
  onAgain: () => void;
  onChange: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-10 text-center">
      {result.stars >= 2 ? <Confetti /> : null}

      <div className="card animate-pop p-8">
        <Stars count={result.stars} label={dict.stars} className="text-6xl sm:text-7xl" />
        <h1 className="mt-4 font-display text-4xl font-extrabold">{dict.resultTitle[result.stars]}</h1>
        <p className="mt-4 text-xl">
          {dict.score}:{" "}
          <strong className="font-display text-3xl text-sky-dark">
            {result.correct} / {result.total}
          </strong>
        </p>

        {result.sticker ? (
          <div className="mt-6 animate-pop rounded-3xl bg-sun-light p-4">
            <p className="font-display text-xl font-bold">{dict.newSticker}</p>
            <p className="mt-1 text-7xl" role="img" aria-label={result.sticker}>
              {result.sticker}
            </p>
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onAgain}
            className="btn-candy bg-coral px-8 py-5 text-2xl [--shade:var(--color-coral-dark)]"
          >
            {dict.playAgain} <span aria-hidden>🔁</span>
          </button>
          <button
            type="button"
            onClick={onChange}
            className="btn-candy bg-sky px-8 py-5 text-2xl [--shade:var(--color-sky-dark)]"
          >
            {dict.changeGame}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Lightweight CSS confetti, hidden for users who prefer reduced motion. */
function Confetti() {
  return (
    <div aria-hidden className="motion-safe-only pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {Array.from({ length: 48 }, (_, i) => (
        <span
          key={i}
          className="absolute -top-4 block rounded-sm"
          style={{
            left: `${(i * 37) % 100}%`,
            width: 8 + (i % 3) * 4,
            height: 12 + (i % 4) * 3,
            backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            animation: `confetti-fall ${2.5 + (i % 5) * 0.4}s ${(i % 12) * 0.12}s ease-in forwards`,
          }}
        />
      ))}
    </div>
  );
}
