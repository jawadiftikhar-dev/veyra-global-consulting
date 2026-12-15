import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Briefcase, CalendarDays, MapPin, Wallet } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ApplicationForm } from '../components/ApplicationForm';
import { jobs } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { breadcrumbSchema, jobPostingSchema, schemaGraph } from '../lib/seo';

export default function JobDetail() {
  const { slug } = useParams();
  const job = jobs.find((item) => item.slug === slug);

  usePageMeta({
    title: job ? job.title : 'Role not found',
    description: job?.summary,
    type: 'article',
    jsonLd: job
      ? schemaGraph(
          jobPostingSchema(job),
          breadcrumbSchema([
            { label: 'Home', path: '/' },
            { label: 'Careers', path: '/careers' },
            { label: job.title, path: `/careers/${job.slug}` },
          ]),
        )
      : undefined,
  });

  if (!job) return <Navigate to="/404" replace />;

  return (
    <>
      <PageHero
        eyebrow={`${job.team} · ${job.location}`}
        title={job.title}
        description={job.summary}
        breadcrumbs={[{ label: 'Careers', path: '/careers' }, { label: job.title }]}
        aside={
          <div className="job-hero-facts">
            <div><MapPin size={15} /><span>{job.location}</span></div>
            <div><Briefcase size={15} /><span>{job.type}</span></div>
            <div><Wallet size={15} /><span>{job.salary}</span></div>
            <div><CalendarDays size={15} /><span>Posted {new Date(job.posted).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></div>
          </div>
        }
      />

      <section className="section job-detail-section">
        <div className="container job-detail-grid">
          <article className="job-detail-main">
            <Reveal>
              <Link to="/careers" className="text-link job-back"><ArrowLeft size={15} /> All roles</Link>
              <h2>About the role</h2>
              <p>{job.summary}</p>
              <h3>What you will do</h3>
              <ul>
                {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <h3>What you will bring</h3>
              <ul>
                {job.requirements.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <h3>What we offer</h3>
              <ul>
                {job.benefits.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
            <Reveal className="job-application-section" delay={80} id="apply">
              <div className="job-application-heading">
                <p className="eyebrow">Apply</p>
                <h2>Tell us what you would bring.</h2>
                <p>We read every application personally. No keyword games.</p>
              </div>
              <ApplicationForm job={job} />
            </Reveal>
          </article>

          <aside className="job-detail-aside">
            <Reveal>
              <div className="job-aside-card">
                <p className="eyebrow">At a glance</p>
                <dl>
                  <div><dt>Team</dt><dd>{job.team}</dd></div>
                  <div><dt>Location</dt><dd>{job.location}</dd></div>
                  <div><dt>Type</dt><dd>{job.type}</dd></div>
                  <div><dt>Package</dt><dd>{job.salary}</dd></div>
                </dl>
                <a href="#apply" className="btn btn-primary">Apply for this role <ArrowUpRight size={15} /></a>
              </div>
              <div className="job-aside-note">
                <p>Not the right role?</p>
                <Link to="/careers" className="text-link">See all openings <ArrowUpRight size={14} /></Link>
              </div>
              <div className="job-aside-note">
                <p>Questions about the process?</p>
                <a href="mailto:careers@jawadiftikhar.com" className="text-link">careers@jawadiftikhar.com</a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
