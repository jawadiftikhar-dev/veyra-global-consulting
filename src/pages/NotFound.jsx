import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'The page you are looking for could not be found.',
    noIndex: true,
  });

  return (
    <section className="not-found-page">
      <div className="container not-found-inner">
        <div className="not-found-code" aria-hidden="true">4<span>0</span>4</div>
        <p className="eyebrow">A wrong turn</p>
        <h1>This page is not where it used to be.</h1>
        <p>
          The link may be old, the address may have a typo, or the page may have moved.
          The good work is still nearby.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary"><ArrowLeft size={16} /> Back home</Link>
          <Link to="/search" className="btn btn-ghost"><Search size={16} /> Search the site</Link>
        </div>
        <div className="not-found-links">
          <span>Try one of these</span>
          <Link to="/services">Services <ArrowUpRight size={14} /></Link>
          <Link to="/work">Work <ArrowUpRight size={14} /></Link>
          <Link to="/journal">Journal <ArrowUpRight size={14} /></Link>
          <Link to="/contact">Contact <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </section>
  );
}
