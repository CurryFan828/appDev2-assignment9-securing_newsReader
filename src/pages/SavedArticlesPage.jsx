import ArticleCard from '../components/ArticleCard';
import { useArticles } from '../context/ArticlesContext';

function SavedArticlesPage() {
  // ⚠️ SECURITY FIXED: Now using getUserSavedArticles() so each user sees only their own articles
  const { getUserSavedArticles } = useArticles();

  // Get only the current user's saved articles
  const savedArticles = getUserSavedArticles();

  return (
    <div>
      <h2 className="page-heading">Saved Articles</h2>
      
      {/* ⚠️ SECURITY ISSUE: This page previously shared all saved articles globally */}
      {/* Now fixed: only current user's articles are displayed */}

      {savedArticles.length === 0 ? (
        <div className="message">
          No saved articles yet. Browse articles and click the bookmark icon to save them!
        </div>
      ) : (
        <div className="articles-grid">
          {savedArticles.map((article, index) => (
            <ArticleCard key={index} article={article} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedArticlesPage;