import type { Difficulty } from '../types';
import { shuffle } from '../../utils/random';

export const patternSettings: Record<Difficulty, { pairs: number; columns: number }> = {
  Easy: { pairs: 3, columns: 3 },
  Normal: { pairs: 8, columns: 4 },
  Hard: { pairs: 12, columns: 6 },
};

const icons = ['spark', 'wave', 'bolt', 'leaf', 'moon', 'ring', 'plus', 'hex', 'drop', 'star', 'grid', 'sun'];

export type PatternCard = {
  id: string;
  icon: string;
  matched: boolean;
};

export function createPatternDeck(difficulty: Difficulty, random = Math.random): PatternCard[] {
  const selected = icons.slice(0, patternSettings[difficulty].pairs);
  return shuffle(
    selected.flatMap((icon, index) => [
      { id: `${icon}-a-${index}`, icon, matched: false },
      { id: `${icon}-b-${index}`, icon, matched: false },
    ]),
    random,
  );
}

export function isPair(first: PatternCard, second: PatternCard) {
  return first.id !== second.id && first.icon === second.icon;
}
