import { Link } from 'react-router-dom';

const games = [
  {
    to: '/memory-reactor',
    title: 'Memory Reactor',
    copy: 'Watch glowing lab pads, remember their order, and repeat the sequence.',
    meta: 'Sequence memory · 2-5 min',
  },
  {
    to: '/pattern-scanner',
    title: 'Pattern Scanner',
    copy: 'Flip cards, scan for matching symbols, and clear the board.',
    meta: 'Visual memory · 2-5 min',
  },
  {
    to: '/signal-control',
    title: 'Signal Control',
    copy: 'Respond to target signals and hold back on stop signals.',
    meta: 'Response timing · 1-3 min',
  },
  {
    to: '/focus-radar',
    title: 'Focus Radar',
    copy: 'Find every target symbol among shifting distractors before time runs out.',
    meta: 'Visual search · 2-4 min',
  },
];

export function HomePage() {
  return (
    <section className="page home">
      <div className="hero">
        <p className="eyebrow">Casual focus games</p>
        <h1>Focus Lab</h1>
        <p>
          Choose a compact lab activity for memory, pattern scanning, response control, or visual search. Each game
          runs instantly in the browser with no account or personal data collection.
        </p>
      </div>
      <div className="game-grid">
        {games.map((game) => (
          <article className="game-card" key={game.to}>
            <span className="card-glyph" aria-hidden="true">{game.title.slice(0, 2)}</span>
            <h2>{game.title}</h2>
            <p>{game.copy}</p>
            <p className="meta">{game.meta}</p>
            <Link className="button-link primary" to={game.to}>Play</Link>
          </article>
        ))}
      </div>
      <section className="content-preview">
        <div>
          <p className="eyebrow">Player notes</p>
          <h2>Read the Focus Lab guides</h2>
          <p>
            The guides explain how each game works, how difficulty changes the round, and why scores should be treated
            as game feedback rather than personal assessment.
          </p>
        </div>
        <Link className="button-link" to="/guides">Open guides</Link>
      </section>
      <p className="notice">
        Focus Lab is not a medical, diagnostic, or therapeutic service. Results are only game summaries and do not
        assess cognitive ability or health status.
      </p>
    </section>
  );
}
