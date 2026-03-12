import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ArticleList = ({ articles }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="article-list-page">
      <header className="site-header">
        <h1 className="site-title">The Daily Brief</h1>
        <p className="site-tagline">Stay informed, stay ahead</p>
      </header>

      <main className="container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
            aria-label="Search articles"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📰</span>
            <h2>No articles found</h2>
            <p>{searchQuery ? `No results for "${searchQuery}". Try a different search.` : 'There are no articles to display at this time.'}</p>
          </div>
        ) : (
          <div className="article-grid">
            {filtered.map(article => (
              <Link to={`/article/${article.id}`} key={article.id} className="article-card">
                <div className="article-card-content">
                  <p className="article-date">{new Date(article.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <h2 className="article-title">{article.title}</h2>
                  <p className="article-summary">{article.summary}</p>
                  <span className="read-more">Read more →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ArticleList;
