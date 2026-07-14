import { describe, expect, it } from 'vitest';
import { createRadarItems } from './focus-radar/logic';
import { extendSequence, isSequenceMatch } from './memory-reactor/logic';
import { createPatternDeck, isPair } from './pattern-scanner/logic';
import { createSignal, scoreSignal, summarizeSignals } from './signal-control/logic';

describe('Memory Reactor logic', () => {
  it('extends a sequence with a valid pad', () => {
    expect(extendSequence([1, 2], 4, () => 0.7)).toEqual([1, 2, 2]);
  });

  it('checks partial sequence input', () => {
    expect(isSequenceMatch([0, 2, 1], [0, 2])).toBe(true);
    expect(isSequenceMatch([0, 2, 1], [0, 1])).toBe(false);
  });
});

describe('Pattern Scanner logic', () => {
  it('creates paired shuffled cards for a difficulty', () => {
    const deck = createPatternDeck('Easy', () => 0.1);
    expect(deck).toHaveLength(6);
    expect(new Set(deck.map((card) => card.icon)).size).toBe(3);
  });

  it('recognizes matching pairs only when ids differ', () => {
    const first = { id: 'a', icon: 'spark', matched: false };
    expect(isPair(first, { id: 'b', icon: 'spark', matched: false })).toBe(true);
    expect(isPair(first, { id: 'a', icon: 'spark', matched: false })).toBe(false);
  });
});

describe('Signal Control logic', () => {
  it('scores go and stop signals', () => {
    const go = createSignal('Easy', () => 0);
    const stop = createSignal('Easy', () => 0.9);
    expect(scoreSignal(go, true)).toBe('hit');
    expect(scoreSignal(stop, true)).toBe('false-start');
  });

  it('summarizes signal results', () => {
    expect(summarizeSignals(['hit', 'miss', 'false-start'], [300, 500])).toEqual({
      hits: 1,
      misses: 1,
      falseStarts: 1,
      averageMs: 400,
    });
  });
});

describe('Focus Radar logic', () => {
  it('creates the requested target count', () => {
    const { targetIcon, items } = createRadarItems('Normal', () => 0.42);
    expect(items.filter((item) => item.target)).toHaveLength(6);
    expect(items.filter((item) => item.target).every((item) => item.icon === targetIcon)).toBe(true);
  });
});
