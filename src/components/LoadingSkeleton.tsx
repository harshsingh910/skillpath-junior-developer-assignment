import React from 'react';

interface LoadingSkeletonProps {
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ count = 6 }) => {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="skeleton-grid" aria-label="Loading available courses" aria-busy="true" role="status">
      {items.map((item) => (
        <div key={item} className="skeleton-card">
          <div className="skeleton-header">
            <div className="skeleton-line skeleton-badge" />
            <div className="skeleton-line skeleton-tag" />
          </div>
          <div className="skeleton-line skeleton-title" />
          <div className="skeleton-line skeleton-title-short" />
          <div className="skeleton-body">
            <div className="skeleton-line skeleton-desc" />
            <div className="skeleton-line skeleton-desc-short" />
          </div>
          <div className="skeleton-footer">
            <div className="skeleton-line skeleton-price" />
          </div>
        </div>
      ))}
    </div>
  );
};
