import { useContext, useEffect } from 'react';
import { BASE_PATH, DEFAULT_DESCRIPTION, SITE_URL } from '../config/site';
import { MetaContext } from '../context/MetaContext';

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Keeps the document title, description, social metadata, canonical URL and
 * page-level structured data in sync with the current route.
 */
export function usePageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  type = 'website',
  image = '/og-image.jpg',
  canonical,
  jsonLd,
  noIndex = false,
  publishedTime,
  modifiedTime,
}) {
  const collector = useContext(MetaContext);
  if (collector) {
    collector.entries.push({
      title,
      description,
      type,
      image,
      canonical,
      jsonLd,
      noIndex,
      publishedTime,
      modifiedTime,
      path: canonical || collector.path,
    });
  }

  useEffect(() => {
    const fullTitle = title ? `${title} | Globalyn` : 'Globalyn — Clarity for consequential decisions';
    const locationPath = window.location.pathname;
    const rawPath = BASE_PATH && locationPath.startsWith(BASE_PATH)
      ? locationPath.slice(BASE_PATH.length) || '/'
      : locationPath;
    const appPath = rawPath.length > 1 ? rawPath.replace(/\/$/, '') : '/';
    const path = canonical || appPath;
    const pageUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', pageUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:site_name', 'Globalyn');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
    if (publishedTime) upsertMeta('property', 'article:published_time', publishedTime);
    if (modifiedTime) upsertMeta('property', 'article:modified_time', modifiedTime);
    upsertLink('canonical', pageUrl);

    const schema = jsonLd || {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: fullTitle,
      description,
      url: pageUrl,
      isPartOf: { '@type': 'WebSite', name: 'Globalyn', url: SITE_URL },
    };
    let script = document.getElementById('page-structured-data');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'page-structured-data';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, [canonical, description, image, jsonLd, modifiedTime, noIndex, publishedTime, title, type]);
}
