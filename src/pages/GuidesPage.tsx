import { Link } from 'react-router-dom';
import { articles } from '../content/articles';

export function GuidesPage() {
  return (
    <section className="page readable">
      <div className="page-heading">
        <p className="eyebrow">Guides</p>
        <h1>Focus Lab Guides</h1>
        <p>
          Practical notes for playing each Focus Lab activity, choosing difficulty, and understanding what the game
          summaries do and do not mean.
        </p>
      </div>
      <div className="article-list">
        {articles.map((article) => (
          <article className="info-band" key={article.slug}>
            <h2>{article.title}</h2>
            <p>{article.summary}</p>
            <Link className="button-link" to={`/guides/${article.slug}`}>Read guide</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
