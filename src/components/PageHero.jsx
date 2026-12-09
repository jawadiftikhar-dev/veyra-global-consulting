import { Breadcrumbs } from './Breadcrumbs';

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  children,
  aside,
  tone = 'default',
  compact = false,
}) {
  return (
    <section className={`page-hero page-hero-${tone} ${compact ? 'page-hero-compact' : ''}`}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-hero-grid">
          <div className="page-hero-title">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
          </div>
          {(description || aside) && (
            <div className="page-hero-aside">
              {description && <p className="page-hero-lead">{description}</p>}
              {aside}
            </div>
          )}
        </div>
        {children && <div className="page-hero-extra">{children}</div>}
      </div>
    </section>
  );
}
