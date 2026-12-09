import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/Cards';
import { Icon } from '../components/Icon';
import { caseStudies, projects, services } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { breadcrumbSchema, schemaGraph, serviceSchema } from '../lib/seo';

const process = [
  { number: '01', title: 'Diagnose', text: 'Get close to the real problem, the system around it and the decision that needs to move.' },
  { number: '02', title: 'Design', text: 'Shape the answer with the people who will live with it, testing the assumptions that matter.' },
  { number: '03', title: 'Build', text: 'Make it real in short cycles: a working product, a changed process, a new operating rhythm.' },
  { number: '04', title: 'Transfer', text: 'Leave the measures, capability and confidence for your team to keep improving without us.' },
];

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  usePageMeta({
    title: service ? service.title : 'Service not found',
    description: service?.summary,
    jsonLd: service
      ? schemaGraph(
          serviceSchema({ service }),
          breadcrumbSchema([
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: service.title, path: `/services/${service.slug}` },
          ]),
        )
      : undefined,
  });

  if (!service) return <Navigate to="/404" replace />;

  const project = projects.find((item) => item.slug === service.relatedProject) || projects[0];
  const caseStudy = caseStudies.find((item) => item.slug === service.relatedCaseStudy) || caseStudies[0];

  return (
    <>
      <PageHero
        eyebrow={`${service.eyebrow} · Practice ${service.number}`}
        title={service.title}
        description={service.summary}
        breadcrumbs={[{ label: 'Services', path: '/services' }, { label: service.title }]}
        aside={
          <div className="service-hero-metric">
            <strong>{service.metric.value}</strong>
            <span>{service.metric.label}</span>
          </div>
        }
      />

      <section className="section section-rule service-detail-intro">
        <div className="container service-detail-grid">
          <Reveal>
            <span className="service-detail-icon"><Icon name={service.icon} size={28} /></span>
            <p className="eyebrow">The opportunity</p>
            <h2>What we help you change.</h2>
          </Reveal>
          <Reveal className="service-detail-copy" delay={100}>
            <p className="service-detail-lead">{service.description}</p>
            <p>{service.summary}</p>
            <Link to={`/contact?service=${service.slug}`} className="text-link">
              Discuss this practice <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container service-capabilities-grid">
          <Reveal>
            <p className="eyebrow">Capabilities</p>
            <h2>Deep enough to build. Broad enough to connect.</h2>
          </Reveal>
          <ol className="capability-list">
            {service.capabilities.map((capability, index) => (
              <Reveal as="li" key={capability} delay={index * 50}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{capability}</strong>
                <Check size={16} aria-hidden="true" />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section service-outcomes-section">
        <div className="container">
          <SectionHeading
            eyebrow="What good looks like"
            title="Outcomes, not output."
            description="Every engagement is shaped around the change you need, not a fixed menu of deliverables."
          />
          <div className="outcomes-grid">
            {service.outcomes.map((outcome, index) => (
              <Reveal className="outcome-card" key={outcome} delay={index * 70}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{outcome}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="A rhythm built for momentum." />
          <div className="process-grid">
            {process.map((step, index) => (
              <Reveal className="process-step" key={step.number} delay={index * 60}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <SectionHeading eyebrow="Evidence" title="The work in context." />
          <div className="service-related-grid">
            <Reveal className="service-related-project">
              <ProjectCard project={project} index={0} sizes="(max-width: 1020px) 100vw, 55vw" />
            </Reveal>
            <Reveal className="service-related-case" delay={80}>
              <p className="eyebrow">Case study</p>
              <h3>{caseStudy.title}</h3>
              <p>{caseStudy.summary}</p>
              <div className="service-related-metrics">
                {caseStudy.results.slice(0, 2).map((result) => (
                  <div key={result.label}>
                    <strong>{result.value}</strong>
                    <span>{result.label}</span>
                  </div>
                ))}
              </div>
              <Link to={`/case-studies/${caseStudy.slug}`} className="text-link">
                Read the case study <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow">Next step</p>
              <h2>Have a decision in front of you?</h2>
            </div>
            <div className="cta-band-actions">
              <Link to={`/contact?service=${service.slug}`} className="btn btn-light">
                Start a conversation <ArrowRight size={16} />
              </Link>
              <Link to="/pricing" className="cta-band-link">Ways to work together</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
