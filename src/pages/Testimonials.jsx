import { useMemo, useState } from 'react';
import { Quote } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { EmptyState } from '../components/Feedback';
import { testimonials } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const industries = ['All', ...new Set(testimonials.map((item) => item.industry))];

export default function Testimonials() {
  const [filter, setFilter] = useState('All');

  usePageMeta({
    title: 'Client voices',
    description:
      'What clients say about working with Globalyn across financial services, healthcare, retail, energy, manufacturing and the public sector.',
  });

  const filtered = useMemo(
    () => (filter === 'All' ? testimonials : testimonials.filter((item) => item.industry === filter)),
    [filter],
  );

  return (
    <>
      <PageHero
        eyebrow="Client voices"
        title="The work is judged in the room."
        description="We could tell you what we are like. Better that the people who trusted us with consequential work do."
        breadcrumbs={[{ label: 'Testimonials' }]}
      />

      <section className="section testimonials-feature-section">
        <div className="container">
          <div className="testimonials-feature">
            <div>
              <p className="eyebrow">A selection</p>
              <h2>Words we try to earn.</h2>
            </div>
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="testimonials-toolbar">
            <p className="eyebrow">All client voices</p>
            <div className="filter-chips" aria-label="Filter testimonials by industry">
              {industries.map((industry) => (
                <button type="button" key={industry} className={filter === industry ? 'is-active' : ''} onClick={() => setFilter(industry)} aria-pressed={filter === industry}>
                  {industry}
                </button>
              ))}
            </div>
          </div>
          {filtered.length ? (
            <div className="quote-grid">
              {filtered.map((item, index) => (
                <Reveal className="quote-card" key={`${item.name}-${index}`} delay={(index % 3) * 50}>
                  <Quote size={22} strokeWidth={1.4} aria-hidden="true" />
                  <blockquote>“{item.quote}”</blockquote>
                  <footer>
                    <strong>{item.name}</strong>
                    <span>{item.role}, {item.company}</span>
                  </footer>
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState title="No voices in this sector yet" description="Try another sector to see the client perspective." action={<button type="button" className="btn btn-ghost" onClick={() => setFilter('All')}>Show all</button>} />
          )}
        </div>
      </section>
    </>
  );
}
