import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import { services } from '../data/content';

const baseRates = {
  'strategy-transformation': 11200000,
  'digital-product-engineering': 19250000,
  'data-ai': 21700000,
  'customer-experience': 14700000,
  'cybersecurity-resilience': 16800000,
  'operations-excellence': 13300000,
};

const addOns = [
  { id: 'research', label: 'Customer or stakeholder research', price: 2000000 },
  { id: 'change', label: 'Change and capability support', price: 2500000 },
  { id: 'assurance', label: 'Board or executive assurance', price: 1500000 },
];

const formatPkr = (value) => {
  if (value >= 10000000) {
    return `Rs ${(value / 1000000).toFixed(1).replace('.0', '')}M`;
  }
  return `Rs ${Math.round(value / 1000)}K`;
};

export function PricingCalculator() {
  const [serviceSlug, setServiceSlug] = useState('strategy-transformation');
  const [teamSize, setTeamSize] = useState(4);
  const [weeks, setWeeks] = useState(8);
  const [selectedAddOns, setSelectedAddOns] = useState(['research']);

  const service = services.find((item) => item.slug === serviceSlug) || services[0];

  const estimate = useMemo(() => {
    const base = baseRates[serviceSlug] || 14000000;
    const teamFactor = 1 + (teamSize - 2) * 0.14;
    const durationFactor = 1 + (weeks - 4) * 0.035;
    const addOnTotal = addOns
      .filter((addOn) => selectedAddOns.includes(addOn.id))
      .reduce((total, addOn) => total + addOn.price, 0);
    const lower = Math.round((base * teamFactor * durationFactor + addOnTotal) / 1000) * 1000;
    return { lower, upper: Math.round((lower * 1.32) / 1000) * 1000 };
  }, [selectedAddOns, serviceSlug, teamSize, weeks]);

  const toggleAddOn = (id) => {
    setSelectedAddOns((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <div className="pricing-calculator">
      <div className="calculator-header">
        <span className="calculator-icon"><Calculator size={21} /></span>
        <div>
          <p className="eyebrow">Indicative pricing</p>
          <h3>Shape an engagement</h3>
        </div>
      </div>
      <div className="calculator-body">
        <div className="calculator-controls">
          <div className="calculator-field">
            <label htmlFor="calculator-service">Primary focus</label>
            <select id="calculator-service" value={serviceSlug} onChange={(event) => setServiceSlug(event.target.value)}>
              {services.map((item) => <option value={item.slug} key={item.slug}>{item.title}</option>)}
            </select>
          </div>
          <div className="calculator-range">
            <div className="range-label">
              <label htmlFor="calculator-team">Core team</label>
              <span>{teamSize} specialists</span>
            </div>
            <input
              id="calculator-team"
              type="range"
              min="2"
              max="8"
              step="1"
              value={teamSize}
              onChange={(event) => setTeamSize(Number(event.target.value))}
            />
            <div className="range-scale"><span>2</span><span>8</span></div>
          </div>
          <div className="calculator-range">
            <div className="range-label">
              <label htmlFor="calculator-weeks">Duration</label>
              <span>{weeks} weeks</span>
            </div>
            <input
              id="calculator-weeks"
              type="range"
              min="4"
              max="20"
              step="2"
              value={weeks}
              onChange={(event) => setWeeks(Number(event.target.value))}
            />
            <div className="range-scale"><span>4</span><span>20</span></div>
          </div>
          <fieldset className="calculator-addons">
            <legend>Add capability</legend>
            {addOns.map((addOn) => (
              <label key={addOn.id}>
                <input
                  type="checkbox"
                  checked={selectedAddOns.includes(addOn.id)}
                  onChange={() => toggleAddOn(addOn.id)}
                />
                <span>{addOn.label}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <aside className="calculator-summary" aria-live="polite">
          <p>Your indicative investment</p>
          <strong>{formatPkr(estimate.lower)}–{formatPkr(estimate.upper)}</strong>
          <span>Excludes sales tax and expenses. A scope conversation will refine this.</span>
          <dl>
            <div><dt>Focus</dt><dd>{service.title}</dd></div>
            <div><dt>Team</dt><dd>{teamSize} specialists</dd></div>
            <div><dt>Duration</dt><dd>{weeks} weeks</dd></div>
            <div><dt>Add-ons</dt><dd>{selectedAddOns.length || 'None'}</dd></div>
          </dl>
          <Link
            to={`/contact?service=${service.slug}&estimate=${estimate.lower}-${estimate.upper}`}
            className="btn btn-primary"
          >
            Discuss this scope <ArrowRight size={16} />
          </Link>
          <p className="calculator-note">This tool is a planning aid, not a quote. Every engagement is scoped to the outcome.</p>
        </aside>
      </div>
    </div>
  );
}
