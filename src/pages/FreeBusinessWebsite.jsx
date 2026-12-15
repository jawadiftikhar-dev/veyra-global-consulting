import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  Github,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SiteImage } from '../components/Media';
import { Accordion } from '../components/Accordion';
import { usePageMeta } from '../hooks/usePageMeta';
import { breadcrumbSchema, faqSchema, schemaGraph, softwareApplicationSchema } from '../lib/seo';

const GITHUB_URL = 'https://github.com/jawadcraft/globalyn-global-consulting-template';
const ZIP_URL = `${GITHUB_URL}/archive/refs/heads/main.zip`;
const PORTFOLIO_URL = 'https://www.jawadiftikhar.com/projects';
const CONTACT_URL = 'https://www.jawadiftikhar.com#contact';
const WHATSAPP_URL = 'https://wa.me/923076987496';

const included = [
  '30+ ready-made business routes, from services and work to careers, pricing, journal, legal and search',
  'Responsive React layouts with a reusable component and design-token system',
  'Original project imagery, local AVIF/WebP variants and documented asset licensing',
  'Accessible navigation, forms, dialogs, carousels and reduced-motion support',
  'SEO metadata, structured data, sitemap, RSS feed, robots.txt and social image',
  'A GitHub Pages workflow and documentation for building, deploying and customising',
];

const faqs = [
  {
    question: 'Is this business website really free?',
    answer:
      'Yes. The source code is published under the MIT licence, so you can download it, use it commercially, modify it and build your own site from it. The project imagery is owned by Jawad Iftikhar and the fonts are licensed under the SIL Open Font License. See ASSET-LICENSES.md for the full details.',
  },
  {
    question: 'What do I need to run it?',
    answer:
      'You need Node.js and npm. Download the ZIP or clone the repository, run npm install, then npm run dev. The README covers the production build and GitHub Pages deployment.',
  },
  {
    question: 'Can I use it for my own business?',
    answer:
      'Yes. Replace the Globalyn content, colours, photography and identity with your own. Keep the MIT licence notice for the code and review the credits for assets you choose to keep.',
  },
  {
    question: 'Can you customise it or build something more advanced for me?',
    answer:
      'Yes. I take on custom website design, full-stack integrations, dashboards, e-commerce and product work. Use the contact links below to start a conversation.',
  },
  {
    question: 'Why does it have so many pages?',
    answer:
      'A real corporate site usually needs more than a landing page. The template includes the supporting pages, states and content structures that make a business site feel complete rather than demonstrative.',
  },
];

export default function FreeBusinessWebsite() {
  usePageMeta({
    title: 'Free Business Website Template',
    description:
      'Download a free, open-source React business website template with 30+ pages, responsive design, SEO, accessibility and GitHub Pages deployment.',
    canonical: '/free-business-website',
    jsonLd: schemaGraph(
      softwareApplicationSchema({
        name: 'Globalyn Free Business Website Template',
        description:
          'An open-source React business website template with 30+ pages, responsive design, SEO and accessible components.',
        path: '/free-business-website',
      }),
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Free business website', path: '/free-business-website' },
      ]),
      faqSchema(faqs),
    ),
  });

  return (
    <>
      <PageHero
        eyebrow="Free & open source"
        title="A free business website you can make yours."
        description="Download the complete Globalyn business website: a production-ready React foundation with 30+ pages, real design systems, accessible components and the deployment workflow already in place."
        breadcrumbs={[{ label: 'Free business website' }]}
        aside={
          <div className="free-hero-note">
            <ShieldCheck size={18} />
            <span>MIT licensed · Free for commercial use</span>
          </div>
        }
      />

      <section className="section free-site-section">
        <div className="container free-site-intro-grid">
          <Reveal className="free-site-art">
            <SiteImage
              id="page-careers"
              className="free-site-photo"
              sizes="(max-width: 1020px) 100vw, 50vw"
            />
            <div className="free-site-art-caption">
              <span>Globalyn / open source</span>
              <span>Built with React + Vite</span>
            </div>
          </Reveal>
          <Reveal className="free-site-copy" delay={80}>
            <p className="eyebrow">What you get</p>
            <h2>More than a landing page.</h2>
            <p>
              This is the same multi-page site used for the Globalyn corporate experience: a complete
              system of layouts, interactions, content patterns and technical foundations that you
              can adapt to your own business.
            </p>
            <ul className="free-site-checks">
              {included.map((item) => (
                <li key={item}><Check size={15} aria-hidden="true" /> {item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="free-site-stats">
        <div className="container free-site-stats-grid">
          <div><strong>30+</strong><span>business routes</span></div>
          <div><strong>32</strong><span>original project images</span></div>
          <div><strong>176</strong><span>responsive image variants</span></div>
          <div><strong>MIT</strong><span>open-source licence</span></div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container free-download-grid">
          <Reveal className="free-download-card">
            <div className="free-card-icon"><Download size={22} /></div>
            <p className="eyebrow">Download</p>
            <h2>Take the whole thing.</h2>
            <p>
              Clone the repository for the full project history, or download the latest ZIP if you
              want to start immediately.
            </p>
            <div className="free-download-actions">
              <a href={ZIP_URL} className="btn btn-primary" target="_blank" rel="noreferrer noopener">
                Download ZIP <Download size={16} />
              </a>
              <a href={GITHUB_URL} className="btn btn-ghost" target="_blank" rel="noreferrer noopener">
                View on GitHub <Github size={16} />
              </a>
            </div>
            <div className="free-code">
              <span>Quick start</span>
              <code>npm install</code>
              <code>npm run dev</code>
            </div>
          </Reveal>

          <Reveal className="free-hire-card" delay={80}>
            <div className="free-card-icon"><Sparkles size={22} /></div>
            <p className="eyebrow">Make it yours</p>
            <h2>Want a fully custom version?</h2>
            <p>
              I’m Jawad Iftikhar, a frontend developer and UI/UX designer. I build premium business
              websites, dashboards, e-commerce experiences and full integrations. If you want this
              site adapted to your brand, or something entirely new, let’s talk.
            </p>
            <div className="free-hire-links">
              <a href={CONTACT_URL} target="_blank" rel="noreferrer noopener">
                <BriefcaseBusiness size={16} /> Hire me <ArrowUpRight size={14} />
              </a>
              <a href="mailto:hello@jawadiftikhar.com">
                <Mail size={16} /> hello@jawadiftikhar.com
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer noopener">
                <MessageCircle size={16} /> WhatsApp +92 307 6987496
              </a>
              <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer noopener">
                <Code2 size={16} /> See all my projects <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container free-feature-grid">
          <Reveal>
            <p className="eyebrow">Built for the real world</p>
            <h2>Design, performance and the details that matter.</h2>
            <p className="free-feature-lead">
              The template is designed to be more than a starting point. It includes the unglamorous
              pieces that make a site survive contact with real content and real users.
            </p>
          </Reveal>
          <div className="free-feature-list">
            <Reveal className="free-feature-item" delay={40}>
              <Search size={20} /><h3>Searchable by design</h3>
              <p>Structured metadata, JSON-LD, sitemap, RSS, semantic headings and an internal search experience.</p>
            </Reveal>
            <Reveal className="free-feature-item" delay={80}>
              <Smartphone size={20} /><h3>Responsive from 360px up</h3>
              <p>Fluid layouts, touch-safe controls, mobile navigation and responsive images rather than a desktop page squeezed down.</p>
            </Reveal>
            <Reveal className="free-feature-item" delay={120}>
              <ShieldCheck size={20} /><h3>Accessible foundations</h3>
              <p>Keyboard paths, visible focus, labelled controls, reduced-motion support and semantic landmarks throughout.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container free-faq-grid">
          <Reveal>
            <p className="eyebrow">Before you download</p>
            <h2>A few honest answers.</h2>
            <p>Still unsure? Email me or send a WhatsApp message. I’m happy to point you in the right direction.</p>
            <Link to="/contact" className="text-link">Contact Globalyn <ArrowUpRight size={14} /></Link>
          </Reveal>
          <Reveal delay={80}>
            <Accordion items={faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
