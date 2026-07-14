import { Link } from 'react-router-dom';

type Props = {
  title?: string;
  stats: string[];
  onRestart: () => void;
};

export function ResultPanel({ title = 'Round summary', stats, onRestart }: Props) {
  return (
    <section className="result-panel" aria-live="polite">
      <h2>{title}</h2>
      <div className="result-grid">
        {stats.map((stat) => (
          <span key={stat}>{stat}</span>
        ))}
      </div>
      <div className="button-row">
        <button type="button" className="primary" onClick={onRestart}>Play again</button>
        <Link className="button-link" to="/">Choose another game</Link>
      </div>
    </section>
  );
}
