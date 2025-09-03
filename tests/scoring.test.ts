import { describe, expect, test } from "bun:test";
import { scoreBowling } from "../src";
import { fixtures } from "./fixtures";

describe("scoring", () => {
  for (const [name, fx] of Object.entries(fixtures)) {
    test(`scores ${name}`, () => {
      expect(scoreBowling(fx.data)).toBe(fx.score);
    });
  }
});
