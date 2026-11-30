import { describe, expect, it } from "vitest";
import {
  LEVELS,
  OPERATIONS,
  generateQuestion,
  generateRound,
  makeChoices,
  questionKey,
  seededRng,
  starsFor,
} from "./questions";

const rng = seededRng(42);

describe("generateQuestion", () => {
  for (const level of LEVELS) {
    for (const op of OPERATIONS) {
      it(`${op} / ${level}: always correct, whole and not negative`, () => {
        for (let i = 0; i < 500; i++) {
          const q = generateQuestion(op, level, rng);
          const expected = {
            add: q.a + q.b,
            sub: q.a - q.b,
            mul: q.a * q.b,
            div: q.a / q.b,
          }[op];
          expect(q.answer).toBe(expected);
          expect(Number.isInteger(q.answer)).toBe(true);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.a).toBeGreaterThanOrEqual(0);
          expect(q.b).toBeGreaterThan(0);
        }
      });
    }
  }

  it("easy + and − stay within 10", () => {
    for (let i = 0; i < 500; i++) {
      const add = generateQuestion("add", "easy", rng);
      expect(add.answer).toBeLessThanOrEqual(10);
      const sub = generateQuestion("sub", "easy", rng);
      expect(sub.a).toBeLessThanOrEqual(10);
    }
  });

  it("hard + stays within 100", () => {
    for (let i = 0; i < 500; i++) {
      expect(generateQuestion("add", "hard", rng).answer).toBeLessThanOrEqual(100);
    }
  });
});

describe("generateRound", () => {
  it("returns 10 different questions", () => {
    const round = generateRound("mix", "medium", 10, rng);
    expect(round).toHaveLength(10);
    expect(new Set(round.map(questionKey)).size).toBe(10);
  });

  it("mix uses more than one operation", () => {
    const round = generateRound("mix", "hard", 10, seededRng(7));
    expect(new Set(round.map((q) => q.op)).size).toBeGreaterThan(1);
  });

  it("terminates even when few unique questions exist", () => {
    expect(generateRound("mul", "easy", 40, rng)).toHaveLength(40);
  });
});

describe("makeChoices", () => {
  it("has 4 unique non-negative choices including the answer", () => {
    for (const answer of [0, 1, 2, 7, 25, 144]) {
      const choices = makeChoices(answer, rng);
      expect(choices).toHaveLength(4);
      expect(new Set(choices).size).toBe(4);
      expect(choices).toContain(answer);
      expect(Math.min(...choices)).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("starsFor", () => {
  it("maps scores to stars", () => {
    expect(starsFor(10)).toBe(3);
    expect(starsFor(9)).toBe(3);
    expect(starsFor(6)).toBe(2);
    expect(starsFor(3)).toBe(1);
    expect(starsFor(0)).toBe(0);
  });
});
