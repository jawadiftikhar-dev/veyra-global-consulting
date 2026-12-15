import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MoveDown, Sparkles } from 'lucide-react';
import {
  company,
  partners,
  posts,
  projects,
  services,
  testimonials,
} from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard, ProjectCard, PostCard } from '../components/Cards';
import { Counter } from '../components/Counter';
import { Marquee } from '../components/Marquee';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { LogoMark } from '../components/Logo';
import { SiteImage } from '../components/Media';

const principles = [
  {
    number: '01',
    title: 'Independent, always',
    text: 'No vendor agenda, no inherited answer. Our only allegiance is to the outcome.',
  },
  {
    number: '02',
    title: 'Senior by default',
    text: 'The people in the room shaping the decision stay accountable for the work.',
  },
  {
    number: '03',
    title: 'Built to transfer',
    text: 'We design for the day we leave, so the capability remains with your team.',
  },
];

const approach = [
  {
    title: 'See the real system',
    text: 'We spend time where the work happens: with customers, operators and the people who carry the consequences of a decision.',
  },
  {
    title: 'Choose with evidence',
    text: 'We make the trade-offs explicit, test the assumptions that matter and give leaders a clear basis for commitment.',
  },
  {
    title: 'Build the change',
    text: 'Strategy, design and engineering work in one team, so the answer becomes something real rather than a document.',
  },
  {
    title: 'Leave capability behind',
    text: 'We transfer the measures, habits and skills that let your organisation keep improving after the engagement.',
  },
];

export default function Home() {
  usePageMeta({
    description:
      'Globalyn is an independent global consultancy helping ambitious organisations make consequential decisions across strategy, design and technology.',
  });

  const featuredProjects = projects.slice(0, 3);
  const homePosts = posts.slice(0, 3);

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-aura" aria-hidden="true" />
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <p className="eyebrow">Independent global consultancy · Est. 2014</p>
            <h1>
              We turn complexity into <em>decisive advantage.</em>
            </h1>
            <p className="home-hero-lead">
              Globalyn partners with leadership teams to shape strategy, build digital products and
              make intelligent operations real. Clarity in the choices that matter. Momentum after them.
            </p>
            <div className="home-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a conversation <ArrowUpRight size={16} />
              </Link>
              <Link to="/work" className="btn btn-ghost">
                Explore our work <ArrowRight size={16} />
              </Link>
            </div>
            <div className="home-hero-proof">
              <div>
                <strong>94%</strong>
                <span>client retention</span>
              </div>
              <div>
                <strong>4</strong>
                <span>cities across Pakistan</span>
              </div>
              <div>
                <strong>140+</strong>
                <span>specialists</span>
              </div>
            </div>
          </div>

          <div
            className="hero-visual"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
              const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
              event.currentTarget.style.setProperty('--hero-x', x.toFixed(3));
              event.currentTarget.style.setProperty('--hero-y', y.toFixed(3));
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty('--hero-x', '0');
              event.currentTarget.style.setProperty('--hero-y', '0');
            }}
          >
            <div className="hero-visual-grid" aria-hidden="true" />
            <span className="hero-orbit hero-orbit-a" aria-hidden="true" />
            <span className="hero-orbit hero-orbit-b" aria-hidden="true" />
            <div className="hero-dashboard">
              <div className="hero-dashboard-head">
                <span className="hero-dashboard-brand">
                  <LogoMark size={21} />
                  Decision atlas
                </span>
                <span className="hero-live"><i /> Live</span>
              </div>
              <div className="hero-dashboard-title">
                <span>Clarity index</span>
                <div>
                  <strong>84.6</strong>
                  <span className="hero-positive">+18.2%</span>
                </div>
              </div>
              <div className="hero-chart">
                <svg viewBox="0 0 380 150" role="img" aria-label="Illustrative decision clarity trend rising over time">
                  <defs>
                    <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="var(--accent)" />
                    </linearGradient>
                  </defs>
                  <path d="M0 124 C 35 120, 50 100, 82 106 S 130 88, 158 88 S 210 76, 236 66 S 286 70, 310 44 S 350 34, 380 18 L 380 150 L 0 150 Z" fill="url(#hero-area)" />
                  <path d="M0 124 C 35 120, 50 100, 82 106 S 130 88, 158 88 S 210 76, 236 66 S 286 70, 310 44 S 350 34, 380 18" fill="none" stroke="url(#hero-line)" strokeWidth="2" />
                  {[0, 1, 2, 3, 4].map((line) => (
                    <line key={line} x1="0" x2="380" y1={30 + line * 28} y2={30 + line * 28} stroke="rgba(245,242,233,.08)" strokeDasharray="3 4" />
                  ))}
                  <circle cx="310" cy="44" r="4" fill="var(--accent)" />
                  <circle cx="310" cy="44" r="9" fill="none" stroke="var(--accent)" strokeOpacity="0.35" />
                </svg>
                <div className="hero-chart-labels">
                  <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Now</span>
                </div>
              </div>
              <div className="hero-dashboard-footer">
                <div><span>Confidence</span><strong>High</strong></div>
                <div><span>Decision cycle</span><strong>−41%</strong></div>
                <div><span>Value in view</span><strong>Rs 840B</strong></div>
              </div>
            </div>
            <div className="hero-float hero-float-a">
              <Sparkles size={14} />
              <span>Signal choice <ArrowRight size={12} /></span>
            </div>
            <div className="hero-float hero-float-b">
              <strong>4</strong>
              <span>cities,<br />one team</span>
            </div>
            <div className="hero-float hero-float-c">
              <i /> Clearer choices, faster.
            </div>
          </div>
        </div>
        <div className="container home-hero-foot">
          <span>Islamabad · Karachi · Lahore · Peshawar</span>
          <a href="#why-globalyn" className="home-scroll-hint">
            Scroll to explore <MoveDown size={14} />
          </a>
        </div>
      </section>

      <section className="client-strip defer-paint">
        <div className="container">
          <div className="client-strip-head">
            <p className="eyebrow">In good company</p>
            <span>Selected clients and partners</span>
          </div>
          <Marquee items={partners.slice(0, 8)} />
        </div>
      </section>

      <section className="section home-intro defer-paint" id="why-globalyn">
        <div className="container">
          <div className="home-intro-grid">
            <Reveal>
              <p className="eyebrow">Why Globalyn</p>
              <h2>
                Independent by design.<br />
                <em>Accountable</em> by default.
              </h2>
            </Reveal>
            <Reveal className="home-intro-aside" delay={100}>
              <p>
                We built Globalyn for the moments when the answer is not obvious and the stakes are real.
                A firm small enough to care about the detail, experienced enough to hold the whole system
                in view, and independent enough to tell you what we actually think.
              </p>
              <Link to="/about" className="text-link">
                More about Globalyn <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          </div>
          <div className="principles-grid">
            {principles.map((principle, index) => (
              <Reveal className="principle-card" key={principle.number} delay={index * 80}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule home-services defer-paint">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Six practices. One joined-up team."
            description="The boundaries between strategy, design and technology are usually where the hardest problems live. We work across them."
            action={<Link to="/services" className="text-link">All services <ArrowUpRight size={15} /></Link>}
          />
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 70}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band defer-paint">
        <SiteImage id="page-home-stats" className="stats-band-bg" sizes="100vw" alt="" />
        <div className="container">
          <div className="stats-band-grid">
            <Reveal className="stats-band-intro">
              <p className="eyebrow">The work, in numbers</p>
              <h2>Scale with a <em>human</em> centre.</h2>
              <p>
                We measure success by what changes for our clients, not by the size of the deck.
              </p>
            </Reveal>
            <div className="stats-band-values">
              {company.stats.map((stat, index) => (
                <Reveal className="stat-value" key={stat.label} delay={index * 70}>
                  <strong>
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </strong>
                  <span>{stat.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section home-work defer-paint">
        <div className="container">
          <SectionHeading
            eyebrow="Selected work"
            title="Ambition, made tangible."
            description="A selection of recent engagements across financial services, healthcare, retail and energy."
            action={<Link to="/work" className="text-link">View all work <ArrowUpRight size={15} /></Link>}
          />
          <div className="home-work-grid">
            {featuredProjects.map((project, index) => (
              <Reveal className={`home-work-item home-work-item-${index + 1}`} key={project.slug} delay={index * 70}>
                <ProjectCard
                  project={project}
                  index={index}
                  sizes={index === 0 ? '(max-width: 720px) 100vw, 90vw' : '(max-width: 720px) 100vw, 45vw'}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section approach-section defer-paint">
        <div className="container approach-grid">
          <div className="approach-intro">
            <Reveal>
              <p className="eyebrow">How we work</p>
              <h2>Clarity is a practice, not a moment.</h2>
              <p>
                Every engagement is designed around the decision you need to make and the capability
                you need to keep afterwards.
              </p>
              <Link to="/services" className="text-link">
                Explore our approach <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          </div>
          <div className="approach-list">
            {approach.map((item, index) => (
              <Reveal className="approach-item" key={item.title} delay={index * 60}>
                <span className="approach-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonial-section defer-paint">
        <div className="container">
          <div className="testimonial-section-grid">
            <div className="testimonial-section-intro">
              <Reveal>
                <p className="eyebrow">In their words</p>
                <h2>Trust is earned in the room.</h2>
                <p>What clients say about the work, and how it felt to do it together.</p>
                <Link to="/testimonials" className="text-link">
                  All client voices <ArrowUpRight size={15} />
                </Link>
              </Reveal>
            </div>
            <Reveal className="testimonial-section-carousel" delay={100}>
              <TestimonialCarousel testimonials={testimonials.slice(0, 6)} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section home-insights defer-paint">
        <div className="container">
          <SectionHeading
            eyebrow="Journal"
            title="Ideas for the decisions ahead."
            description="Perspectives from the people doing the work, written to be useful rather than loud."
            action={<Link to="/journal" className="text-link">Read the journal <ArrowUpRight size={15} /></Link>}
          />
          <div className="posts-grid posts-grid-three">
            {homePosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 70}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
