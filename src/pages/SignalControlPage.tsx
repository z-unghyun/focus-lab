import { useCallback, useEffect, useRef, useState } from 'react';
import { GameFrame } from '../components/GameFrame';
import { ResultPanel } from '../components/ResultPanel';
import { createSignal, scoreSignal, signalSettings, summarizeSignals, type Signal, type SignalResult } from '../games/signal-control/logic';
import type { Difficulty } from '../games/types';
import { useLocalSetting } from '../hooks/useLocalSetting';

export function SignalControlPage() {
  const [difficulty, setDifficulty] = useLocalSetting<Difficulty>('focuslab-signal-difficulty', 'Easy');
  const [best, setBest] = useLocalSetting('focuslab-signal-best', 0);
  const [signal, setSignal] = useState<Signal | null>(null);
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<SignalResult[]>([]);
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('Press start when ready.');
  const [running, setRunning] = useState(false);
  const shownAt = useRef(0);
  const handled = useRef(false);
  const settings = signalSettings[difficulty];

  function start() {
    setRound(0);
    setResults([]);
    setReactionTimes([]);
    setSignal(null);
    setFeedback('Get ready.');
    setRunning(true);
  }

  const nextSignal = useCallback((currentRound: number) => {
    if (currentRound >= settings.total) {
      setRunning(false);
      setSignal(null);
      return;
    }
    handled.current = false;
    const next = createSignal(difficulty);
    setSignal(next);
    shownAt.current = performance.now();
    setRound(currentRound + 1);
  }, [difficulty, settings.total]);

  const record = useCallback((pressed: boolean) => {
    if (!signal || handled.current || !running) return;
    handled.current = true;
    const result = scoreSignal(signal, pressed);
    setResults((items) => [...items, result]);
    if (pressed && signal.kind === 'go') setReactionTimes((items) => [...items, Math.round(performance.now() - shownAt.current)]);
    setFeedback(result === 'hit' ? 'Clean response' : result === 'correct-hold' ? 'Good hold' : result === 'miss' ? 'Missed target' : 'Pressed on hold');
    window.setTimeout(() => nextSignal(round), 380);
  }, [nextSignal, round, running, signal]);

  useEffect(() => {
    if (!running || signal) return;
    const delay = settings.minDelay + Math.random() * (settings.maxDelay - settings.minDelay);
    const timer = window.setTimeout(() => nextSignal(round), delay);
    return () => window.clearTimeout(timer);
  }, [nextSignal, running, signal, round, settings.minDelay, settings.maxDelay]);

  useEffect(() => {
    if (!running || !signal) return;
    const timer = window.setTimeout(() => record(false), settings.durationMs);
    return () => window.clearTimeout(timer);
  }, [record, running, settings.durationMs, signal]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        record(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [record]);

  const summary = summarizeSignals(results, reactionTimes);
  const accuracy = results.length ? Math.round(((summary.hits + results.filter((item) => item === 'correct-hold').length) / results.length) * 100) : 0;

  useEffect(() => {
    if (!running && results.length === settings.total) setBest(Math.max(best, accuracy));
  }, [running, results.length, settings.total, best, accuracy, setBest]);

  return (
    <GameFrame
      title="Signal Control"
      intro="Press for target signals and stay still for hold signals. Space and Enter also work."
      difficulty={difficulty}
      onDifficultyChange={setDifficulty}
      bestLabel={`Best accuracy ${best}%`}
    >
      <div className="game-surface">
        <div className="status-line" aria-live="polite">Round {round}/{settings.total} · {feedback}</div>
        <button type="button" className={`signal-stage ${signal?.kind ?? 'waiting'}`} onClick={() => record(true)} aria-label="Signal response button">
          <span aria-hidden="true">{signal?.shape ?? '•'}</span>
          <strong>{signal?.label ?? 'Waiting'}</strong>
        </button>
        <div className="button-row">
          <button type="button" className="primary" onClick={start}>{running ? 'Restart' : 'Start'}</button>
        </div>
        {!running && results.length === settings.total ? (
          <ResultPanel
            stats={[`Accuracy ${accuracy}%`, `Hits ${summary.hits}`, `Misses ${summary.misses}`, `False presses ${summary.falseStarts}`, `Avg response ${summary.averageMs} ms`]}
            onRestart={start}
          />
        ) : null}
      </div>
    </GameFrame>
  );
}
