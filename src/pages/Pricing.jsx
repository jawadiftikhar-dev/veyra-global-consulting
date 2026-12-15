import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PricingCalculator } from '../components/PricingCalculator';
import { Accordion } from '../components/Accordion';
import { pricing } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const pricingFaqs = [
  {
    question: 'How firm is the calculator estimate?',
    answer:
      'It is a planning aid, not a quote. It reflects typical team shape, duration and add-ons. After a short conversation we will propose a scope, fee and set of outcomes in writing.',
  },
  {
    question: 'Can we start smaller than a Sprint?',
    answer:
      'Yes. A 90-minute advisory session or a one-week diagnostic is sometimes the right first step. Tell us what you need and we will be honest about the smallest useful engagement.',
  },
  {
    question: 'Do you work on success-based fees?',
    answer:
      'Occasionally, for the right partnership. Core fees are fixed or capped time-and-materials. We are open to linking part of the fee to agreed outcomes where they can be measured fairly.',
  },
  {
    question: 'What is included in expenses?',
    answer:
      'Travel and third-party costs are charged at cost and agreed in advance. For most Islamabad-based work, there are no additional expenses.',
  },
];

export default function Pricing() {
  usePageMeta({
    title: 'Pricing',
    description:
      'Explore Globalyn’s ways to work together: focused sprints, multidisciplinary builds and ongoing partnerships, with an indicative pricing calculator.',
  });

  return (
    <>
      <PageHero
        eyebrow="Ways to work"
        title="Clear scope. Honest economics."
        description="Three ways to start, built around the outcome rather than a rate card. Every engagement is scoped in the open."
        breadcrumbs={[{ label: 'Pricing' }]}
      />

      <section className="section pricing-packages-section">
        <div className="container">
          <div className="pricing-packages-grid">
            {pricing.packages.map((pkg, index) => (
              <Reveal className={`pricing-package ${pkg.featured ? 'pricing-package-featured' : ''}`} key={pkg.name} delay={index * 60}>
                {pkg.featured && <span className="pricing-popular">Most common</span>}
                <p className="eyebrow">{pkg.eyebrow}</p>
                <h2>{pkg.name}</h2>
                <div className="pricing-price">
                  <strong>{pkg.price}</strong>
                  <span>{pkg.priceNote}</span>
                </div>
                <p className="pricing-duration">{pkg.duration}</p>
                <p className="pricing-description">{pkg.description}</p>
                <ul>
                  {pkg.features.map((feature) => (
                    <li key={feature}><Check size={14} aria-hidden="true" /> {feature}</li>
                  ))}
                </ul>
                <Link to={`/contact?service=${encodeURIComponent(pkg.name)}`} className={`btn ${pkg.featured ? 'btn-light' : 'btn-ghost'}`}>
                  {pkg.cta} <ArrowUpRight size={15} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <SectionHeading
            eyebrow="Compare"
            title="What changes as the work deepens."
            description="A simple view of the difference. The final shape is always designed with you."
          />
          <div className="pricing-table-wrap">
            <table className="pricing-table">
              <caption className="sr-only">Comparison of Globalyn engagement packages</caption>
              <thead>
                <tr>
                  <th scope="col">Included</th>
                  <th scope="col">Sprint</th>
                  <th scope="col">Build</th>
                  <th scope="col">Partner</th>
                </tr>
              </thead>
              <tbody>
                {pricing.comparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td>{row.sprint}</td>
                    <td>{row.build}</td>
                    <td>{row.partner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-rule pricing-calculator-section">
        <div className="container">
          <SectionHeading
            eyebrow="Calculator"
            title="Shape a first estimate."
            description="Adjust the focus, team and duration to see an indicative range. It is not a quote, but it is a useful place to start."
          />
          <PricingCalculator />
        </div>
      </section>

      <section className="section section-rule">
        <div className="container pricing-faq-grid">
          <Reveal>
            <p className="eyebrow">Commercial questions</p>
            <h2>The details that matter.</h2>
            <p>If your question is not here, ask us directly. We would rather be clear early.</p>
            <Link to="/contact" className="text-link">Ask a question <ArrowUpRight size={15} /></Link>
          </Reveal>
          <Reveal delay={80}>
            <Accordion items={pricingFaqs} defaultOpen={null} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
