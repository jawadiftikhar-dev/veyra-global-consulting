import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { MetaContext } from './context/MetaContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Industries from './pages/Industries';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Pricing from './pages/Pricing';
import Team from './pages/Team';
import Testimonials from './pages/Testimonials';
import Journal from './pages/Journal';
import JournalPost from './pages/JournalPost';
import Careers from './pages/Careers';
import JobDetail from './pages/JobDetail';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Partners from './pages/Partners';
import Resources from './pages/Resources';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import SearchPage from './pages/SearchPage';
import FreeBusinessWebsite from './pages/FreeBusinessWebsite';
import Maintenance from './pages/Maintenance';
import NotFound from './pages/NotFound';

/**
 * Build-time renderer used to prerender every route in the sitemap. Each render
 * also collects the metadata that the page's usePageMeta call would apply.
 */
export function renderRoute(route) {
  const collector = { path: route, entries: [] };
  const html = renderToString(
    <StaticRouter location={route}>
      <ThemeProvider>
        <ToastProvider>
          <MetaContext.Provider value={collector}>
            <Routes>
              <Route path="/maintenance" element={<Maintenance />} />
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route path="services/:slug" element={<ServiceDetail />} />
                <Route path="industries" element={<Industries />} />
                <Route path="solutions" element={<Navigate to="/industries" replace />} />
                <Route path="work" element={<Portfolio />} />
                <Route path="work/:slug" element={<ProjectDetail />} />
                <Route path="portfolio" element={<Navigate to="/work" replace />} />
                <Route path="case-studies" element={<CaseStudies />} />
                <Route path="case-studies/:slug" element={<CaseStudyDetail />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="team" element={<Team />} />
                <Route path="testimonials" element={<Testimonials />} />
                <Route path="journal" element={<Journal />} />
                <Route path="journal/:slug" element={<JournalPost />} />
                <Route path="blog" element={<Navigate to="/journal" replace />} />
                <Route path="careers" element={<Careers />} />
                <Route path="careers/:slug" element={<JobDetail />} />
                <Route path="contact" element={<Contact />} />
                <Route path="faq" element={<FAQ />} />
                <Route path="partners" element={<Partners />} />
                <Route path="resources" element={<Resources />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="terms" element={<Terms />} />
                <Route path="cookies" element={<Cookies />} />
                <Route path="search" element={<SearchPage />} />
                <Route path="free-business-website" element={<FreeBusinessWebsite />} />
                <Route path="404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </MetaContext.Provider>
        </ToastProvider>
      </ThemeProvider>
    </StaticRouter>,
  );

  return { html, meta: collector.entries.at(-1) || null };
}
