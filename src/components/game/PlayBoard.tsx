"use client";

import type { PlayDictionary } from "@/i18n/dictionaries/en";
import { LIVES, RULES, SYMBOL, type Level } from "@/lib/questions";
import type { Round, RoundQuestion } from "./Game";

interface PlayBoardProps {
  dict: PlayDictionary;
  level: Level;
  round: Round;
  onDigit: (digit: string) => void;
  onErase: () => void;
  onSubmit: () => void;
  onChoice: (value: number) => void;
  onTimeout: () => void;
  onQuit: () => void;
}

const CHOICE_COLORS = [
  "bg-sky [--shade:var(--color-sky-dark)]",
  "bg-sun text-ink! [--shade:var(--color-sun-dark)]",
  "bg-grape [--shade:var(--color-grape-dark)]",
  "bg-grass [--shade:var(--color-grass-dark)]",
];

export function PlayBoard({
  dict,
  level,
  round,
  onDigit,
  onErase,
  onSubmit,
  onChoice,
  onTimeout,
  onQuit,
}: PlayBoardProps) {
  const q = round.questions[round.index];
  const rules = RULES[level];
  const { feedback } = round;
  const locked = feedback !== null;

  const cardTone =
    feedback?.kind === "right"
      ? "bg-grass-light ring-4 ring-grass"
      : feedback
        ? "bg-coral-light ring-4 ring-coral animate-shake"
        : "bg-white";

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-6">
      {/* Status bar */}
      <div className="flex items-center justify-between gap-3">
        <p className="rounded-2xl bg-white px-3 py-2 font-display text-base font-bold whitespace-nowrap shadow-sm sm:px-4 sm:text-lg">
          {dict.question} {round.index + 1} {dict.of} {round.questions.length}
        </p>
        <p
          className="flex gap-1 text-3xl"
          role="img"
          aria-label={`${dict.lives}: ${round.lives}/${LIVES}`}
        >
          {Array.from({ length: LIVES }, (_, i) => (
            <span
              key={i}
              aria-hidden
              className={i < round.lives ? "" : "scale-75 opacity-30 grayscale transition"}
            >
              ❤️
            </span>
          ))}
        </p>
        <button
          type="button"
          onClick={onQuit}
          className="rounded-2xl bg-white px-4 py-2 font-bold text-ink-soft shadow-sm hover:text-coral"
        >
          {dict.quit}
        </button>
      </div>

      {/* Timer (pure CSS animation, restarts for each question) */}
      <div
        className="h-4 overflow-hidden rounded-full bg-ink/10"
        role="timer"
        aria-label={`${dict.timeLeft}: ${rules.seconds}s`}
      >
        <div
          key={round.index}
          className="h-full origin-left rounded-full"
          style={{
            animation: `countdown ${rules.seconds}s linear forwards`,
            animationPlayState: locked ? "paused" : "running",
          }}
          onAnimationEnd={onTimeout}
        />
      </div>

      {/* Question */}
      <section
        aria-label={dict.question}
        key={`q-${round.index}`}
        className={`card animate-pop p-6 text-center transition-colors ${cardTone}`}
      >
        <p className="font-display text-6xl font-extrabold tracking-wide sm:text-7xl">
          <span>{q.a}</span> <span className="text-coral">{SYMBOL[q.op]}</span> <span>{q.b}</span>{" "}
          <span className="text-ink-soft">=</span>{" "}
          <span className={locked ? "text-grass-dark" : "text-sky"}>
            {locked ? feedback.answer : rules.multipleChoice ? "?" : round.input || "?"}
          </span>
        </p>

        {level === "easy" && !locked ? <CountHelp q={q} label={dict.countHelp} /> : null}

        <p aria-live="assertive" className="mt-3 min-h-9 font-display text-2xl font-bold">
          {feedback?.kind === "right" ? (
            <span className="text-grass-dark">
              {feedback.praise} {round.streak >= 3 ? `🔥 ${round.streak} ${dict.streak}` : "🎉"}
            </span>
          ) : feedback ? (
            <span className="text-coral-dark">
              {feedback.kind === "timeout" ? dict.timeUp : dict.oops} {feedback.answer}
            </span>
          ) : null}
        </p>
      </section>

      {/* Answer input */}
      {rules.multipleChoice ? (
        <div className="grid grid-cols-2 gap-4">
          {q.choices.map((choice, i) => (
            <button
              key={choice}
              type="button"
              disabled={locked}
              onClick={() => onChoice(choice)}
              className={`btn-candy py-7 text-5xl ${CHOICE_COLORS[i]}`}
            >
              {choice}
            </button>
          ))}
        </div>
      ) : (
        <NumberPad dict={dict} disabled={locked} canSubmit={round.input !== ""} onDigit={onDigit} onErase={onErase} onSubmit={onSubmit} />
      )}
    </div>
  );
}

function NumberPad({
  dict,
  disabled,
  canSubmit,
  onDigit,
  onErase,
  onSubmit,
}: {
  dict: PlayDictionary;
  disabled: boolean;
  canSubmit: boolean;
  onDigit: (d: string) => void;
  onErase: () => void;
  onSubmit: () => void;
}) {
  const key = "btn-candy bg-white text-ink! py-4 text-4xl [--shade:rgb(35_48_74/0.15)]";
  return (
    <div role="group" aria-label={dict.yourAnswer} className="grid grid-cols-3 gap-3">
      {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
        <button key={d} type="button" disabled={disabled} onClick={() => onDigit(d)} className={key}>
          {d}
        </button>
      ))}
      <button
        type="button"
        disabled={disabled}
        onClick={onErase}
        aria-label={dict.erase}
        className="btn-candy bg-sun py-4 text-3xl text-ink [--shade:var(--color-sun-dark)]"
      >
        <span aria-hidden>⌫</span>
      </button>
      <button type="button" disabled={disabled} onClick={() => onDigit("0")} className={key}>
        0
      </button>
      <button
        type="button"
        disabled={disabled || !canSubmit}
        onClick={onSubmit}
        className="btn-candy bg-grass py-4 text-2xl [--shade:var(--color-grass-dark)]"
      >
        {dict.check} <span aria-hidden>✔</span>
      </button>
    </div>
  );
}

/** Pictures to count for young kids (easy level, small numbers). */
function CountHelp({ q, label }: { q: RoundQuestion; label: string }) {
  let content: React.ReactNode = null;

  if (q.op === "add" && q.a + q.b <= 10) {
    content = (
      <>
        <Items n={q.a} emoji="🍎" /> <span className="mx-2 font-bold text-coral">+</span> <Items n={q.b} emoji="🍏" />
      </>
    );
  } else if (q.op === "sub" && q.a <= 10) {
    content = (
      <span className="inline-flex flex-wrap justify-center gap-1">
        {Array.from({ length: q.a }, (_, i) => (
          <span key={i} className={i >= q.a - q.b ? "opacity-30 line-through decoration-coral decoration-4" : ""}>
            🍪
          </span>
        ))}
      </span>
    );
  } else if (q.op === "mul" && q.a * q.b <= 25) {
    content = (
      <span className="inline-flex flex-col items-center gap-1">
        {Array.from({ length: q.a }, (_, row) => (
          <Items key={row} n={q.b} emoji="⭐" />
        ))}
      </span>
    );
  }

  if (!content) return null;
  return (
    <div className="mt-4 rounded-2xl bg-cream p-3">
      <p className="text-sm font-bold text-ink-soft">{label}</p>
      <div aria-hidden className="mt-1 text-2xl leading-snug">
        {content}
      </div>
    </div>
  );
}

function Items({ n, emoji }: { n: number; emoji: string }) {
  return <span className="inline-flex gap-0.5">{Array.from({ length: n }, (_, i) => <span key={i}>{emoji}</span>)}</span>;
}
