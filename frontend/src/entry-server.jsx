import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { SeoContext, headTags } from './components/Seo';
import { categoriesData, productsData } from './data/productsData';
import { states } from './data/locations';
import { productImage } from './data/imageAlts';

export { headTags, categoriesData, productsData, states };
export { SITE_URL } from './site';

const camel = (slug) => slug.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());

// Every indexable page, the module that renders it, the files its content comes from and its own picture
export const pages = [
  { path: '/', module: 'src/pages/Home.jsx' },
  { path: '/products', module: 'src/pages/Products.jsx', data: ['src/data/productsData.js'] },
  ...categoriesData.map((category) => ({ path: `/product-category/${category.slug}`, image: category.image, module: 'src/pages/CategoryDetail.jsx', data: ['src/data/productsData.js', 'src/data/categoryGuides.js', 'src/data/categoryDetails.js', 'src/data/productBulk.js'] })),
  ...Object.keys(productsData).map((slug) => ({ path: `/product/${slug}`, image: productImage(slug), module: 'src/pages/ProductDetail.jsx', data: ['src/data/productsData.js', 'src/data/productBulk.js', 'src/data/bulkTables.js', 'src/data/typeDrawings.js'] })),
  { path: '/bulk-orders', module: 'src/pages/BulkOrders.jsx', data: ['src/data/bulkTables.js'] },
  { path: '/about-us', module: 'src/pages/AboutUs.jsx' },
  { path: '/contact-us', module: 'src/pages/ContactUs.jsx' },
  { path: '/market-area', module: 'src/pages/MarketArea.jsx', data: ['src/data/locations.js'] },
  ...states.flatMap((state) => {
    const data = [`src/data/${camel(state.slug)}Data.js`];
    return [
      { path: `/${state.slug}`, module: 'src/pages/StatePage.jsx', data: ['src/data/stateGuides.js', 'src/data/stateDetails.js', 'src/data/stateProducts.js'] },
      ...state.cities.map((city) => ({ path: `/${state.slug}/${city.slug}`, module: 'src/pages/CityDetail.jsx', data: [...data, `src/data/bulk/${state.slug}.js`] }))
    ];
  })
];

export function render(path) {
  return new Promise((resolve, reject) => {
    const collector = {};
    let html = '';
    const sink = new Writable({
      write(chunk, _encoding, done) { html += chunk; done(); },
      final(done) { resolve({ html, seo: collector.seo }); done(); }
    });
    const stream = renderToPipeableStream(
      <React.StrictMode>
        <SeoContext.Provider value={collector}>
          <StaticRouter location={path} future={{ v7_relativeSplatPath: true }}>
            <App />
          </StaticRouter>
        </SeoContext.Provider>
      </React.StrictMode>,
      { onAllReady: () => stream.pipe(sink), onError: reject }
    );
  });
}
