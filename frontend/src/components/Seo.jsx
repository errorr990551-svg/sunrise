import { createContext, useContext, useEffect } from 'react';
import { absoluteUrl, SITE_NAME, SITE_URL } from '../site';
import { buildSchema } from '../seo/schema';

// The build (src/entry-server.jsx) supplies an object here and turns it into static <head> tags.
export const SeoContext = createContext(null);

const DEFAULT_IMAGE = '/assets/images/og-hero-ss-nipples-workshop.jpg';

// "/assets/images/ss-hex-nipple.webp" -> its 1200x630 JPG used in link previews
const shareImage = (image) => (image ? image.replace(/([^/]+)\.webp$/, 'og-$1.jpg') : DEFAULT_IMAGE);

export function headTags(seo) {
  const url = absoluteUrl(seo.path);
  const image = SITE_URL + seo.image;
  return [
    ['title', {}, seo.title],
    ['meta', { name: 'description', content: seo.description }],
    ['meta', { name: 'robots', content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1' }],
    ...(seo.noindex ? [] : [['link', { rel: 'canonical', href: url }]]),
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'en_IN' }],
    ['meta', { property: 'og:title', content: seo.title }],
    ['meta', { property: 'og:description', content: seo.description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ...(seo.noindex ? [] : [['script', { type: 'application/ld+json' }, JSON.stringify(seo.schema).replace(/</g, '\\u003c')]])
  ];
}

export default function Seo({ title, description, path, image, noindex = false, pageType, breadcrumbs, extra }) {
  const collector = useContext(SeoContext);
  const og = shareImage(image);
  const seo = {
    title, description, path, noindex, image: og,
    schema: buildSchema({ path, title, description, image: og, pageType, breadcrumbs, extra })
  };
  if (collector) collector.seo = seo;

  // Keep the tags right when a visitor moves between pages without a reload
  useEffect(() => {
    document.head.querySelectorAll('[data-seo]').forEach((element) => element.remove());
    for (const [tag, attributes, text] of headTags(seo)) {
      const element = document.createElement(tag);
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
      element.setAttribute('data-seo', '');
      if (text) element.textContent = text;
      document.head.appendChild(element);
    }
  }, [path, title]);

  return null;
}
