import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Icon } from '../components/Icon';
import { SiteImage } from '../components/Media';
import { industries } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const industryImages = {
  'financial-services': 'project-meridian-capital',
  'healthcare-life-sciences': 'project-aster-health',
  'retail-consumer': 'project-noma-retail',
  'manufacturing-mobility': 'project-halden-industrial',
  'technology-media': 'project-northstar-media',
  'energy-utilities': 'project-gridline-energy',
  'public-sector': 'project-crescent-foundation',
  'professional-services': 'page-about',
};

export default function Industries() {
  const [open, setOpen] = useState(industries[0].slug);

  usePageMeta({
    title: 'Industries',
    description:
      'Globalyn works across financial services, healthcare, retail, manufacturing, technology, energy, public sector and professional services.',
  });

  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        title="Sector fluency. System curiosity."
        description="We bring deep context from the industries we serve, and the willingness to look beyond them for a better answer."
        breadcrumbs={[{ label: 'Industries' }]}
      />

      <section className="section industries-section">
        <div className="container">
          <div className="industries-grid">
            {industries.map((industry, index) => {
              const isOpen = open === industry.slug;
              return (
                <Reveal key={industry.slug} delay={(index % 4) * 50}>
                  <article className={`industry-card ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="industry-card-toggle"
                      onClick={() => setOpen(isOpen ? null : industry.slug)}
                      aria-expanded={isOpen}
                      aria-controls={`industry-detail-${industry.slug}`}
                    >
                      <span className="industry-card-icon"><Icon name={industry.icon} size={23} /></span>
                      <span className="industry-card-stat">{industry.stat}</span>
                      <h2>{industry.title}</h2>
                      <p>{industry.description}</p>
                      <span className="industry-card-action">
                        {isOpen ? 'Less' : 'Sector view'}
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="industry-card-detail" id={`industry-detail-${industry.slug}`}>
                        <SiteImage
                          id={industryImages[industry.slug]}
                          className="industry-card-image"
                          sizes="(max-width: 720px) 100vw, 25vw"
                        />
                        <p>{industry.detail}</p>
                        <Link to={`/work?industry=${encodeURIComponent(industry.title)}`}>
                          Explore related work <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-rule industries-approach">
        <div className="container industries-approach-grid">
          <Reveal>
            <p className="eyebrow">How we enter</p>
            <h2>We learn your sector. We do not assume it.</h2>
          </Reveal>
          <Reveal className="industries-approach-copy" delay={80}>
            <p>
              Every sector has its own language, regulation and source of pride. We start by listening
              to the people who carry that context, then bring patterns from elsewhere only when they
              genuinely help.
            </p>
            <ul className="industries-principles">
              <li><span>01</span> Speak with operators, not only the executive team.</li>
              <li><span>02</span> Treat regulation as a design constraint, not an afterthought.</li>
              <li><span>03</span> Find the commercial and human outcome in the same frame.</li>
            </ul>
            <Link to="/contact" className="text-link">Talk to a sector lead <ArrowUpRight size={15} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
