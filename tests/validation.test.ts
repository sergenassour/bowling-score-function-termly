import { describe, expect, test } from "bun:test";
import { scoreBowling } from "../src";
import { ZodError } from "zod";

describe("validation (focused edge cases)", () => {
  test("rejects > 10 frames", () => {
    const tooMany = new Array(11).fill([0, 0]);
    expect(() => scoreBowling(tooMany)).toThrow(ZodError);
  });

  test("rejects regular frame sum > 10", () => {
    expect(() => scoreBowling([[8, 5]])).toThrow(ZodError);
  });

  test("rejects single-roll non-strike in regular frame", () => {
    expect(() => scoreBowling([[7]])).toThrow(ZodError);
  });

  test("10th: strike requires two rolls", () => {
    const g = [...Array(9).fill([0, 0]), [10, 5]];
    expect(() => scoreBowling(g)).toThrow(ZodError);
  });

  test("10th: open must be two rolls with total < 10", () => {
    const g1 = [...Array(9).fill([0, 0]), [3, 7]];
    const g2 = [...Array(9).fill([0, 0]), [4, 5, 1]];
    expect(() => scoreBowling(g1)).toThrow(ZodError);
    expect(() => scoreBowling(g2)).toThrow(ZodError);
  });

  test("10th: if second isn't strike, second+third cannot exceed 10", () => {
    const g = [...Array(9).fill([0, 0]), [10, 6, 5]];
    expect(() => scoreBowling(g)).toThrow(ZodError);
  });
});
