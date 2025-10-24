import React, { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

function NewsGrid({ category, searchTerm }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    let url;
    
    if (searchTerm) {
      // Use GNews API for search functionality (free alternative)
      // Note: You'll need to get a free API key from https://gnews.io/
      const apiKey =  process.env.REACT_APP_GNEWS_API_KEY ; // Replace with your GNews API key
      url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(searchTerm)}&lang=en&max=20&apikey=${apiKey}`;
    } else {
      // Use the working free API for categories
      url = `https://saurav.tech/NewsAPI/top-headlines/category/${category}/in.json`;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    fetch(url, { signal: controller.signal })
      .then((response) => {
        clearTimeout(timeoutId);
        if (!response.ok) {
          throw new Error(`Server error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        let articlesData = [];
        
        if (searchTerm) {
          // GNews API structure
          articlesData = data.articles || [];
        } else {
          // NewsAPI structure
          articlesData = data.articles || [];
        }
        
        setArticles(articlesData);
        setLoading(false);
      })
      .catch(error => {
        clearTimeout(timeoutId);
        if (error.name === 'AbortError') {
          setError('Request timeout. Please check your internet connection.');
        } else {
          setError(error.message);
        }
        setLoading(false);
      });
  }, [category, searchTerm]);

  // Loading state
  if (loading) {
    return (
      <div className="container mt-4">
        {searchTerm && (
          <h3 className="mb-4">Searching for "{searchTerm}"...</h3>
        )}
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="col">
              <div className="card h-100">
                <div className="card-img-top placeholder-glow" style={{height: '200px', backgroundColor: '#e9ecef'}}>
                  <div className="placeholder w-100 h-100"></div>
                </div>
                <div className="card-body">
                  <h5 className="card-title placeholder-glow">
                    <span className="placeholder col-8"></span>
                  </h5>
                  <p className="card-text placeholder-glow">
                    <span className="placeholder col-7"></span>
                    <span className="placeholder col-4"></span>
                    <span className="placeholder col-6"></span>
                  </p>
                  <div className="placeholder col-6" style={{height: '38px'}}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger text-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          <h5>Oops! Something went wrong</h5>
          <p className="mb-2">{error}</p>
          <button 
            className="btn btn-primary mt-2"
            onClick={() => window.location.reload()}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // No articles state for search
  if (searchTerm && articles.length === 0) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <i className="bi bi-search" style={{fontSize: '3rem', color: '#6c757d'}}></i>
          <h4 className="mt-3 text-muted">No results found for "{searchTerm}"</h4>
          <p className="text-muted">Try different keywords or browse categories</p>
        </div>
      </div>
    );
  }

  // No articles state for categories
  if (articles.length === 0) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <i className="bi bi-newspaper" style={{fontSize: '3rem', color: '#6c757d'}}></i>
          <h4 className="mt-3 text-muted">No news articles found</h4>
          <p className="text-muted">Try selecting a different category</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {searchTerm ? (
        <h3 className="mb-4">
          Search Results for "{searchTerm}" 
          <span className="badge bg-secondary ms-2">{articles.length} results</span>
        </h3>
      ) : (
        <h3 className="mb-4 text-capitalize">{category} News</h3>
      )}
      
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {articles.map((news, index) => (
          <NewsCard 
            key={news.url || index} 
            title={news.title} 
            description={news.description || news.content} 
            src={searchTerm ? news.image : news.urlToImage} 
            url={news.url} 
            publishedAt={news.publishedAt}
          />
        ))}
      </div>
    </div>
  );
}

export default NewsGrid;