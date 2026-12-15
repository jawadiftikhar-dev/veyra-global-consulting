import { Link } from 'react-router-dom';
import { ArrowUpRight, Handshake, LineChart, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { partners } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const partnershipPrinciples = [
  {
    icon: Handshake,
    title: 'A shared stake',
    text: 'We work best when the outcome matters to both sides. That means honest scope, direct conversation and no hiding behind a contract.',
  },
  {
    icon: LineChart,
    title: 'Compounding value',
    text: 'Our favourite relationships get deeper: a first project, a second question, a capability that stays. We plan for the long view.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust under pressure',
    text: 'Anyone can be a partner when the plan works. We care about how we behave when the evidence changes or the answer is uncomfortable.',
  },
];

export default function Partners() {
  usePageMeta({
    title: 'Partners & clients',
    description:
      'The organisations Globalyn works with, and what we believe makes a lasting client partnership.',
  });

  return (
    <>
      <PageHero
        eyebrow="Partners & clients"
        title="Good work is a relationship."
        description="We are proud of the organisations that trust us with consequential work, and of the relationships that outlast a single engagement."
        breadcrumbs={[{ label: 'Partners' }]}
      />

      <section className="section partners-wall-section">
        <div className="container">
          <div className="partners-wall-head">
            <p className="eyebrow">Selected relationships</p>
            <span>Some engagements are confidential. These are shared with permission.</span>
          </div>
          <div className="partners-wall">
            {partners.map((partner, index) => (
              <Reveal className="partner-tile" key={`${partner.name}-${index}`} delay={(index % 4) * 40}>
                <span className="partner-mark">{partner.mark}</span>
                <strong>{partner.name}</strong>
                <span>{partner.sector}</span>
                <small>Since {partner.since}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <SectionHeading
            eyebrow="What we value in a partnership"
            title="Long enough to learn. Close enough to care."
            description="We are deliberately selective about the work we take on. The best relationships are built on a shared standard."
          />
          <div className="partnership-grid">
            {partnershipPrinciples.map((principle, index) => {
              const PrincipleIcon = principle.icon;
              return (
                <Reveal className="partnership-card" key={principle.title} delay={index * 60}>
                  <PrincipleIcon size={22} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-rule partners-longevity">
        <div className="container partners-longevity-grid">
          <Reveal>
            <p className="eyebrow">The long view</p>
            <h2>Six years is a beginning.</h2>
          </Reveal>
          <Reveal className="partners-longevity-copy" delay={80}>
            <p>
              Our average client relationship spans multiple engagements. That is not an accident. We
              stay useful by staying honest about what we know, what we do not, and what the next
              decision actually requires.
            </p>
            <div className="partners-longevity-stats">
              <div><strong>7.4 yrs</strong><span>average relationship</span></div>
              <div><strong>94%</strong><span>client retention</span></div>
              <div><strong>4</strong><span>cities across Pakistan</span></div>
            </div>
            <Link to="/contact" className="text-link">Talk about a partnership <ArrowUpRight size={15} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
