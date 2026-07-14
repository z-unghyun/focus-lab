import type { Difficulty } from '../types';
import { pick } from '../../utils/random';

export type SignalKind = 'go' | 'stop';
export type Signal = { id: string; kind: SignalKind; label: string; shape: string };
export type SignalResult = 'hit' | 'miss' | 'false-start' | 'correct-hold';

export const signalSettings: Record<Difficulty, { total: number; durationMs: number; minDelay: number; maxDelay: number }> = {
  Easy: { total: 18, durationMs: 1100, minDelay: 760, maxDelay: 1320 },
  Normal: { total: 24, durationMs: 850, minDelay: 520, maxDelay: 1120 },
  Hard: { total: 30, durationMs: 680, minDelay: 360, maxDelay: 920 },
};

const signals: Signal[] = [
  { id: 'core', kind: 'go', label: 'Pulse Core', shape: '◆' },
  { id: 'orbit', kind: 'go', label: 'Open Orbit', shape: '◎' },
  { id: 'barrier', kind: 'stop', label: 'Still Barrier', shape: '■' },
  { id: 'anchor', kind: 'stop', label: 'Quiet Anchor', shape: '▲' },
];

export function createSignal(difficulty: Difficulty, random = Math.random): Signal {
  const pool = difficulty === 'Easy' ? signals.filter((signal) => signal.id === 'core' || signal.id === 'barrier') : signals;
  return pick(pool, random);
}

export function scoreSignal(signal: Signal, pressed: boolean): SignalResult {
  if (signal.kind === 'go' && pressed) return 'hit';
  if (signal.kind === 'go' && !pressed) return 'miss';
  if (signal.kind === 'stop' && pressed) return 'false-start';
  return 'correct-hold';
}

export function summarizeSignals(results: SignalResult[], reactionTimes: number[]) {
  const hits = results.filter((result) => result === 'hit').length;
  const misses = results.filter((result) => result === 'miss').length;
  const falseStarts = results.filter((result) => result === 'false-start').length;
  const averageMs = reactionTimes.length
    ? Math.round(reactionTimes.reduce((sum, value) => sum + value, 0) / reactionTimes.length)
    : 0;
  return { hits, misses, falseStarts, averageMs };
}
