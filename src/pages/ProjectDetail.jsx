import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { AbstractArt } from '../components/AbstractArt';
import { SiteImage } from '../components/Media';
import { caseStudies, projects, services } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { breadcrumbSchema, creativeWorkSchema, schemaGraph } from '../lib/seo';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [lightbox, setLightbox] = useState(null);
  const lightboxRef = useRef(null);
  const lastFocused = useRef(null);
  const lightboxOpen = lightbox !== null;

  usePageMeta({
    title: project ? project.client : 'Project not found',
    description: project?.summary,
    type: 'article',
    jsonLd: project
      ? schemaGraph(
          creativeWorkSchema({
            title: project.title,
            description: project.summary,
            path: `/work/${project.slug}`,
            image: `/images/project-${project.slug}-960.webp`,
            creator: project.client,
          }),
          breadcrumbSchema([
            { label: 'Home', path: '/' },
            { label: 'Work', path: '/work' },
            { label: project.client, path: `/work/${project.slug}` },
          ]),
        )
      : undefined,
  });

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowLeft') setLightbox((current) => (current + 2) % 3);
      if (event.key === 'ArrowRight') setLightbox((current) => (current + 1) % 3);
      if (event.key === 'Tab' && lightboxRef.current) {
        const focusable = lightboxRef.current.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', handleKey);
      lastFocused.current?.focus();
    };
  }, [lightboxOpen]);

  if (!project) return <Navigate to="/404" replace />;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const relatedCase = caseStudies.find((item) => item.relatedProject === project.slug) || caseStudies[0];
  const relatedServices = services.filter((service) => project.services.includes(service.title));
  const gallery = [
    { caption: 'Mapping the system before changing it', variant: project.artVariant },
    { caption: 'A working view of the new experience', variant: ((project.artVariant + 2) % 10) + 1 },
    { caption: 'The measures that kept the work honest', variant: ((project.artVariant + 5) % 10) + 1 },
  ];

  return (
    <>
      <PageHero
        eyebrow={`${project.category} · ${project.client}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[{ label: 'Work', path: '/work' }, { label: project.client }]}
        aside={
          <div className="project-hero-meta">
            <div><span>Industry</span><strong>{project.industry}</strong></div>
            <div><span>Year</span><strong>{project.year}</strong></div>
            <div><span>Location</span><strong>{project.location}</strong></div>
          </div>
        }
      />

      <section className="project-hero-art-section">
        <div className="container">
          <Reveal>
            <SiteImage
              id={`project-${project.slug}`}
              className="project-detail-art"
              sizes="(max-width: 720px) 100vw, 90vw"
              priority
            />
          </Reveal>
        </div>
      </section>

      <section className="project-meta-band">
        <div className="container project-meta-grid">
          <div><span>Client</span><strong>{project.client}</strong></div>
          <div><span>Services</span><strong>{project.services.join(' · ')}</strong></div>
          <div><span>Duration</span><strong>{project.duration}</strong></div>
          <div><span>Outcome</span><strong>{project.outcomes[0].value} {project.outcomes[0].label}</strong></div>
        </div>
      </section>

      <section className="section section-rule project-challenge">
        <div className="container project-challenge-grid">
          <Reveal>
            <p className="eyebrow">The challenge</p>
            <h2>What was really at stake.</h2>
          </Reveal>
          <Reveal className="project-challenge-copy" delay={80}>
            {project.challenge.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container project-approach-grid">
          <Reveal>
            <p className="eyebrow">The work</p>
            <h2>How we made the turn.</h2>
            <p className="project-approach-note">
              A joined-up team across strategy, design and delivery, working in the open with the people
              who would carry the change.
            </p>
          </Reveal>
          <ol className="project-approach-list">
            {project.approach.map((step, stepIndex) => (
              <Reveal as="li" key={step} delay={stepIndex * 50}>
                <span>{String(stepIndex + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="project-outcomes-section">
        <div className="container">
          <Reveal className="project-outcomes-head">
            <p className="eyebrow">The impact</p>
            <h2>What changed.</h2>
          </Reveal>
          <div className="project-outcomes-grid">
            {project.outcomes.map((outcome, outcomeIndex) => (
              <Reveal className="project-outcome" key={outcome.label} delay={outcomeIndex * 60}>
                <strong>{outcome.value}</strong>
                <span>{outcome.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section project-quote-section">
        <div className="container">
          <Reveal className="project-quote">
            <blockquote>“{project.quote.text}”</blockquote>
            <footer>
              <strong>{project.quote.name}</strong>
              <span>{project.quote.role}</span>
            </footer>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="gallery-heading">
            <div>
              <p className="eyebrow">Inside the work</p>
              <h2>A closer look.</h2>
            </div>
            <span>Select a view to enlarge</span>
          </div>
          <div className="project-gallery">
            {gallery.map((item, galleryIndex) => (
              <Reveal key={item.caption} delay={galleryIndex * 50}>
                <button
                  type="button"
                  className="gallery-item"
                  onClick={(event) => {
                    lastFocused.current = event.currentTarget;
                    setLightbox(galleryIndex);
                  }}
                  aria-label={`Open gallery image: ${item.caption}`}
                >
                  <AbstractArt variant={item.variant} compact />
                  <span className="gallery-caption">
                    {item.caption} <ArrowUpRight size={13} />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container project-related-grid">
          <Reveal className="project-related-case">
            <p className="eyebrow">Related case study</p>
            <h3>{relatedCase.title}</h3>
            <p>{relatedCase.summary}</p>
            <Link to={`/case-studies/${relatedCase.slug}`} className="text-link">Read the case study <ArrowUpRight size={15} /></Link>
          </Reveal>
          <Reveal className="project-related-services" delay={70}>
            <p className="eyebrow">Services involved</p>
            <div className="project-service-links">
              {relatedServices.map((service) => (
                <Link key={service.slug} to={`/services/${service.slug}`}>
                  {service.title} <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight project-next-section">
        <div className="container">
          <Link to={`/work/${nextProject.slug}`} className="project-next">
            <span>
              <small>Next project</small>
              <strong>{nextProject.title}</strong>
            </span>
            <ArrowRight size={30} />
          </Link>
        </div>
      </section>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project gallery" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setLightbox(null);
        }}>
          <div className="lightbox-inner" ref={lightboxRef}>
            <div className="lightbox-top">
              <span>{String(lightbox + 1).padStart(2, '0')} / 03 · {project.client}</span>
              <button type="button" className="icon-button" onClick={() => setLightbox(null)} aria-label="Close gallery" autoFocus>
                <X size={20} />
              </button>
            </div>
            <AbstractArt variant={gallery[lightbox].variant} label={gallery[lightbox].caption} />
            <div className="lightbox-bottom">
              <button type="button" className="round-button" onClick={() => setLightbox((current) => (current + 2) % 3)} aria-label="Previous gallery image">
                <ChevronLeft size={18} />
              </button>
              <p>{gallery[lightbox].caption}</p>
              <button type="button" className="round-button" onClick={() => setLightbox((current) => (current + 1) % 3)} aria-label="Next gallery image">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
