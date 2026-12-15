import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ProjectCard } from '../components/Cards';
import { EmptyState } from '../components/Feedback';
import { projects } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const categories = ['All', ...new Set(projects.map((project) => project.category))];
const industries = ['All industries', ...new Set(projects.map((project) => project.industry))];

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const industry = searchParams.get('industry') || 'All industries';
  const [query, setQuery] = useState('');

  usePageMeta({
    title: 'Work',
    description:
      'Explore selected Globalyn projects across strategy, digital, data and AI, experience and operations.',
  });

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch = category === 'All' || project.category === category;
      const industryMatch = industry === 'All industries' || project.industry === industry;
      const searchMatch =
        !normalized ||
        `${project.title} ${project.client} ${project.industry} ${project.summary}`.toLowerCase().includes(normalized);
      return categoryMatch && industryMatch && searchMatch;
    });
  }, [category, industry, query]);

  const updateParam = (key, value, fallback) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const reset = () => {
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Evidence of what changes."
        description="A portfolio of engagements where a clearer decision led to something measurable: a faster service, a stronger business, a better experience."
        breadcrumbs={[{ label: 'Work' }]}
      />

      <section className="section portfolio-section">
        <div className="container">
          <div className="portfolio-toolbar">
            <div className="filter-chips" aria-label="Filter by capability">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={category === item ? 'is-active' : ''}
                  onClick={() => updateParam('category', item, 'All')}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="portfolio-tools">
              <label className="portfolio-search">
                <Search size={15} aria-hidden="true" />
                <span className="sr-only">Search projects</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search work" />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear project search">
                    <X size={14} />
                  </button>
                )}
              </label>
              <label className="portfolio-select">
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span className="sr-only">Filter by industry</span>
                <select value={industry} onChange={(event) => updateParam('industry', event.target.value, 'All industries')}>
                  {industries.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </div>

          <div className="portfolio-count" aria-live="polite">
            <span>{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</span>
            {(category !== 'All' || industry !== 'All industries' || query) && (
              <button type="button" onClick={reset}>Clear filters <X size={13} /></button>
            )}
          </div>

          <h2 className="sr-only">Project portfolio</h2>
          {filtered.length ? (
            <div className="portfolio-grid">
              {filtered.map((project, index) => (
                <Reveal key={project.slug} delay={(index % 3) * 60}>
                  <ProjectCard project={project} index={index} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No projects match that view"
              description="Try a different capability, industry or search term. The work is broad; the filter can be narrower."
              action={<button type="button" className="btn btn-ghost" onClick={reset}>Reset the view</button>}
            />
          )}
        </div>
      </section>
    </>
  );
}
