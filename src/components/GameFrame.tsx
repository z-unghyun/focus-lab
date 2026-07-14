import type { ReactNode } from 'react';
import type { Difficulty } from '../games/types';

type Props = {
  title: string;
  intro: string;
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  bestLabel?: string;
  children: ReactNode;
};

const difficulties: Difficulty[] = ['Easy', 'Normal', 'Hard'];

export function GameFrame({ title, intro, difficulty, onDifficultyChange, bestLabel, children }: Props) {
  return (
    <section className="page game-page">
      <div className="page-heading">
        <p className="eyebrow">Focus Lab game</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="tool-row" aria-label="Game settings">
        <fieldset className="segmented">
          <legend>Difficulty</legend>
          {difficulties.map((level) => (
            <button
              key={level}
              className={difficulty === level ? 'selected' : ''}
              type="button"
              aria-pressed={difficulty === level}
              onClick={() => onDifficultyChange(level)}
            >
              {level}
            </button>
          ))}
        </fieldset>
        {bestLabel ? <div className="stat-pill" aria-live="polite">{bestLabel}</div> : null}
      </div>
      {children}
      <p className="notice">
        Focus Lab is a casual game suite inspired by concentration, memory, and response activities. It does not
        provide diagnosis, treatment, or health assessment, and game results do not evaluate cognitive ability or
        health status.
      </p>
    </section>
  );
}
