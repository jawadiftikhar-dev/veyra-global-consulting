import { SITE_NAME, SITE_URL } from '../config/site';

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
};

const absolute = (pathOrUrl) => (pathOrUrl?.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl || ''}`);

export function webPageSchema({ title, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    publisher: organization,
  };
}

export function articleSchema({ title, description, path, image, datePublished, author }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: absolute(image),
    datePublished,
    dateModified: datePublished,
    author: { '@type': 'Person', name: author },
    publisher: organization,
    mainEntityOfPage: `${SITE_URL}${path}`,
    url: `${SITE_URL}${path}`,
  };
}

export function serviceSchema({ service }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    serviceType: service.eyebrow,
    provider: organization,
    areaServed: 'Worldwide',
    url: `${SITE_URL}/services/${service.slug}`,
  };
}

export function jobPostingSchema(job) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.summary,
    datePosted: job.posted,
    employmentType: job.type === 'Contract' ? 'CONTRACTOR' : 'FULL_TIME',
    hiringOrganization: organization,
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
      },
    },
    directApply: true,
    url: `${SITE_URL}/careers/${job.slug}`,
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function creativeWorkSchema({ title, description, path, image, creator = 'Globalyn' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    description,
    image: absolute(image),
    creator: { '@type': 'Organization', name: creator },
    url: `${SITE_URL}${path}`,
    publisher: organization,
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${item.path || ''}`,
    })),
  };
}

export function softwareApplicationSchema({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}${path}`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
    license: 'https://opensource.org/licenses/MIT',
    creator: { '@type': 'Person', name: 'Jawad Iftikhar', url: 'https://www.jawadiftikhar.com' },
  };
}

export function schemaGraph(...nodes) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.map((node) => {
      const { '@context': _context, ...rest } = node;
      return rest;
    }),
  };
}
