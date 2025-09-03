import { GameSchema, type Game } from "./validation";
import { score } from "./scoring";

export function scoreBowling(input: unknown): number {
  const frames: Game = GameSchema.parse(input);
  return score(frames);
}

export { GameSchema, type Game };
