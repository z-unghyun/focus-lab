import { Link, Navigate, useParams } from 'react-router-dom';
import { findArticle } from '../content/articles';

export function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? findArticle(slug) : undefined;

  if (!article) return <Navigate to="/guides" replace />;

  return (
    <article className="page readable article-page">
      <div className="page-heading">
        <p className="eyebrow">Focus Lab Guide</p>
        <h1>{article.title}</h1>
        <p>{article.summary}</p>
      </div>
      {article.sections.map((section) => (
        <section className="info-band" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <div className="button-row">
        <Link className="button-link" to="/guides">Back to guides</Link>
        <Link className="button-link primary" to="/">Play Focus Lab</Link>
      </div>
    </article>
  );
}
