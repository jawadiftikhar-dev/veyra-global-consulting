import { useState } from 'react';
import { Check, LoaderCircle, UploadCloud } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const initial = {
  name: '',
  email: '',
  phone: '',
  linkedin: '',
  portfolio: '',
  note: '',
  file: null,
  consent: false,
};

export function ApplicationForm({ job }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');
  const { notify } = useToast();

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
  };

  const handleFile = (file) => {
    if (!file) {
      update('file', null);
      return;
    }
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      setErrors((current) => ({ ...current, file: 'Please upload a PDF, DOC or DOCX file.' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((current) => ({ ...current, file: 'Please keep your file under 5 MB.' }));
      return;
    }
    update('file', file);
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please add your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.linkedin && !/^https?:\/\//.test(form.linkedin)) next.linkedin = 'Use a full URL, including https://.';
    if (form.note.trim().length < 40) next.note = 'Tell us a little more: at least 40 characters.';
    if (!form.file) next.file = 'Please attach your CV or résumé.';
    if (!form.consent) next.consent = 'Please confirm how we may use your application.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('loading');
    window.setTimeout(() => {
      const ref = `APP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setReference(ref);
      setStatus('success');
      notify('Your application has been received.', 'success', { title: 'Application sent' });
    }, 1000);
  };

  if (status === 'success') {
    return (
      <div className="form-success form-success-inline">
        <span className="form-success-icon"><Check size={24} /></span>
        <p className="eyebrow">Application received</p>
        <h2>Thank you, {form.name.split(' ')[0]}.</h2>
        <p>
          We have your application for <strong>{job.title}</strong>. Our talent team reviews every submission
          personally and will respond within 10 working days. Reference: <strong>{reference}</strong>.
        </p>
      </div>
    );
  }

  return (
    <form className="application-form" onSubmit={submit} noValidate>
      <div className="application-grid">
        <div className="form-field">
          <label htmlFor="app-name">Full name</label>
          <input id="app-name" value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" aria-invalid={Boolean(errors.name)} />
          {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="app-email">Email</label>
          <input id="app-email" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="app-phone">Phone <span>Optional</span></label>
          <input id="app-phone" type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} autoComplete="tel" />
        </div>
        <div className="form-field">
          <label htmlFor="app-linkedin">LinkedIn <span>Optional</span></label>
          <input id="app-linkedin" type="url" value={form.linkedin} onChange={(event) => update('linkedin', event.target.value)} placeholder="https://" aria-invalid={Boolean(errors.linkedin)} />
          {errors.linkedin && <p className="field-error" role="alert">{errors.linkedin}</p>}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="app-portfolio">Portfolio or website <span>Optional</span></label>
        <input id="app-portfolio" type="url" value={form.portfolio} onChange={(event) => update('portfolio', event.target.value)} placeholder="https://" />
      </div>
      <div className="form-field">
        <label htmlFor="app-note">Why this role?</label>
        <textarea
          id="app-note"
          rows={5}
          value={form.note}
          onChange={(event) => update('note', event.target.value)}
          placeholder="Tell us about the work you’ve done and what draws you to this role…"
          aria-invalid={Boolean(errors.note)}
        />
        {errors.note && <p className="field-error" role="alert">{errors.note}</p>}
      </div>
      <div className="form-field">
        <label htmlFor="app-file">CV or résumé</label>
        <label className={`file-drop ${form.file ? 'has-file' : ''}`} htmlFor="app-file">
          <UploadCloud size={22} aria-hidden="true" />
          <span>{form.file ? form.file.name : 'Choose a PDF, DOC or DOCX file (max 5 MB)'}</span>
          <input
            id="app-file"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
        </label>
        {errors.file && <p className="field-error" role="alert">{errors.file}</p>}
      </div>
      <label className="checkbox-field">
        <input type="checkbox" checked={form.consent} onChange={(event) => update('consent', event.target.checked)} />
        <span>I agree that Globalyn may store and use my application for recruitment purposes for up to 12 months.</span>
      </label>
      {errors.consent && <p className="field-error" role="alert">{errors.consent}</p>}
      <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
        {status === 'loading' ? <><LoaderCircle size={17} className="spin" /> Submitting…</> : 'Submit application'}
      </button>
    </form>
  );
}
