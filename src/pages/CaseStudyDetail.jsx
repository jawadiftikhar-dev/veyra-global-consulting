import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SiteImage } from '../components/Media';
import { caseStudies, projects } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { breadcrumbSchema, creativeWorkSchema, schemaGraph } from '../lib/seo';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);

  usePageMeta({
    title: study ? study.client : 'Case study not found',
    description: study?.summary,
    type: 'article',
    jsonLd: study
      ? schemaGraph(
          creativeWorkSchema({
            title: study.title,
            description: study.summary,
            path: `/case-studies/${study.slug}`,
            image: `/images/case-${study.slug}-960.webp`,
            creator: study.client,
          }),
          breadcrumbSchema([
            { label: 'Home', path: '/' },
            { label: 'Case studies', path: '/case-studies' },
            { label: study.client, path: `/case-studies/${study.slug}` },
          ]),
        )
      : undefined,
  });

  if (!study) return <Navigate to="/404" replace />;
  const relatedProject = projects.find((item) => item.slug === study.relatedProject) || projects[0];

  return (
    <>
      <PageHero
        eyebrow={`Case study · ${study.industry}`}
        title={study.title}
        description={study.summary}
        breadcrumbs={[{ label: 'Case studies', path: '/case-studies' }, { label: study.client }]}
        aside={
          <div className="case-detail-meta">
            <div><span>Client</span><strong>{study.client}</strong></div>
            <div><span>Service</span><strong>{study.service}</strong></div>
            <div><span>Year</span><strong>{study.year}</strong></div>
          </div>
        }
      />

      <section className="case-detail-art-section">
        <div className="container">
          <Reveal>
            <SiteImage
              id={`case-${study.slug}`}
              className="case-detail-art"
              sizes="(max-width: 720px) 100vw, 90vw"
              priority
            />
          </Reveal>
        </div>
      </section>

      <section className="section case-detail-lead">
        <div className="container">
          <Reveal>
            <p className="case-detail-lead-text">{study.lead}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container case-detail-block">
          <Reveal>
            <span className="case-detail-number">01</span>
            <p className="eyebrow">The challenge</p>
            <h2>What was in the way.</h2>
          </Reveal>
          <Reveal className="case-detail-copy" delay={80}>
            {study.challenge.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container case-detail-block">
          <Reveal>
            <span className="case-detail-number">02</span>
            <p className="eyebrow">The work</p>
            <h2>How we changed the system.</h2>
          </Reveal>
          <Reveal className="case-detail-copy case-detail-solution" delay={80}>
            {study.solution.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="case-results-section">
        <div className="container">
          <Reveal className="case-results-head">
            <span className="case-detail-number">03</span>
            <p className="eyebrow">The result</p>
            <h2>Measured, not asserted.</h2>
          </Reveal>
          <div className="case-results-grid">
            {study.results.map((result, index) => (
              <Reveal className="case-result" key={result.label} delay={index * 50}>
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section case-quote-section">
        <div className="container">
          <Reveal className="case-quote">
            <blockquote>“{study.quote.text}”</blockquote>
            <footer><strong>{study.quote.name}</strong><span>{study.quote.role}</span></footer>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container case-related-grid">
          <Reveal>
            <p className="eyebrow">Related project</p>
            <h3>{relatedProject.title}</h3>
            <p>{relatedProject.summary}</p>
            <Link to={`/work/${relatedProject.slug}`} className="text-link">View the project <ArrowUpRight size={15} /></Link>
          </Reveal>
          <Reveal className="case-related-cta" delay={80}>
            <p className="eyebrow">Your next decision</p>
            <h3>What would change if you could see the system more clearly?</h3>
            <Link to="/contact" className="btn btn-primary">Start a conversation <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
