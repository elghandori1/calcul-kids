"use client";

import { useCallback, useEffect, useState } from "react";
import type { PlayDictionary } from "@/i18n/dictionaries/en";
import { saveResult } from "@/lib/progress";
import {
  LIVES,
  QUESTIONS_PER_ROUND,
  RULES,
  generateRound,
  makeChoices,
  starsFor,
  type Level,
  type Mode,
  type Question,
} from "@/lib/questions";
import { sounds } from "@/lib/sound";
import { PlayBoard } from "./PlayBoard";
import { Results } from "./Results";
import { Setup } from "./Setup";

export interface RoundQuestion extends Question {
  choices: number[];
}

export interface Feedback {
  kind: "right" | "wrong" | "timeout";
  answer: number;
  praise?: string;
}

export interface Round {
  questions: RoundQuestion[];
  index: number;
  lives: number;
  correct: number;
  streak: number;
  input: string;
  feedback: Feedback | null;
}

export interface Result {
  correct: number;
  total: number;
  stars: 0 | 1 | 2 | 3;
  sticker: string | null;
}

type Phase =
  | { name: "setup" }
  | { name: "playing"; round: Round }
  | { name: "done"; result: Result };

const MAX_DIGITS = 4;

export function Game({ dict }: { dict: PlayDictionary }) {
  const [mode, setMode] = useState<Mode>("add");
  const [level, setLevel] = useState<Level>("easy");
  const [phase, setPhase] = useState<Phase>({ name: "setup" });

  const start = useCallback(() => {
    const questions = generateRound(mode, level).map((q) => ({
      ...q,
      choices: makeChoices(q.answer),
    }));
    sounds.tap();
    setPhase({
      name: "playing",
      round: { questions, index: 0, lives: LIVES, correct: 0, streak: 0, input: "", feedback: null },
    });
    window.scrollTo({ top: 0 });
  }, [mode, level]);

  const round = phase.name === "playing" ? phase.round : null;

  const updateRound = useCallback((fn: (r: Round) => Round) => {
    setPhase((p) => (p.name === "playing" ? { ...p, round: fn(p.round) } : p));
  }, []);

  /** Checks an answer (or a timeout when value is null). */
  const answer = useCallback(
    (value: number | null) => {
      if (!round || round.feedback) return;
      const q = round.questions[round.index];
      const right = value === q.answer;
      if (right) sounds.right();
      else sounds.wrong();
      const praise = dict.praise[Math.floor(Math.random() * dict.praise.length)];
      updateRound((r) => ({
        ...r,
        lives: right ? r.lives : r.lives - 1,
        correct: right ? r.correct + 1 : r.correct,
        streak: right ? r.streak + 1 : 0,
        feedback: {
          kind: right ? "right" : value === null ? "timeout" : "wrong",
          answer: q.answer,
          praise: right ? praise : undefined,
        },
      }));
    },
    [round, dict.praise, updateRound],
  );

  // After showing feedback, go to the next question or to the results.
  useEffect(() => {
    if (!round?.feedback) return;
    const delay = round.feedback.kind === "right" ? 900 : 2000;
    const timer = window.setTimeout(() => {
      const isLast = round.index >= round.questions.length - 1;
      if (round.lives <= 0 || isLast) {
        const total = QUESTIONS_PER_ROUND;
        const stars = starsFor(round.correct, total);
        const sticker = saveResult(mode, level, stars);
        if (stars >= 2) sounds.win();
        setPhase({ name: "done", result: { correct: round.correct, total, stars, sticker } });
        window.scrollTo({ top: 0 });
      } else {
        updateRound((r) => ({ ...r, index: r.index + 1, input: "", feedback: null }));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [round, mode, level, updateRound]);

  const typeDigit = useCallback(
    (digit: string) => {
      sounds.tap();
      updateRound((r) =>
        r.feedback || r.input.length >= MAX_DIGITS
          ? r
          : { ...r, input: r.input === "0" ? digit : r.input + digit },
      );
    },
    [updateRound],
  );

  const erase = useCallback(() => {
    updateRound((r) => (r.feedback ? r : { ...r, input: r.input.slice(0, -1) }));
  }, [updateRound]);

  const submit = useCallback(() => {
    if (!round || round.input === "") return;
    answer(Number(round.input));
  }, [round, answer]);

  // Physical keyboard support for the number pad.
  useEffect(() => {
    if (!round || RULES[level].multipleChoice) return;
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[0-9]$/.test(e.key)) typeDigit(e.key);
      else if (e.key === "Backspace") erase();
      else if (e.key === "Enter") {
        e.preventDefault();
        submit();
      } else return;
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [round, level, typeDigit, erase, submit]);

  if (phase.name === "playing") {
    return (
      <PlayBoard
        dict={dict}
        level={level}
        round={phase.round}
        onDigit={typeDigit}
        onErase={erase}
        onSubmit={submit}
        onChoice={(n) => answer(n)}
        onTimeout={() => answer(null)}
        onQuit={() => setPhase({ name: "setup" })}
      />
    );
  }

  if (phase.name === "done") {
    return (
      <Results
        dict={dict}
        result={phase.result}
        onAgain={start}
        onChange={() => setPhase({ name: "setup" })}
      />
    );
  }

  return (
    <Setup
      dict={dict}
      mode={mode}
      level={level}
      onMode={setMode}
      onLevel={setLevel}
      onStart={start}
    />
  );
}
