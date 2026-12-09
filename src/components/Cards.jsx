import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SiteImage } from './Media';
import { Icon } from './Icon';

export function ProjectCard({ project, index = 0, sizes }) {
  return (
    <article className="project-card">
      <Link to={`/work/${project.slug}`} className="project-card-link" aria-label={`View project: ${project.title}`}>
        <div className="project-card-visual">
          <SiteImage
            id={`project-${project.slug}`}
            className="project-art"
            sizes={sizes || '(max-width: 720px) 100vw, (max-width: 1180px) 50vw, 33vw'}
          />
          <span className="project-card-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="project-card-arrow">
            <ArrowUpRight size={19} aria-hidden="true" />
          </span>
        </div>
        <div className="project-card-meta">
          <span>{project.category}</span>
          <span>{project.industry}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-card-client">{project.client}</p>
      </Link>
    </article>
  );
}

export function ServiceCard({ service, index = 0 }) {
  return (
    <article className={`service-card service-card-${(index % 3) + 1}`}>
      <Link to={`/services/${service.slug}`} className="service-card-link">
        <div className="service-card-top">
          <span className="service-card-number">{service.number}</span>
          <span className="service-card-icon">
            <ServiceIcon name={service.icon} />
          </span>
        </div>
        <div>
          <p className="service-card-eyebrow">{service.eyebrow}</p>
          <h3>{service.title}</h3>
          <p>{service.short}</p>
        </div>
        <span className="service-card-cta">
          Explore practice <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}

function ServiceIcon({ name }) {
  return <Icon name={name} size={22} />;
}

export function PostCard({ post, featured = false, sizes, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const date = new Date(post.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return (
    <article className={`post-card ${featured ? 'post-card-featured' : ''}`}>
      <Link to={`/journal/${post.slug}`} className="post-card-link">
        <SiteImage
          id={`post-${post.slug}`}
          className="post-card-art"
          sizes={sizes || (featured ? '(max-width: 900px) 100vw, 60vw' : '(max-width: 720px) 100vw, (max-width: 1180px) 50vw, 33vw')}
        />
        <div className="post-card-body">
          <div className="post-card-meta">
            <span className="tag">{post.category}</span>
            <span>{date}</span>
            <span>{post.readTime}</span>
          </div>
          <Heading className="post-card-title">{post.title}</Heading>
          <p>{post.excerpt}</p>
          <div className="post-card-footer">
            <span>
              By {post.author} · {post.role}
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </div>
        </div>
      </Link>
    </article>
  );
}
