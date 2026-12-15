import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SiteImage } from '../components/Media';
import { EmptyState } from '../components/Feedback';
import { caseStudies } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const industries = ['All', ...new Set(caseStudies.map((item) => item.industry))];

export default function CaseStudies() {
  const [filter, setFilter] = useState('All');

  usePageMeta({
    title: 'Case studies',
    description:
      'In-depth Globalyn client stories: the challenge, the work and the measurable result.',
  });

  const filtered = useMemo(
    () => (filter === 'All' ? caseStudies : caseStudies.filter((item) => item.industry === filter)),
    [filter],
  );
  const [featured, ...rest] = filtered;

  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="The story behind the number."
        description="A closer look at the decisions, the tensions and the work that produced a measurable change."
        breadcrumbs={[{ label: 'Case studies' }]}
      />

      <section className="section case-studies-section">
        <div className="container">
          <div className="filter-chips case-filter-chips" aria-label="Filter case studies by industry">
            {industries.map((industry) => (
              <button
                type="button"
                key={industry}
                className={filter === industry ? 'is-active' : ''}
                onClick={() => setFilter(industry)}
                aria-pressed={filter === industry}
              >
                {industry}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <>
              {featured && (
                <Reveal className="case-feature">
                  <Link to={`/case-studies/${featured.slug}`} className="case-feature-link">
                    <SiteImage id={`case-${featured.slug}`} className="case-feature-art" sizes="(max-width: 900px) 100vw, 55vw" />
                    <div className="case-feature-copy">
                      <div className="case-feature-meta">
                        <span>{featured.industry}</span>
                        <span>{featured.service}</span>
                        <span>{featured.year}</span>
                      </div>
                      <h2>{featured.title}</h2>
                      <p>{featured.summary}</p>
                      <span className="case-feature-cta">Read the case study <ArrowUpRight size={16} /></span>
                    </div>
                  </Link>
                </Reveal>
              )}
              <div className="case-grid">
                {rest.map((item, index) => (
                  <Reveal key={item.slug} delay={(index % 2) * 60}>
                    <article className="case-card">
                      <Link to={`/case-studies/${item.slug}`} className="case-card-link">
                        <SiteImage
                          id={`case-${item.slug}`}
                          className="case-card-art"
                          sizes="(max-width: 720px) 100vw, 50vw"
                        />
                        <div className="case-card-body">
                          <div className="case-card-meta"><span>{item.industry}</span><span>{item.year}</span></div>
                          <h3>{item.title}</h3>
                          <p>{item.summary}</p>
                          <span className="case-card-footer">{item.client} <ArrowUpRight size={15} /></span>
                        </div>
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <EmptyState title="No case studies in this sector yet" description="Try another sector, or ask us about relevant work." action={<button type="button" className="btn btn-ghost" onClick={() => setFilter('All')}>Show all</button>} />
          )}
        </div>
      </section>
    </>
  );
}
