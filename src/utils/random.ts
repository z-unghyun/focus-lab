export function shuffle<T>(items: T[], random = Math.random): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}

export function pick<T>(items: T[], random = Math.random): T {
  return items[Math.floor(random() * items.length)];
}
