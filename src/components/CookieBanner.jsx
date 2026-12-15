import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Settings2, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const STORAGE_KEY = 'globalyn-cookie-consent';

function readConsent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState('banner');
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    if (!readConsent()) {
      const timer = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const openSettings = () => {
      const saved = readConsent();
      setAnalytics(Boolean(saved?.analytics));
      setMarketing(Boolean(saved?.marketing));
      setView('preferences');
      setVisible(true);
    };
    window.addEventListener('globalyn:open-cookie-settings', openSettings);
    return () => window.removeEventListener('globalyn:open-cookie-settings', openSettings);
  }, []);

  const save = (preferences, message) => {
    const payload = { necessary: true, ...preferences, updatedAt: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Consent still applies for the session.
    }
    setVisible(false);
    setView('banner');
    notify(message, 'success', { title: 'Cookie preferences saved' });
  };

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Cookie preferences" role="dialog" aria-modal="false">
      <div className="cookie-icon" aria-hidden="true">
        {view === 'banner' ? <Cookie size={22} /> : <Settings2 size={22} />}
      </div>
      <div className="cookie-copy">
        {view === 'banner' ? (
          <>
            <strong>Your choice, clearly explained.</strong>
            <p>
              We use essential cookies to run this site and optional ones to understand how it is used.
              Read our <Link to="/cookies">cookie policy</Link>.
            </p>
          </>
        ) : (
          <>
            <strong>Cookie preferences</strong>
            <p>Choose what we may use beyond the cookies required for this site to work.</p>
            <div className="cookie-options">
              <label>
                <span>
                  <strong>Essential</strong>
                  <small>Always active · security and core functionality</small>
                </span>
                <input type="checkbox" checked disabled />
              </label>
              <label>
                <span>
                  <strong>Analytics</strong>
                  <small>Helps us understand which content is useful</small>
                </span>
                <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
              </label>
              <label>
                <span>
                  <strong>Marketing</strong>
                  <small>Measures campaigns and relevant content</small>
                </span>
                <input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} />
              </label>
            </div>
          </>
        )}
      </div>
      <div className="cookie-actions">
        {view === 'banner' ? (
          <>
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => save({ analytics: false, marketing: false }, 'Only essential cookies will be used.')}
            >
              Essential only
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setView('preferences')}>
              Preferences
            </button>
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={() => save({ analytics: true, marketing: true }, 'All optional cookies are enabled.')}
            >
              Accept all
            </button>
          </>
        ) : (
          <>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setView('banner')}>
              Back
            </button>
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={() => save({ analytics, marketing }, 'Your cookie choices have been applied.')}
            >
              Save choices
            </button>
          </>
        )}
        <button
          type="button"
          className="cookie-dismiss icon-button"
          onClick={() => setVisible(false)}
          aria-label="Close cookie banner"
        >
          <X size={16} />
        </button>
      </div>
    </aside>
  );
}
