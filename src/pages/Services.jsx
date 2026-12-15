import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Icon } from '../components/Icon';
import { services } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Services() {
  usePageMeta({
    title: 'Services',
    description:
      'Explore Globalyn’s six connected practices: strategy and transformation, digital product engineering, data and AI, customer experience, cybersecurity and operations.',
  });

  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Six practices. One joined-up team."
        description="The hardest problems cross boundaries. We bring strategy, design, engineering and operations into one accountable engagement."
        breadcrumbs={[{ label: 'Services' }]}
      />

      <section className="section services-overview-section">
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 40}>
                <article className="service-row">
                  <Link to={`/services/${service.slug}`} className="service-row-link">
                    <span className="service-row-number">{service.number}</span>
                    <span className="service-row-icon"><Icon name={service.icon} size={23} /></span>
                    <div className="service-row-main">
                      <p>{service.eyebrow}</p>
                      <h2>{service.title}</h2>
                      <span className="service-row-summary">{service.short}</span>
                    </div>
                    <div className="service-row-capabilities">
                      {service.capabilities.slice(0, 3).map((capability) => (
                        <span key={capability}>{capability}</span>
                      ))}
                    </div>
                    <span className="service-row-arrow"><ArrowUpRight size={20} /></span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section service-fit-section">
        <div className="container service-fit-grid">
          <Reveal>
            <p className="eyebrow">Where we fit</p>
            <h2>Not sure which door to knock on?</h2>
          </Reveal>
          <Reveal className="service-fit-copy" delay={80}>
            <p>
              Most engagements start with a question rather than a service. Tell us what is in front
              of you and we will help you frame the right first move, whether that is a focused
              diagnostic, a build or a longer partnership.
            </p>
            <div className="service-fit-actions">
              <Link to="/contact" className="btn btn-primary">Start a conversation <ArrowUpRight size={16} /></Link>
              <Link to="/pricing" className="btn btn-ghost">See ways to work together</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
