import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { BackToTop } from './BackToTop';
import { ChatWidget } from './ChatWidget';
import { CookieBanner } from './CookieBanner';
import { PageSkeleton } from './Feedback';

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    // Home ships with critical CSS inlined. The complete stylesheet is only
    // applied once the visitor leaves it, avoiding a late style recalculation
    // and layout shift on the prerendered page.
    const fullStyles = document.getElementById('full-styles');
    if (fullStyles && location.pathname !== '/') fullStyles.media = 'all';

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  return null;
}

export function Layout() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <RouteEffects />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<PageSkeleton />}>
          <div className="page-transition" key={location.pathname}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <ChatWidget />
      <CookieBanner />
    </div>
  );
}
