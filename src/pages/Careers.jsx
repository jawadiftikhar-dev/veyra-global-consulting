import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Heart, MapPin, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SiteImage } from '../components/Media';
import { EmptyState } from '../components/Feedback';
import { jobs } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const benefits = [
  { title: 'Shared upside', text: 'Profit share and a transparent bonus framework, not a black box.' },
  { title: 'Time to think', text: '26 days of annual leave, plus a real right to disconnect.' },
  { title: 'Keep learning', text: 'A yearly learning budget and the time to use it properly.' },
  { title: 'Flexible by default', text: 'Hybrid working, with offices designed for collaboration rather than attendance.' },
];

const teams = ['All teams', ...new Set(jobs.map((job) => job.team))];
const locations = ['All locations', ...new Set(jobs.map((job) => job.location))];

export default function Careers() {
  const [team, setTeam] = useState('All teams');
  const [location, setLocation] = useState('All locations');

  usePageMeta({
    title: 'Careers',
    description:
      'Join Globalyn: open roles across strategy, design, AI, cyber, operations and people. Work on consequential problems with people who care about the craft.',
  });

  const filtered = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (team === 'All teams' || job.team === team) &&
          (location === 'All locations' || job.location === location),
      ),
    [location, team],
  );

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do your best work on problems that matter."
        description="We are a firm of curious, low-ego people who like hard questions and care about the result. If that sounds like you, we would like to meet."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      <section className="section careers-intro">
        <div className="container careers-intro-grid">
          <Reveal className="careers-intro-art">
            <SiteImage
              id="page-careers"
              className="careers-photo"
              sizes="(max-width: 1020px) 100vw, 52vw"
            />
          </Reveal>
          <Reveal className="careers-intro-copy" delay={80}>
            <p className="eyebrow">Life at Globalyn</p>
            <h2>Senior problems. <em>Human</em> pace.</h2>
            <p>
              We work hard, but we do not confuse hours with value. Our teams are small, the context is
              shared and the standard is high. You will be close to the client, close to the work and
              expected to have a point of view.
            </p>
            <p>
              We are building a firm where people can do their best work and still have a life outside
              it. That means clear priorities, honest feedback and the flexibility to be an adult.
            </p>
            <div className="careers-values-row">
              <span><Sparkles size={15} /> Craft</span>
              <span><Heart size={15} /> Care</span>
              <span><Briefcase size={15} /> Ownership</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <Reveal className="benefit-card" key={benefit.title} delay={index * 50}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule careers-jobs-section" id="open-roles">
        <div className="container">
          <div className="careers-jobs-heading">
            <div>
              <p className="eyebrow">Open roles</p>
              <h2>Find your next problem.</h2>
            </div>
            <span>{jobs.length} open positions</span>
          </div>

          <div className="careers-filters">
            <label>
              <span>Team</span>
              <select value={team} onChange={(event) => setTeam(event.target.value)}>
                {teams.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>Location</span>
              <select value={location} onChange={(event) => setLocation(event.target.value)}>
                {locations.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <span className="careers-filter-count">{filtered.length} matching</span>
          </div>

          {filtered.length ? (
            <div className="jobs-list">
              {filtered.map((job, index) => (
                <Reveal key={job.slug} delay={index * 40}>
                  <Link to={`/careers/${job.slug}`} className="job-row">
                    <span className="job-row-team">{job.team}</span>
                    <div className="job-row-main">
                      <h3>{job.title}</h3>
                      <span><MapPin size={12} /> {job.location} · {job.type} · {job.salary}</span>
                    </div>
                    <span className="job-row-arrow"><ArrowUpRight size={19} /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No roles match that combination"
              description="Try a different team or location. We also welcome speculative applications."
              action={<button type="button" className="btn btn-ghost" onClick={() => { setTeam('All teams'); setLocation('All locations'); }}>Reset filters</button>}
            />
          )}
        </div>
      </section>
    </>
  );
}
