import { useEffect, useState } from 'react';
import { GameFrame } from '../components/GameFrame';
import { ResultPanel } from '../components/ResultPanel';
import { createPatternDeck, isPair, patternSettings, type PatternCard } from '../games/pattern-scanner/logic';
import type { Difficulty } from '../games/types';
import { useLocalSetting } from '../hooks/useLocalSetting';

const iconMap: Record<string, string> = {
  spark: '✦',
  wave: '≋',
  bolt: '⌁',
  leaf: '⌇',
  moon: '◑',
  ring: '◎',
  plus: '✚',
  hex: '⬢',
  drop: '◈',
  star: '✶',
  grid: '▦',
  sun: '☼',
};

export function PatternScannerPage() {
  const [difficulty, setDifficulty] = useLocalSetting<Difficulty>('focuslab-pattern-difficulty', 'Easy');
  const [best, setBest] = useLocalSetting('focuslab-pattern-best', 0);
  const [deck, setDeck] = useState<PatternCard[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [ended, setEnded] = useState(false);

  function start() {
    setDeck(createPatternDeck(difficulty));
    setSelected([]);
    setMoves(0);
    setStartedAt(Date.now());
    setEnded(false);
  }

  function choose(card: PatternCard) {
    if (ended || card.matched || selected.includes(card.id) || selected.length === 2) return;
    const next = [...selected, card.id];
    setSelected(next);
    if (next.length === 2) {
      setMoves((count) => count + 1);
      const first = deck.find((item) => item.id === next[0]);
      const second = deck.find((item) => item.id === next[1]);
      if (first && second && isPair(first, second)) {
        const updated = deck.map((item) => (item.icon === first.icon ? { ...item, matched: true } : item));
        setDeck(updated);
        setSelected([]);
        if (updated.every((item) => item.matched)) {
          setEnded(true);
          setBest(best === 0 ? moves + 1 : Math.min(best, moves + 1));
        }
      } else {
        window.setTimeout(() => setSelected([]), 700);
      }
    }
  }

  useEffect(() => {
    setDeck([]);
    setEnded(false);
  }, [difficulty]);

  const elapsed = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0;

  return (
    <GameFrame
      title="Pattern Scanner"
      intro="Reveal two panels at a time and keep matching icons open until the board is clear."
      difficulty={difficulty}
      onDifficultyChange={setDifficulty}
      bestLabel={best ? `Best ${best} moves` : 'No best yet'}
    >
      <div className="game-surface">
        <div className="status-line" aria-live="polite">Moves {moves} · Found {deck.filter((card) => card.matched).length / 2} pairs</div>
        {deck.length ? (
          <div className="pattern-grid" style={{ gridTemplateColumns: `repeat(${patternSettings[difficulty].columns}, minmax(44px, 1fr))` }}>
            {deck.map((card) => {
              const open = card.matched || selected.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`pattern-card ${open ? 'open' : ''}`}
                  aria-label={open ? `${card.icon} card` : 'Hidden card'}
                  onClick={() => choose(card)}
                >
                  <span aria-hidden="true">{open ? iconMap[card.icon] : ''}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="empty-state">Start a shuffled board when ready.</p>
        )}
        <div className="button-row">
          <button type="button" className="primary" onClick={start}>{deck.length ? 'Restart' : 'Start'}</button>
        </div>
        {ended ? <ResultPanel stats={[`${moves} moves`, `${elapsed} seconds`, `${patternSettings[difficulty].pairs} pairs`]} onRestart={start} /> : null}
      </div>
    </GameFrame>
  );
}
