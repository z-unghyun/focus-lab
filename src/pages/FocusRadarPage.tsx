import { useEffect, useState } from 'react';
import { GameFrame } from '../components/GameFrame';
import { ResultPanel } from '../components/ResultPanel';
import { createRadarItems, radarSettings, type RadarItem } from '../games/focus-radar/logic';
import type { Difficulty } from '../games/types';
import { useLocalSetting } from '../hooks/useLocalSetting';

export function FocusRadarPage() {
  const [difficulty, setDifficulty] = useLocalSetting<Difficulty>('focuslab-radar-difficulty', 'Easy');
  const [best, setBest] = useLocalSetting('focuslab-radar-best', 0);
  const [targetIcon, setTargetIcon] = useState('●');
  const [items, setItems] = useState<RadarItem[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [misses, setMisses] = useState(0);
  const settings = radarSettings[difficulty];
  const found = items.filter((item) => item.target && item.found).length;

  function start() {
    const created = createRadarItems(difficulty);
    setTargetIcon(created.targetIcon);
    setItems(created.items);
    setSeconds(settings.seconds);
    setMisses(0);
    setRunning(true);
  }

  function choose(item: RadarItem) {
    if (!running || item.found) return;
    if (item.target) {
      const updated = items.map((candidate) => (candidate.id === item.id ? { ...candidate, found: true } : candidate));
      setItems(updated);
      const nextFound = updated.filter((candidate) => candidate.target && candidate.found).length;
      if (nextFound === settings.targets) {
        setRunning(false);
        setBest(Math.max(best, seconds * 10 - misses));
      }
    } else {
      setMisses((count) => count + 1);
    }
  }

  useEffect(() => {
    if (!running) return;
    if (seconds <= 0) {
      setRunning(false);
      return;
    }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [running, seconds]);

  return (
    <GameFrame
      title="Focus Radar"
      intro="Use the target marker at the top, then locate every matching marker in the field."
      difficulty={difficulty}
      onDifficultyChange={setDifficulty}
      bestLabel={`Best score ${best}`}
    >
      <div className="game-surface">
        <div className="radar-target">
          <span>Target</span>
          <strong aria-label={`Target icon ${targetIcon}`}>{targetIcon}</strong>
          <span>{seconds}s · {found}/{settings.targets}</span>
        </div>
        <div className="radar-field" role="group" aria-label="Focus radar search field">
          {items.length ? items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`radar-item ${item.found ? 'found' : ''}`}
              style={{ left: `${item.x}%`, top: `${item.y}%`, width: settings.size, height: settings.size }}
              aria-label={item.target ? 'Target marker' : 'Distractor marker'}
              onClick={() => choose(item)}
            >
              {item.icon}
            </button>
          )) : <p className="empty-state">Start the radar field when ready.</p>}
        </div>
        <div className="button-row">
          <button type="button" className="primary" onClick={start}>{running ? 'Restart' : 'Start'}</button>
        </div>
        {!running && items.length ? (
          <ResultPanel
            stats={[`Found ${found}/${settings.targets}`, `Miss clicks ${misses}`, `Time left ${seconds}s`, `Score ${Math.max(0, seconds * 10 - misses)}`]}
            onRestart={start}
          />
        ) : null}
      </div>
    </GameFrame>
  );
}
