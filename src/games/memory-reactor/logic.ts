import type { Difficulty } from '../types';

export const memorySettings: Record<Difficulty, { pads: number; playbackMs: number }> = {
  Easy: { pads: 4, playbackMs: 760 },
  Normal: { pads: 4, playbackMs: 560 },
  Hard: { pads: 6, playbackMs: 430 },
};

export function extendSequence(previous: number[], padCount: number, random = Math.random) {
  return [...previous, Math.floor(random() * padCount)];
}

export function isSequenceMatch(sequence: number[], input: number[]) {
  return input.every((value, index) => sequence[index] === value);
}
