import { SITE_NAME, SITE_URL, absoluteUrl } from '../site';

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const organization = {
  '@type': 'LocalBusiness',
  '@id': ORG_ID,
  name: SITE_NAME,
  description: 'Manufacturer, stockist and exporter of stainless steel, mild steel and brass pipe nipples, fittings and CNC-machined parts in Ahmedabad, India.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/images/logo.svg`,
  image: `${SITE_URL}/assets/images/og-hero-ss-nipples-workshop.jpg`,
  telephone: '+91-62641-31446',
  email: 'info@sunrise.industries',
  foundingDate: '2010',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '125-41, Small Scale Co Op Ind Estate Ltd, B/H Ajit Mill, Rakhiyal Road',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    postalCode: '380023',
    addressCountry: 'IN'
  },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'sales', telephone: '+91-62641-31446', email: 'sales@sunrise.industries', areaServed: 'IN' },
    { '@type': 'ContactPoint', contactType: 'export sales', telephone: '+91-97830-43132', email: 'exports@sunrise.industries' }
  ],
  knowsAbout: ['Stainless steel pipe nipples', 'BSP and NPT pipe threads', 'SS 304 and SS 316', 'CNC turning', 'ASTM A733', 'ASME B16.5 flanges']
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID }
};

export const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } }))
});

export const itemListSchema = (name, items) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: absoluteUrl(item.path) }))
});

export const serviceSchema = ({ name, description, path, areaServed }) => ({
  '@type': 'Service',
  name,
  description,
  url: absoluteUrl(path),
  serviceType: name,
  provider: { '@id': ORG_ID },
  areaServed
});

// One connected graph per page: company, website, page, breadcrumbs and anything page-specific.
export function buildSchema({ path, title, description, image, pageType = 'WebPage', breadcrumbs = [], extra = [] }) {
  const url = absoluteUrl(path);
  const page = {
    '@type': pageType,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: SITE_URL + image }
  };
  const graph = [organization, website, page];
  if (breadcrumbs.length > 0) {
    page.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [{ name: 'Home', path: '/' }, ...breadcrumbs].map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, name: crumb.name, item: absoluteUrl(crumb.path)
      }))
    });
  }
  return { '@context': 'https://schema.org', '@graph': [...graph, ...extra] };
}
