import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, LoaderCircle } from 'lucide-react';
import { services } from '../data/content';
import { useToast } from '../context/ToastContext';

const budgets = ['Under Rs 100K', 'Rs 100K–Rs 300K', 'Rs 300K–Rs 600K', 'Rs 600K+', 'Not sure yet'];
const timelines = ['As soon as possible', 'Within 1–3 months', 'This quarter', 'Exploring for later'];

const steps = [
  { label: 'Focus', title: 'What would you like to move forward?' },
  { label: 'Context', title: 'Tell us a little about the situation.' },
  { label: 'Details', title: 'Who should we speak with?' },
  { label: 'Review', title: 'One last look before you send.' },
];

const initialForm = {
  services: [],
  budget: '',
  company: '',
  project: '',
  timeline: '',
  name: '',
  email: '',
  role: '',
  phone: '',
  consent: false,
};

export function ContactWizard() {
  const [searchParams] = useSearchParams();
  const estimateParam = searchParams.get('estimate');
  const estimateLabel = estimateParam
    ? estimateParam
        .split('-')
        .map((value) => `Rs ${Math.round(Number(value) / 1000).toLocaleString('en-PK')}K`)
        .join('–')
    : '';
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => {
    const requested = searchParams.get('service');
    const match = services.find(
      (service) =>
        service.slug === requested ||
        service.title.toLowerCase() === (requested || '').toLowerCase(),
    );
    return {
      ...initialForm,
      services: match ? [match.title] : [],
      budget: searchParams.get('estimate') ? 'Rs 300K–Rs 600K' : '',
    };
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');
  const { notify } = useToast();

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
  };

  const toggleService = (title) => {
    setForm((current) => ({
      ...current,
      services: current.services.includes(title)
        ? current.services.filter((item) => item !== title)
        : [...current.services, title],
    }));
    setErrors((current) => ({ ...current, services: '' }));
  };

  const validate = (currentStep) => {
    const next = {};
    if (currentStep === 0) {
      if (!form.services.length) next.services = 'Choose at least one area of focus.';
      if (!form.budget) next.budget = 'Choose an indicative budget, or “Not sure yet”.';
    }
    if (currentStep === 1) {
      if (!form.company.trim()) next.company = 'Please add your organisation.';
      if (form.project.trim().length < 20) next.project = 'A little more context helps: at least 20 characters.';
      if (!form.timeline) next.timeline = 'Choose an indicative timeline.';
    }
    if (currentStep === 2) {
      if (!form.name.trim()) next.name = 'Please add your name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = 'Enter a valid work email address.';
      if (!form.consent) next.consent = 'Please confirm you’re happy for us to contact you.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const back = () => setStep((current) => Math.max(current - 1, 0));

  const submit = (event) => {
    event.preventDefault();
    if (!validate(3)) return;
    setStatus('loading');
    window.setTimeout(() => {
      const ref = `GLN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setReference(ref);
      setStatus('success');
      notify('Your inquiry has been received. Our team will be in touch shortly.', 'success', {
        title: 'Message sent',
      });
    }, 1100);
  };

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);

  if (status === 'success') {
    return (
      <div className="form-success">
        <span className="form-success-icon"><Check size={26} /></span>
        <p className="eyebrow">Received</p>
        <h2>Thank you, {form.name.split(' ')[0]}.</h2>
        <p>
          Your inquiry is with our client team. We will respond within one working day. Your reference is{' '}
          <strong>{reference}</strong>.
        </p>
        <div className="form-success-actions">
          <Link to="/work" className="btn btn-primary">Explore our work <ArrowRight size={16} /></Link>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setForm(initialForm);
              setStep(0);
              setStatus('idle');
              setReference('');
            }}
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-wizard">
      <div className="wizard-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="wizard-stepbar" aria-label="Inquiry progress">
        {steps.map((item, index) => (
          <div className={`wizard-step ${index === step ? 'is-current' : ''} ${index < step ? 'is-complete' : ''}`} key={item.label}>
            <span>{index < step ? <Check size={13} /> : String(index + 1).padStart(2, '0')}</span>
            <small>{item.label}</small>
          </div>
        ))}
      </div>

      <form onSubmit={submit} noValidate>
        <div className="wizard-heading">
          <p className="eyebrow">Step {step + 1} of {steps.length}</p>
          <h2>{steps[step].title}</h2>
        </div>

        {step === 0 && (
          <div className="wizard-fields">
            {estimateLabel && (
              <p className="wizard-prefill-note">
                Carried over from the pricing calculator: <strong>{estimateLabel}</strong> indicative range. We will refine it together.
              </p>
            )}
            <fieldset className="field-group">
              <legend>Where do you need help? <span>Select all that apply</span></legend>
              <div className="choice-grid choice-grid-services">
                {services.map((service) => (
                  <label className={`choice-card ${form.services.includes(service.title) ? 'is-selected' : ''}`} key={service.slug}>
                    <input
                      type="checkbox"
                      checked={form.services.includes(service.title)}
                      onChange={() => toggleService(service.title)}
                    />
                    <span className="choice-check"><Check size={13} /></span>
                    <strong>{service.title}</strong>
                    <small>{service.eyebrow}</small>
                  </label>
                ))}
              </div>
              {errors.services && <p className="field-error" role="alert">{errors.services}</p>}
            </fieldset>

            <fieldset className="field-group">
              <legend>Indicative budget</legend>
              <div className="choice-pills">
                {budgets.map((budget) => (
                  <label className={`choice-pill ${form.budget === budget ? 'is-selected' : ''}`} key={budget}>
                    <input
                      type="radio"
                      name="budget"
                      value={budget}
                      checked={form.budget === budget}
                      onChange={() => update('budget', budget)}
                    />
                    {budget}
                  </label>
                ))}
              </div>
              {errors.budget && <p className="field-error" role="alert">{errors.budget}</p>}
            </fieldset>
          </div>
        )}

        {step === 1 && (
          <div className="wizard-fields">
            <div className="field-row">
              <div className="form-field">
                <label htmlFor="contact-company">Organisation</label>
                <input
                  id="contact-company"
                  value={form.company}
                  onChange={(event) => update('company', event.target.value)}
                  placeholder="Your company or institution"
                  aria-invalid={Boolean(errors.company)}
                />
                {errors.company && <p className="field-error" role="alert">{errors.company}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="contact-timeline">Timeline</label>
                <select
                  id="contact-timeline"
                  value={form.timeline}
                  onChange={(event) => update('timeline', event.target.value)}
                  aria-invalid={Boolean(errors.timeline)}
                >
                  <option value="">Select a timeline</option>
                  {timelines.map((timeline) => <option key={timeline}>{timeline}</option>)}
                </select>
                {errors.timeline && <p className="field-error" role="alert">{errors.timeline}</p>}
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="contact-project">What are you trying to achieve?</label>
              <textarea
                id="contact-project"
                rows={6}
                maxLength={600}
                value={form.project}
                onChange={(event) => update('project', event.target.value)}
                placeholder="The context, the decision in front of you, and what a good outcome would look like…"
                aria-invalid={Boolean(errors.project)}
              />
              <div className="field-hint-row">
                {errors.project ? <p className="field-error" role="alert">{errors.project}</p> : <span>Please avoid sharing sensitive information at this stage.</span>}
                <span>{form.project.length}/600</span>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="wizard-fields">
            <div className="field-row">
              <div className="form-field">
                <label htmlFor="contact-name">Full name</label>
                <input
                  id="contact-name"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Work email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
              </div>
            </div>
            <div className="field-row">
              <div className="form-field">
                <label htmlFor="contact-role">Role <span>Optional</span></label>
                <input
                  id="contact-role"
                  value={form.role}
                  onChange={(event) => update('role', event.target.value)}
                  autoComplete="organization-title"
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Phone <span>Optional</span></label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  autoComplete="tel"
                />
              </div>
            </div>
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(event) => update('consent', event.target.checked)}
                aria-invalid={Boolean(errors.consent)}
              />
              <span>
                I’m happy for Globalyn to contact me about this inquiry. I have read the{' '}
                <Link to="/privacy">privacy notice</Link>.
              </span>
            </label>
            {errors.consent && <p className="field-error" role="alert">{errors.consent}</p>}
          </div>
        )}

        {step === 3 && (
          <div className="wizard-review">
            <div className="review-group">
              <div className="review-heading">
                <h3>Focus</h3>
                <button type="button" onClick={() => setStep(0)}>Edit</button>
              </div>
              <p>{form.services.join(' · ')}</p>
              <p>{form.budget} indicative budget</p>
            </div>
            <div className="review-group">
              <div className="review-heading">
                <h3>Context</h3>
                <button type="button" onClick={() => setStep(1)}>Edit</button>
              </div>
              <p><strong>{form.company}</strong> · {form.timeline}</p>
              <p className="review-long">{form.project}</p>
            </div>
            <div className="review-group">
              <div className="review-heading">
                <h3>Contact</h3>
                <button type="button" onClick={() => setStep(2)}>Edit</button>
              </div>
              <p><strong>{form.name}</strong>{form.role ? ` · ${form.role}` : ''}</p>
              <p>{form.email}{form.phone ? ` · ${form.phone}` : ''}</p>
            </div>
          </div>
        )}

        <div className="wizard-actions">
          {step > 0 ? (
            <button type="button" className="btn btn-ghost" onClick={back}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : <span />}
          {step < steps.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={next}>
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
              {status === 'loading' ? <><LoaderCircle size={17} className="spin" /> Sending…</> : <>Send inquiry <CheckCircle2 size={17} /></>}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
