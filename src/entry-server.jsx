import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';

/**
 * Build-time render used to prerender the home route. The rest of the app
 * remains client-routed and is served from the app.html shell.
 */
export function renderHome() {
  return renderToString(
    <StaticRouter location="/">
      <ThemeProvider>
        <ToastProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
            </Route>
          </Routes>
        </ToastProvider>
      </ThemeProvider>
    </StaticRouter>,
  );
}
