/**
 * Pure game logic: no React, no browser APIs.
 * Everything takes an optional random generator so it can be tested.
 */

export type Operation = "add" | "sub" | "mul" | "div";
export type Mode = Operation | "mix";
export type Level = "easy" | "medium" | "hard";
export type Rng = () => number;

export const OPERATIONS: Operation[] = ["add", "sub", "mul", "div"];
export const MODES: Mode[] = [...OPERATIONS, "mix"];
export const LEVELS: Level[] = ["easy", "medium", "hard"];

export const SYMBOL: Record<Operation, string> = {
  add: "+",
  sub: "−",
  mul: "×",
  div: "÷",
};

export interface Question {
  a: number;
  b: number;
  op: Operation;
  answer: number;
}

export interface LevelRules {
  /** Seconds to answer one question. */
  seconds: number;
  /** Easy shows 4 big answer buttons instead of the number pad. */
  multipleChoice: boolean;
}

export const RULES: Record<Level, LevelRules> = {
  easy: { seconds: 20, multipleChoice: true },
  medium: { seconds: 15, multipleChoice: false },
  hard: { seconds: 12, multipleChoice: false },
};

export const QUESTIONS_PER_ROUND = 10;
export const LIVES = 3;

/** Integer in [min, max], both included. */
export function randInt(min: number, max: number, rng: Rng = Math.random): number {
  return min + Math.floor(rng() * (max - min + 1));
}

/** Small seeded generator (mulberry32), handy for tests. */
export function seededRng(seed: number): Rng {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Largest sum / starting number for + and − at each level. */
const MAX_TOTAL: Record<Level, number> = { easy: 10, medium: 20, hard: 100 };
/** Times tables used for × and ÷ at each level: [min factor, max factor]. */
const TABLES: Record<Level, [number, number]> = {
  easy: [1, 5],
  medium: [2, 10],
  hard: [2, 12],
};

export function generateQuestion(op: Operation, level: Level, rng: Rng = Math.random): Question {
  switch (op) {
    case "add": {
      const max = MAX_TOTAL[level];
      const min = level === "hard" ? 10 : 1;
      const a = randInt(min, max - min, rng);
      const b = randInt(min, max - a, rng);
      return { a, b, op, answer: a + b };
    }
    case "sub": {
      // The first number is always the biggest: never a negative answer.
      const max = MAX_TOTAL[level];
      const a = randInt(level === "hard" ? 20 : 2, max, rng);
      const b = randInt(1, a - 1, rng);
      return { a, b, op, answer: a - b };
    }
    case "mul": {
      const [lo, hi] = TABLES[level];
      const a = randInt(lo, hi, rng);
      const b = randInt(lo, hi, rng);
      return { a, b, op, answer: a * b };
    }
    case "div": {
      // Built backwards from a multiplication so the result is always exact.
      const [lo, hi] = TABLES[level];
      const b = randInt(Math.max(lo, 1), hi, rng);
      const answer = randInt(1, hi, rng);
      return { a: b * answer, b, op, answer };
    }
  }
}

export function questionKey(q: Question): string {
  return `${q.a}${q.op}${q.b}`;
}

/** A full round of questions with no duplicates (when the level allows it). */
export function generateRound(
  mode: Mode,
  level: Level,
  count: number = QUESTIONS_PER_ROUND,
  rng: Rng = Math.random,
): Question[] {
  const round: Question[] = [];
  const seen = new Set<string>();
  let tries = 0;
  while (round.length < count) {
    const op = mode === "mix" ? OPERATIONS[randInt(0, 3, rng)] : mode;
    const q = generateQuestion(op, level, rng);
    const key = questionKey(q);
    tries++;
    // After many tries, accept duplicates instead of looping forever.
    if (seen.has(key) && tries < count * 50) continue;
    seen.add(key);
    round.push(q);
  }
  return round;
}

/** Four different answer choices (one is right), never negative, shuffled. */
export function makeChoices(answer: number, rng: Rng = Math.random): number[] {
  const choices = new Set<number>([answer]);
  const spread = Math.max(3, Math.round(answer * 0.3));
  while (choices.size < 4) {
    const offset = randInt(1, spread, rng) * (rng() < 0.5 ? -1 : 1);
    const candidate = answer + offset;
    if (candidate >= 0) choices.add(candidate);
  }
  return shuffle([...choices], rng);
}

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** 0 to 3 stars from the number of right answers. */
export function starsFor(correct: number, total: number = QUESTIONS_PER_ROUND): 0 | 1 | 2 | 3 {
  const ratio = total === 0 ? 0 : correct / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.6) return 2;
  if (ratio >= 0.3) return 1;
  return 0;
}

export function isMode(value: unknown): value is Mode {
  return typeof value === "string" && (MODES as string[]).includes(value);
}

export function isLevel(value: unknown): value is Level {
  return typeof value === "string" && (LEVELS as string[]).includes(value);
}
