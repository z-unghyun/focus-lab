import type { Difficulty } from '../types';
import { pick } from '../../utils/random';

export type RadarItem = {
  id: string;
  icon: string;
  target: boolean;
  x: number;
  y: number;
  found: boolean;
};

export const radarSettings: Record<Difficulty, { total: number; targets: number; seconds: number; size: number }> = {
  Easy: { total: 12, targets: 4, seconds: 35, size: 58 },
  Normal: { total: 22, targets: 6, seconds: 30, size: 48 },
  Hard: { total: 34, targets: 8, seconds: 24, size: 40 },
};

const symbols = ['●', '◆', '✦', '⬟', '▲', '✚', '◈', '⬢'];

export function createRadarItems(difficulty: Difficulty, random = Math.random): { targetIcon: string; items: RadarItem[] } {
  const settings = radarSettings[difficulty];
  const targetIcon = pick(symbols, random);
  const items: RadarItem[] = [];
  const occupied: Array<{ x: number; y: number }> = [];

  for (let index = 0; index < settings.total; index += 1) {
    const target = index < settings.targets;
    let x = 0;
    let y = 0;
    let attempts = 0;
    do {
      x = 6 + random() * 86;
      y = 8 + random() * 82;
      attempts += 1;
    } while (attempts < 80 && occupied.some((point) => Math.hypot(point.x - x, point.y - y) < 10));
    occupied.push({ x, y });
    items.push({
      id: `radar-${index}`,
      icon: target ? targetIcon : pick(symbols.filter((symbol) => symbol !== targetIcon), random),
      target,
      x,
      y,
      found: false,
    });
  }
  return { targetIcon, items };
}
