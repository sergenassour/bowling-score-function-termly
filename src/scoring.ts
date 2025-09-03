import type { Game } from "./validation";

function nextRolls(frames: ReadonlyArray<ReadonlyArray<number>>, i: number, n: number): number[] {
  const rolls: number[] = [];
  for (let j = i + 1; j < frames.length && rolls.length < n; j++) {
    const frame = frames[j];
    if (!frame) break;
    for (const r of frame) {
      rolls.push(r);
      if (rolls.length === n) break;
    }
  }
  return rolls;
}

export function isStrike(frame: ReadonlyArray<number>): boolean {
  if (frame.length !== 1) return false;
  const [a] = frame as readonly [number];
  return a === 10;
}

export function isSpare(frame: ReadonlyArray<number>): boolean {
  if (frame.length !== 2) return false;
  const [a, b] = frame as readonly [number, number];
  return a + b === 10;
}

function sum(arr: ReadonlyArray<number>): number {
  let s = 0;
  for (const x of arr) s += x;
  return s;
}

export function score(frames: ReadonlyArray<ReadonlyArray<number>>): number {
  let total = 0;

  for (let i = 0; i < frames.length; i++) {
    const frame = frames[i]!;
    if (frames.length === 10 && i === 9) {
      total += sum(frame);
      continue;
    }

    if (isStrike(frame)) {
      total += 10 + sum(nextRolls(frames, i, 2));
      continue;
    }

    if (isSpare(frame)) {
      total += 10 + sum(nextRolls(frames, i, 1));
      continue;
    }

    total += sum(frame);
  }

  return total;
}
