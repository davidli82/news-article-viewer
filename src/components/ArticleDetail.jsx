import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ArticleDetail = ({ articles }) => {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));

  if (!article) {
    return (
      <div className="article-detail-page">
        <div className="container">
          <Link to="/" className="back-link">← Back to articles</Link>
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <h2>Article not found</h2>
            <p>The article you're looking for doesn't exist or has been removed.</p>
          </div>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(article.publicationDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="article-detail-page">
      <header className="site-header">
        <Link to="/" className="site-title-link">
          <h1 className="site-title">The Daily Brief</h1>
        </Link>
      </header>

      <main className="container">
        <Link to="/" className="back-link">← Back to articles</Link>

        <article className="article-detail">
          <p className="article-date detail-date">{formattedDate}</p>
          <h1 className="article-detail-title">{article.title}</h1>
          <div className="article-divider" />
          <div className="article-body">
            {article.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
};

export default ArticleDetail;
