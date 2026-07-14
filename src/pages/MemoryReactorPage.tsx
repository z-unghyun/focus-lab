import { useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../components/GameFrame';
import { ResultPanel } from '../components/ResultPanel';
import { extendSequence, isSequenceMatch, memorySettings } from '../games/memory-reactor/logic';
import type { Difficulty } from '../games/types';
import { useLocalSetting } from '../hooks/useLocalSetting';

const colors = ['mint', 'cyan', 'violet', 'lime', 'amber', 'rose'];

export function MemoryReactorPage() {
  const [difficulty, setDifficulty] = useLocalSetting<Difficulty>('focuslab-memory-difficulty', 'Easy');
  const [best, setBest] = useLocalSetting('focuslab-memory-best', 0);
  const [sequence, setSequence] = useState<number[]>([]);
  const [input, setInput] = useState<number[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<'idle' | 'showing' | 'input' | 'ended'>('idle');
  const [sound, setSound] = useLocalSetting('focuslab-sound', false);
  const settings = memorySettings[difficulty];
  const pads = useMemo(() => Array.from({ length: settings.pads }, (_, index) => index), [settings.pads]);

  function start(nextDifficulty = difficulty) {
    const next = extendSequence([], memorySettings[nextDifficulty].pads);
    setSequence(next);
    setInput([]);
    setPhase('showing');
  }

  useEffect(() => {
    if (phase !== 'showing') return;
    const timers = sequence.map((pad, index) =>
      window.setTimeout(() => {
        setPlayingIndex(pad);
        window.setTimeout(() => setPlayingIndex(null), settings.playbackMs * 0.55);
      }, index * settings.playbackMs),
    );
    const done = window.setTimeout(() => setPhase('input'), sequence.length * settings.playbackMs + 120);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(done);
    };
  }, [phase, sequence, settings.playbackMs]);

  function pressPad(pad: number) {
    if (phase !== 'input') return;
    const nextInput = [...input, pad];
    setInput(nextInput);
    if (!isSequenceMatch(sequence, nextInput)) {
      setBest(Math.max(best, sequence.length - 1));
      setPhase('ended');
      return;
    }
    if (nextInput.length === sequence.length) {
      const next = extendSequence(sequence, settings.pads);
      setBest(Math.max(best, sequence.length));
      setInput([]);
      setSequence(next);
      window.setTimeout(() => setPhase('showing'), 520);
    }
  }

  return (
    <GameFrame
      title="Memory Reactor"
      intro="Remember the glowing pad sequence, then repeat it in the same order."
      difficulty={difficulty}
      onDifficultyChange={(level) => {
        setDifficulty(level);
        setPhase('idle');
      }}
      bestLabel={`Best stage ${best}`}
    >
      <div className="game-surface">
        <div className="status-line" aria-live="polite">
          Stage {sequence.length || 1} · {phase === 'showing' ? 'Watch the sequence' : phase === 'input' ? 'Your turn' : 'Ready'}
        </div>
        <div className={`memory-grid pads-${settings.pads}`}>
          {pads.map((pad) => (
            <button
              key={pad}
              type="button"
              className={`memory-pad ${colors[pad]} ${playingIndex === pad ? 'lit' : ''}`}
              aria-label={`Pad ${pad + 1}`}
              disabled={phase !== 'input'}
              onClick={() => pressPad(pad)}
            />
          ))}
        </div>
        <div className="button-row">
          <button type="button" className="primary" onClick={() => start()}>{phase === 'idle' ? 'Start' : 'Restart'}</button>
          <button type="button" onClick={() => setSound(!sound)} aria-pressed={sound}>{sound ? 'Sound on' : 'Sound off'}</button>
        </div>
        {phase === 'ended' ? (
          <ResultPanel stats={[`Reached stage ${Math.max(0, sequence.length - 1)}`, `Best stage ${Math.max(best, sequence.length - 1)}`]} onRestart={() => start()} />
        ) : null}
      </div>
    </GameFrame>
  );
}
