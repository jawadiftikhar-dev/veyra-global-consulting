import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { company, offices, services } from '../data/content';
import { assetUrl, REPOSITORY_URL } from '../config/site';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';

const footerColumns = [
  {
    title: 'Company',
    links: [
      { label: 'About', path: '/about' },
      { label: 'Our team', path: '/team' },
      { label: 'Careers', path: '/careers' },
      { label: 'Partners', path: '/partners' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Work',
    links: [
      { label: 'Portfolio', path: '/work' },
      { label: 'Case studies', path: '/case-studies' },
      { label: 'Industries', path: '/industries' },
      { label: 'Testimonials', path: '/testimonials' },
      { label: 'Pricing', path: '/pricing' },
    ],
  },
  {
    title: 'Insights',
    links: [
      { label: 'Journal', path: '/journal' },
      { label: 'Resources', path: '/resources' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Search', path: '/search' },
      { label: 'Free website template', path: '/free-business-website' },
    ],
  },
];

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('globalyn:open-cookie-settings'));
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="eyebrow">Start something consequential</p>
            <h2>
              Have a decision that <em>can’t wait?</em>
            </h2>
          </div>
          <Link to="/contact" className="footer-cta-link" aria-label="Let’s talk — contact Globalyn">
            <span>Let’s talk</span>
            <ArrowUpRight size={30} aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>{company.description}</p>
            <div className="footer-offices">
              <MapPin size={15} aria-hidden="true" />
              <span>{offices.map((office) => office.city).join(' · ')}</span>
            </div>
            <a href={`mailto:${company.email}`} className="footer-email">
              {company.email}
            </a>
          </div>

          <div className="footer-links">
            {footerColumns.map((column) => (
              <div className="footer-column" key={column.title}>
                <p>{column.title}</p>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer-column footer-services">
              <p>Services</p>
              <ul>
                {services.slice(0, 5).map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>{service.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-newsletter">
          <div>
            <p className="eyebrow">Field notes</p>
            <h3>Useful thinking, occasionally.</h3>
          </div>
          <NewsletterForm dark compact />
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/cookies">Cookies</Link>
            <button type="button" onClick={openCookieSettings}>Cookie settings</button>
            <span>Pakistan · English</span>
          </div>
        </div>
        <div className="footer-credit">
          <p>
            Designed &amp; built by{' '}
            <a href="https://www.jawadiftikhar.com" target="_blank" rel="noreferrer noopener">Jawad Iftikhar</a>
            {' '}·{' '}
            <a href="https://www.jawadiftikhar.com" target="_blank" rel="noreferrer noopener">jawadiftikhar.com</a>
          </p>
          <div className="footer-credit-links">
            <a href={REPOSITORY_URL} target="_blank" rel="noreferrer noopener">
              Download this site <Download size={12} />
            </a>
            <a href={assetUrl('sitemap.xml')}>Sitemap</a>
            <a href={assetUrl('feed.xml')}>RSS</a>
                <a href="https://docs.jawadiftikhar.com/docs/globalyn.html">Documentation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
