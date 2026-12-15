import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Minus, Plus } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { PersonAvatar } from '../components/PersonAvatar';
import { team } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const teamPrinciples = [
  { title: 'Senior in the room', text: 'The people who shape the answer stay close enough to be accountable for it.' },
  { title: 'Low ego, high standard', text: 'The best idea wins. We are direct with each other and generous with the work.' },
  { title: 'Different by design', text: 'We seek out the disciplines, backgrounds and perspectives the problem actually needs.' },
];

export default function Team() {
  const [openBio, setOpenBio] = useState(team[0].slug);

  usePageMeta({
    title: 'Our team',
    description:
      'Meet the partners and leaders of Globalyn, an independent global consultancy working across strategy, design, technology and operations.',
  });

  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people accountable for the work."
        description="Senior practitioners across strategy, design, engineering, data and operations. Small enough to know each other. Experienced enough to hold the whole problem."
        breadcrumbs={[{ label: 'Team' }]}
      />

      <section className="section team-section">
        <div className="container">
          <div className="team-grid">
            {team.map((person, index) => {
              const isOpen = openBio === person.slug;
              return (
                <Reveal className={`team-card ${isOpen ? 'is-open' : ''}`} key={person.slug} delay={(index % 4) * 50}>
                  <div className="team-card-top">
                    <PersonAvatar person={person} size="lg" />
                    <span className="team-location"><MapPin size={12} /> {person.location}</span>
                  </div>
                  <h2>{person.name}</h2>
                  <p className="team-role">{person.role}</p>
                  <p className="team-focus">{person.focus}</p>
                  <button
                    type="button"
                    className="team-bio-toggle"
                    onClick={() => setOpenBio(isOpen ? null : person.slug)}
                    aria-expanded={isOpen}
                    aria-controls={`team-bio-${person.slug}`}
                  >
                    {isOpen ? 'Close bio' : 'Read bio'}
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </button>
                  {isOpen && <p className="team-bio" id={`team-bio-${person.slug}`}>{person.bio}</p>}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-rule team-principles-section">
        <div className="container team-principles-grid">
          <Reveal>
            <p className="eyebrow">How we work together</p>
            <h2>A firm of adults.</h2>
            <p className="team-principles-lead">
              We hire people who can hold ambiguity, ask for help and tell the truth kindly. Then we
              give them the trust and the context to do their best work.
            </p>
          </Reveal>
          <div className="team-principles-list">
            {teamPrinciples.map((principle, index) => (
              <Reveal className="team-principle" key={principle.title} delay={index * 60}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow">Join us</p>
              <h2>Do your best work on problems that matter.</h2>
            </div>
            <div className="cta-band-actions">
              <Link to="/careers" className="btn btn-light">See open roles <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
