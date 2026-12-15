import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { PostCard } from '../components/Cards';
import { EmptyState } from '../components/Feedback';
import { NewsletterForm } from '../components/NewsletterForm';
import { posts } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const categories = ['All', ...new Set(posts.map((post) => post.category))];

export default function Journal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const [query, setQuery] = useState('');

  usePageMeta({
    title: 'Journal',
    description:
      'Globalyn’s journal of ideas on strategy, AI, design, culture and the decisions shaping modern organisations.',
  });

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const categoryMatch = category === 'All' || post.category === category;
      const searchMatch =
        !normalized ||
        `${post.title} ${post.excerpt} ${post.author} ${post.category}`.toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  const featured = posts.find((post) => post.featured);
  const isFiltered = category !== 'All' || query;
  const gridPosts = !isFiltered && featured
    ? filtered.filter((post) => post.slug !== featured.slug)
    : filtered;

  const setCategory = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') next.delete('category');
    else next.set('category', value);
    setSearchParams(next, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Ideas for the decisions ahead."
        description="Perspectives from the people doing the work: on strategy, technology, design, culture and the quiet craft of deciding well."
        breadcrumbs={[{ label: 'Journal' }]}
      />

      <section className="section journal-section">
        <div className="container">
          {!isFiltered && featured && (
            <Reveal className="journal-featured">
              <PostCard post={featured} featured headingLevel={2} sizes="(max-width: 900px) 100vw, 60vw" />
            </Reveal>
          )}

          <div className="journal-toolbar">
            <div className="filter-chips" aria-label="Filter journal by category">
              {categories.map((item) => (
                <button type="button" key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>
                  {item}
                </button>
              ))}
            </div>
            <label className="portfolio-search journal-search">
              <Search size={15} aria-hidden="true" />
              <span className="sr-only">Search the journal</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ideas" />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear journal search"><X size={14} /></button>}
            </label>
          </div>

          {gridPosts.length ? (
            <>
              <h2 className="sr-only">All journal entries</h2>
              <div className="posts-grid posts-grid-three journal-grid">
                {gridPosts.map((post, index) => (
                  <Reveal key={post.slug} delay={(index % 3) * 60}>
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <EmptyState
              title="No ideas match that search"
              description="Try another category or a broader term. Or subscribe and we will send the next one."
              action={<button type="button" className="btn btn-ghost" onClick={() => { setQuery(''); setCategory('All'); }}>Reset filters</button>}
            />
          )}

          <div className="journal-newsletter">
            <div>
              <p className="eyebrow">Field notes</p>
              <h2>Useful thinking, occasionally.</h2>
              <p>No noise. Just the ideas we think are worth your attention.</p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
