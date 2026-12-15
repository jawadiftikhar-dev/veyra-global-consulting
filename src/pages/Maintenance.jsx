import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail } from 'lucide-react';
import { Logo } from '../components/Logo';
import { NewsletterForm } from '../components/NewsletterForm';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Maintenance() {
  usePageMeta({
    title: 'Scheduled maintenance',
    description: 'Globalyn is making a few improvements. We will be back shortly.',
    noIndex: true,
  });

  return (
    <div className="maintenance-page">
      <header className="maintenance-header">
        <Logo />
        <span className="maintenance-status"><i /> Planned maintenance</span>
      </header>
      <main className="maintenance-main">
        <div className="maintenance-art" aria-hidden="true">
          <span className="maintenance-orbit maintenance-orbit-a" />
          <span className="maintenance-orbit maintenance-orbit-b" />
          <span className="maintenance-orbit maintenance-orbit-c" />
          <span className="maintenance-dot" />
          <span className="maintenance-code">GLN / SYSTEM</span>
        </div>
        <div className="maintenance-copy">
          <p className="eyebrow">A short pause</p>
          <h1>We’re making a few improvements.</h1>
          <p>
            The site is briefly unavailable while we make some changes. The work continues, and so
            does the conversation. If you need us now, email hello@jawadiftikhar.com.
          </p>
          <div className="maintenance-meta">
            <span><Clock size={15} /> Expected back by 14:00 GMT</span>
            <a href="mailto:hello@jawadiftikhar.com"><Mail size={15} /> hello@jawadiftikhar.com</a>
          </div>
          <div className="maintenance-newsletter">
            <p>Leave your email and we’ll send a note when we’re back.</p>
            <NewsletterForm compact />
          </div>
          <Link to="/" className="text-link">Try the homepage <ArrowUpRight size={15} /></Link>
        </div>
      </main>
      <footer className="maintenance-footer">
        <span>© {new Date().getFullYear()} Globalyn Global Advisory Limited</span>
        <span>Islamabad · Karachi · Lahore · Peshawar</span>
      </footer>
    </div>
  );
}
