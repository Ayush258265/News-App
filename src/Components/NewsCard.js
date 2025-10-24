import React, { useState } from 'react';

export default function NewsCard({ title, description, src, url, publishedAt }) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
    setImageError(false);
  };

  return (
    <div className="card h-100 shadow-sm" style={{ maxWidth: '345px' }}>
      {/* Image Container with Error Handling */}
      <div className="position-relative" style={{ height: '200px', backgroundColor: '#f8f9fa' }}>
        {imageLoading && (
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading image...</span>
            </div>
          </div>
        )}
        
        {!imageError && src ? (
          <img 
            src={src} 
            className="card-img-top h-100 w-100" 
            alt={title}
            style={{ 
              objectFit: 'cover',
              display: imageLoading ? 'none' : 'block'
            }}
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        ) : (
          <div className="h-100 w-100 d-flex flex-column align-items-center justify-content-center text-muted">
            <i className="bi bi-image" style={{ fontSize: '3rem' }}></i>
            <small className="mt-2">Image not available</small>
          </div>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title" style={{ 
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {title}
        </h5>
        
        <p className="card-text flex-grow-1" style={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          color: '#6c757d'
        }}>
          {description || "No description available."}
        </p>
        
        {publishedAt && (
          <small className="text-muted mb-2">
            <i className="bi bi-clock me-1"></i>
            {formatDate(publishedAt)}
          </small>
        )}
        
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-primary mt-auto"
        >
          <i className="bi bi-box-arrow-up-right me-2"></i>
          Read Full Article
        </a>
      </div>
    </div>
  );
}