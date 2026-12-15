import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Eye, HeartHandshake, Scale, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { SiteImage } from '../components/Media';
import { PersonAvatar } from '../components/PersonAvatar';
import { Counter } from '../components/Counter';
import { team } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const timeline = [
  {
    year: '2014',
    title: 'A different kind of firm',
    text: 'Amara Voss founded Globalyn in Islamabad with a simple conviction: the people who shape the answer should stay accountable for making it real.',
  },
  {
    year: '2017',
    title: 'From advice to action',
    text: 'We brought design and engineering into the same team as strategy, and delivered our first end-to-end digital product for a financial services client.',
  },
  {
    year: '2020',
    title: 'A wider view',
    text: 'Our work expanded across healthcare, energy and the public sector, with a growing focus on the decisions that technology makes possible.',
  },
  {
    year: '2023',
    title: 'One team, four cities',
    text: 'Globalyn expanded to Karachi, Lahore and Peshawar while keeping a deliberately small, senior-led model.',
  },
  {
    year: '2026',
    title: 'Still independent',
    text: 'A larger footprint would have been easy. Staying close to the work was not. We remain independent, employee-owned in spirit and clear about what we are for.',
  },
];

const values = [
  {
    icon: Scale,
    title: 'Judgement over noise',
    text: 'We seek the smallest true statement that lets a decision move. More analysis is not always more clarity.',
  },
  {
    icon: HeartHandshake,
    title: 'Respect the system',
    text: 'People are not obstacles to a model. They are the system. We design with the reality they carry.',
  },
  {
    icon: Eye,
    title: 'Make it visible',
    text: 'Trade-offs, uncertainty and progress should be visible early enough for someone to own them.',
  },
  {
    icon: Sparkles,
    title: 'Leave something behind',
    text: 'The best engagement is one that makes the next one unnecessary. Capability is part of the deliverable.',
  },
];

export default function About() {
  usePageMeta({
    title: 'About',
    description:
      'Globalyn is an independent global consultancy founded in 2014. Learn about our story, mission, values and the people behind the work.',
  });

  return (
    <>
      <PageHero
        eyebrow="About Globalyn"
        title="Built for the moments that define what comes next."
        description="We are an independent consultancy of strategists, designers, engineers and operators. We work where the stakes are high and the answer is not obvious."
        breadcrumbs={[{ label: 'About' }]}
      />

      <section className="section">
        <div className="container about-intro-grid">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2>
              A small firm with a <em>wide</em> view.
            </h2>
          </Reveal>
          <Reveal className="about-intro-copy" delay={100}>
            <p>
              Globalyn began in 2014 with three people, a shared table and a frustration: too much advice
              was separated from the reality of making it work. We wanted to be close enough to the
              detail to be useful, and independent enough to say what we saw.
            </p>
            <p>
              Twelve years later, we are 140 specialists across four Pakistani cities. The ambition has grown.
              The principle has not. We take on the work where a better decision can change the shape
              of an institution, a service or a life.
            </p>
            <div className="about-signature">
              <span>Amara Voss</span>
              <small>Founder & Chief Executive</small>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule about-visual-section">
        <div className="container about-visual-grid">
          <Reveal className="about-visual-art">
            <SiteImage
              id="page-about"
              className="about-photo"
              sizes="(max-width: 1020px) 100vw, 60vw"
            />
            <div className="about-visual-caption">
              <span>Globalyn / Islamabad</span>
              <span>Est. 2014</span>
            </div>
          </Reveal>
          <Reveal className="about-visual-copy" delay={100}>
            <p className="eyebrow">What guides us</p>
            <blockquote>
              “Clarity is not certainty. It is knowing what matters, what you are willing to trade,
              and who owns the next move.”
            </blockquote>
            <p>
              We work with leaders who are willing to be honest about the current state and serious
              about changing it. That is the only kind of client relationship that makes this work
              worth doing.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="mission-grid">
            <Reveal className="mission-card">
              <span className="mission-icon"><Compass size={22} /></span>
              <p className="eyebrow">Mission</p>
              <h3>Help organisations make consequential decisions with clarity, then build the capability to act on them.</h3>
            </Reveal>
            <Reveal className="mission-card mission-card-dark" delay={80}>
              <span className="mission-icon"><Eye size={22} /></span>
              <p className="eyebrow">Vision</p>
              <h3>A world where important institutions decide with evidence, imagination and accountability.</h3>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <SectionHeading
            eyebrow="Our values"
            title="What we hold steady."
            description="These are not wall posters. They are the tests we use when the work gets difficult."
          />
          <div className="values-grid">
            {values.map((value, index) => {
              const ValueIcon = value.icon;
              return (
                <Reveal className="value-card" key={value.title} delay={index * 60}>
                  <ValueIcon size={21} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section about-timeline-section">
        <div className="container">
          <SectionHeading eyebrow="The path" title="Grown with intent." />
          <div className="timeline">
            {timeline.map((item, index) => (
              <Reveal className="timeline-item" key={item.year} delay={index * 40}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule about-stats">
        <div className="container">
          <div className="about-stats-grid">
            <div>
              <p className="eyebrow">Our progress</p>
              <h2>Enough scale to matter. Small enough to care.</h2>
            </div>
            <div className="about-stats-values">
              <div><strong><Counter value={140} suffix="+" /></strong><span>specialists</span></div>
              <div><strong><Counter value={4} /></strong><span>cities in Pakistan</span></div>
              <div><strong><Counter value={320} suffix="+" /></strong><span>engagements</span></div>
              <div><strong><Counter value={94} suffix="%" /></strong><span>client retention</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title="The people accountable."
            description="Senior people stay close to the work. These are some of the partners and leaders who carry it."
            action={<Link to="/team" className="text-link">Meet the team <ArrowUpRight size={15} /></Link>}
          />
          <div className="about-team-grid">
            {team.slice(0, 4).map((person, index) => (
              <Reveal className="about-team-card" key={person.slug} delay={index * 60}>
                <PersonAvatar person={person} size="lg" />
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <span className="about-team-location">{person.location}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
