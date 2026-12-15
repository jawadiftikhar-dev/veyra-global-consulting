import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ContactWizard } from '../components/ContactWizard';
import { InteractiveMap } from '../components/InteractiveMap';
import { company, offices } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const directContacts = [
  { label: 'New business', email: 'hello@jawadiftikhar.com', note: 'A new inquiry, partnership or general question.' },
  { label: 'Careers', email: 'careers@jawadiftikhar.com', note: 'Roles, applications and early careers.' },
  { label: 'Media', email: 'media@jawadiftikhar.com', note: 'Press, speaking and interview requests.' },
  { label: 'Privacy', email: 'privacy@jawadiftikhar.com', note: 'Data requests and privacy questions.' },
];

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description:
      'Start a conversation with Globalyn. Offices in Islamabad, Karachi, Lahore and Peshawar, with a team that replies within one working day.',
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s start with the real question."
        description="Tell us what is in front of you. We will come back with a point of view, not a sales sequence."
        breadcrumbs={[{ label: 'Contact' }]}
        aside={
          <div className="contact-hero-note">
            <Clock size={17} />
            <span>We reply within one working day.</span>
          </div>
        }
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <p className="eyebrow">Direct lines</p>
            <h2>Talk to a person.</h2>
            <div className="contact-primary">
              <a href={`mailto:${company.email}`} className="contact-primary-link">
                <Mail size={18} />
                <span>{company.email}</span>
                <ArrowUpRight size={16} />
              </a>
              <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`} className="contact-primary-link">
                <Phone size={18} />
                <span>{company.phone}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="contact-direct-list">
              {directContacts.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <a href={`mailto:${item.email}`}>{item.email}</a>
                  <p>{item.note}</p>
                </div>
              ))}
            </div>
            <div className="contact-office-mini">
              {offices.map((office) => (
                <div key={office.id}><strong>{office.city}</strong><span>{office.country}</span></div>
              ))}
            </div>
            <Link to="/faq" className="text-link">Read common questions <ArrowUpRight size={15} /></Link>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={80}>
            <ContactWizard />
          </Reveal>
        </div>
      </section>

      <section className="section section-rule contact-map-section">
        <div className="container">
          <div className="contact-map-heading">
            <div>
              <p className="eyebrow">Find us</p>
              <h2>Four cities. One conversation.</h2>
            </div>
            <p>Our teams work globally. Select an office to see the details.</p>
          </div>
          <Reveal>
            <InteractiveMap />
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="contact-chat-band">
            <span className="contact-chat-icon"><MessageCircle size={22} /></span>
            <div><h3>Prefer a quicker question?</h3><p>Use the chat in the corner. Our digital assistant can point you in the right direction.</p></div>
            <Link to="/resources" className="btn btn-ghost">Browse resources <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
