import { SearchX } from 'lucide-react';

export function EmptyState({
  title = 'Nothing here yet',
  description = 'Try a different filter or search term.',
  action,
  icon: IconComponent = SearchX,
}) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon">
        <IconComponent size={26} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="page-skeleton" aria-busy="true" aria-label="Loading page">
      <div className="container">
        <div className="skeleton skeleton-breadcrumb" />
        <div className="skeleton-hero">
          <div>
            <div className="skeleton skeleton-kicker" />
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-title skeleton-title-short" />
          </div>
          <div>
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line-short" />
          </div>
        </div>
        <div className="skeleton-grid">
          {[1, 2, 3].map((item) => (
            <div className="skeleton-card" key={item}>
              <div className="skeleton skeleton-art" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line skeleton-line-short" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
