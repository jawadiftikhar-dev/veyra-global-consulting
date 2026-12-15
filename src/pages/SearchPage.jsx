import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { EmptyState } from '../components/Feedback';
import { searchIndex } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const types = ['All', ...new Set(searchIndex.map((item) => item.type))];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [query, setQuery] = useState(q);
  const [type, setType] = useState('All');

  useEffect(() => {
    setQuery(q);
  }, [q]);

  usePageMeta({
    title: 'Search',
    description: 'Search Globalyn services, projects, case studies, journal articles, roles and resources.',
    noIndex: true,
  });

  const results = useMemo(() => {
    const normalized = q.trim().toLowerCase();
    if (!normalized) return [];
    return searchIndex.filter((item) => {
      const typeMatch = type === 'All' || item.type === type;
      const searchMatch = `${item.title} ${item.description} ${item.type}`.toLowerCase().includes(normalized);
      return typeMatch && searchMatch;
    });
  }, [q, type]);

  const submit = (event) => {
    event.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (query.trim()) next.set('q', query.trim());
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const clear = () => {
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Search"
        title="Find the thread."
        description="Search across services, work, ideas, roles and resources."
        breadcrumbs={[{ label: 'Search' }]}
        compact
      />

      <section className="section search-page-section">
        <div className="container search-page-layout">
          <div className="search-page-main">
            <form className="search-console" onSubmit={submit} role="search">
              <div className="search-console-top">
                <span className="search-console-kicker"><i aria-hidden="true" /> Globalyn index</span>
                <span>{searchIndex.length} entries · updated 2026</span>
              </div>
              <div className="search-console-input">
                <Search size={23} aria-hidden="true" />
                <label className="sr-only" htmlFor="search-page-input">Search Globalyn</label>
                <input
                  id="search-page-input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try “AI”, “retail” or “operating model”"
                  autoFocus
                />
                {query && (
                  <button type="button" onClick={() => { setQuery(''); setSearchParams({}, { replace: true }); }} aria-label="Clear search">
                    <X size={16} />
                  </button>
                )}
                <button type="submit" className="search-console-submit" aria-label="Search">
                  <ArrowRight size={19} />
                </button>
              </div>
              <div className="search-console-foot">
                <span>Search by capability, sector, idea or role.</span>
                <span><kbd>↵</kbd> to search</span>
              </div>
            </form>

            {q && (
              <div className="search-page-filters" aria-label="Filter results by type">
                {types.map((item) => (
                  <button type="button" key={item} className={type === item ? 'is-active' : ''} onClick={() => setType(item)} aria-pressed={type === item}>{item}</button>
                ))}
              </div>
            )}

            <div className="search-page-results" aria-live="polite">
              {q ? (
                <>
                  <div className="search-page-result-head">
                    <p className="search-page-count">{results.length} {results.length === 1 ? 'result' : 'results'} for “{q}”</p>
                    <span>Sorted by relevance</span>
                  </div>
                  {results.length ? (
                    <ul>
                      {results.map((item, index) => (
                        <li key={`${item.type}-${item.path}-${item.title}`}>
                          <Link to={item.path}>
                            <span className="search-page-index">{String(index + 1).padStart(2, '0')}</span>
                            <span className="search-page-type">{item.type}</span>
                            <span className="search-page-copy"><strong>{item.title}</strong><span>{item.description}</span></span>
                            <ArrowUpRight size={17} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <EmptyState
                      title="Nothing found for that"
                      description="Try a broader term or a different content type."
                      action={<button type="button" className="btn btn-ghost" onClick={clear}>Clear search</button>}
                    />
                  )}
                </>
              ) : (
                <div className="search-page-empty">
                  <div className="search-page-empty-visual" aria-hidden="true">
                    <span />
                    <span />
                    <span>⌕</span>
                  </div>
                  <p className="eyebrow">Start somewhere</p>
                  <h2>A good question is enough.</h2>
                  <p>Search for a capability, a sector, an idea or a role. Or start with one of these.</p>
                  <div className="search-suggestions">
                    <Link to="/services">Services <ArrowUpRight size={14} /></Link>
                    <Link to="/work">Selected work <ArrowUpRight size={14} /></Link>
                    <Link to="/journal">Journal <ArrowUpRight size={14} /></Link>
                    <Link to="/careers">Careers <ArrowUpRight size={14} /></Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="search-page-aside">
            <Reveal>
              <p className="eyebrow">Popular destinations</p>
              <ul>
                <li><Link to="/services/data-ai">Data & AI <ArrowUpRight size={14} /></Link></li>
                <li><Link to="/work/noma-retail">Noma Retail <ArrowUpRight size={14} /></Link></li>
                <li><Link to="/resources">Resources <ArrowUpRight size={14} /></Link></li>
                <li><Link to="/careers">Open roles <ArrowUpRight size={14} /></Link></li>
              </ul>
              <div className="search-aside-note">
                <p>Need a human?</p>
                <Link to="/contact" className="text-link">Ask us directly <ArrowUpRight size={14} /></Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
