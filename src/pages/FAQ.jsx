import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Accordion } from '../components/Accordion';
import { EmptyState } from '../components/Feedback';
import { faqs } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { faqSchema } from '../lib/seo';

const categories = ['All', ...new Set(faqs.map((item) => item.category))];

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  usePageMeta({
    title: 'FAQ',
    description:
      'Answers to common questions about working with Globalyn, engagements, careers, commercial terms and privacy.',
    jsonLd: faqSchema(faqs),
  });

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return faqs.filter((item) => {
      const categoryMatch = category === 'All' || item.category === category;
      const searchMatch = !normalized || `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Questions"
        title="The answers we give most often."
        description="If you cannot find what you need, ask us directly. A real person will respond."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="section faq-section">
        <div className="container faq-layout">
          <aside className="faq-aside">
            <Reveal>
              <p className="eyebrow">Explore</p>
              <h2>Ask a better question.</h2>
              <label className="faq-search">
                <Search size={17} aria-hidden="true" />
                <span className="sr-only">Search frequently asked questions</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions" />
                {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear FAQ search"><X size={15} /></button>}
              </label>
              <div className="faq-categories">
                {categories.map((item) => (
                  <button type="button" key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>
                    {item}
                    <span>{item === 'All' ? faqs.length : faqs.filter((faq) => faq.category === item).length}</span>
                  </button>
                ))}
              </div>
              <div className="faq-aside-cta">
                <p>Still need an answer?</p>
                <Link to="/contact" className="btn btn-primary">Ask us directly <ArrowUpRight size={15} /></Link>
              </div>
            </Reveal>
          </aside>
          <div className="faq-main">
            <div className="faq-main-head">
              <p>{filtered.length} {filtered.length === 1 ? 'answer' : 'answers'}</p>
              {(query || category !== 'All') && <button type="button" onClick={() => { setQuery(''); setCategory('All'); }}>Clear <X size={13} /></button>}
            </div>
            {filtered.length ? (
              <Accordion
                key={`${category}-${query}`}
                items={filtered}
                defaultOpen={0}
              />
            ) : (
              <EmptyState
                title="No answer matches that"
                description="Try a broader phrase, or ask us directly and we will answer it."
                action={<Link to="/contact" className="btn btn-ghost">Contact the team</Link>}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
