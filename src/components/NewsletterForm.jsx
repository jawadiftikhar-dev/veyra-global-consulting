import { useState } from 'react';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export function NewsletterForm({ compact = false, dark = false }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const { notify } = useToast();

  const submit = (event) => {
    event.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      notify('You are on the list. Look out for the next Globalyn field note.', 'success', {
        title: 'Subscription confirmed',
      });
    }, 850);
  };

  if (status === 'success') {
    return (
      <div className={`newsletter-success ${dark ? 'newsletter-dark' : ''}`.trim()} role="status">
        <span className="newsletter-success-icon">
          <Check size={18} />
        </span>
        <div>
          <strong>You’re on the list.</strong>
          <p>We’ll send the ideas worth your attention, nothing more.</p>
        </div>
      </div>
    );
  }

  return (
    <form className={`newsletter-form ${compact ? 'newsletter-compact' : ''} ${dark ? 'newsletter-dark' : ''}`.trim()} onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor={compact ? 'newsletter-compact-email' : 'newsletter-email'}>
        Work email
      </label>
      <div className="newsletter-field">
        <input
          id={compact ? 'newsletter-compact-email' : 'newsletter-email'}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your work email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError('');
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'newsletter-error' : undefined}
          disabled={status === 'loading'}
        />
        <button type="submit" className="newsletter-submit" aria-label="Subscribe to the Globalyn newsletter" disabled={status === 'loading'}>
          {status === 'loading' ? <LoaderCircle size={18} className="spin" /> : <ArrowRight size={18} />}
        </button>
      </div>
      {error && (
        <p className="field-error" id="newsletter-error" role="alert">
          {error}
        </p>
      )}
      <p className="newsletter-note">Occasional field notes. No noise. Unsubscribe anytime.</p>
    </form>
  );
}
