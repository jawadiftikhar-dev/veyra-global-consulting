import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ResourceCard } from '../components/ResourceCard';
import { EmptyState } from '../components/Feedback';
import { NewsletterForm } from '../components/NewsletterForm';
import { resources } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const categories = ['All', ...new Set(resources.map((resource) => resource.category))];

export default function Resources() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  usePageMeta({
    title: 'Resources',
    description:
      'Download Globalyn research, guides, playbooks and toolkits on decision quality, AI governance, customer trust and transformation.',
  });

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const categoryMatch = category === 'All' || resource.category === category;
      const searchMatch = !normalized || `${resource.title} ${resource.description} ${resource.format}`.toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Thinking made useful."
        description="Research, field guides and practical toolkits from the work. No gatekeeping: download what helps."
        breadcrumbs={[{ label: 'Resources' }]}
      />

      <section className="section resources-section">
        <div className="container">
          <div className="resources-free-banner">
            <div>
              <p className="eyebrow">Open source</p>
              <h2>A free business website, ready to make yours.</h2>
            </div>
            <Link to="/free-business-website" className="btn btn-primary">
              Download the template <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="resources-toolbar">
            <div className="filter-chips" aria-label="Filter resources by category">
              {categories.map((item) => (
                <button type="button" key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>
                  {item}
                </button>
              ))}
            </div>
            <label className="portfolio-search">
              <Search size={15} aria-hidden="true" />
              <span className="sr-only">Search resources</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources" />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear resource search"><X size={14} /></button>}
            </label>
          </div>

          <h2 className="sr-only">Available resources</h2>
          {filtered.length ? (
            <div className="resources-grid">
              {filtered.map((resource, index) => (
                <Reveal key={resource.slug} delay={(index % 3) * 50}>
                  <ResourceCard resource={resource} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState title="No resources match that" description="Try another category or search term." action={<button type="button" className="btn btn-ghost" onClick={() => { setCategory('All'); setQuery(''); }}>Reset filters</button>} />
          )}

          <div className="resources-note">
            <div>
              <p className="eyebrow">A note on our resources</p>
              <h2>Written by practitioners.</h2>
              <p>
                These are working materials, not lead magnets. Each one comes from an engagement or a
                question we kept encountering. Use them, adapt them, tell us what you would change.
              </p>
            </div>
            <div className="resources-newsletter">
              <p className="eyebrow">Get the next one</p>
              <h3>Field notes, occasionally.</h3>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
