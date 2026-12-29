import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './pages/NotFound';
import { states } from './data/locations';

const Home = lazy(() => import('./pages/Home'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const MarketArea = lazy(() => import('./pages/MarketArea'));
const BulkOrders = lazy(() => import('./pages/BulkOrders'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const CategoryDetail = lazy(() => import('./pages/CategoryDetail'));

// City copy is large, so visitors only download the state they are looking at
const loadCities = {
  'tamil-nadu': () => import('./data/tamilNaduData').then((m) => m.tamilNaduData),
  maharashtra: () => import('./data/maharashtraData').then((m) => m.maharashtraData),
  karnataka: () => import('./data/karnatakaData').then((m) => m.karnatakaData),
  telangana: () => import('./data/telanganaData').then((m) => m.telanganaData),
  'west-bengal': () => import('./data/westBengalData').then((m) => m.westBengalData),
  'madhya-pradesh': () => import('./data/madhyaPradeshData').then((m) => m.madhyaPradeshData),
  'andhra-pradesh': () => import('./data/andhraPradeshData').then((m) => m.andhraPradeshData),
  odisha: () => import('./data/odishaData').then((m) => m.odishaData)
};

const withCities = (state, loadPage) => lazy(async () => {
  const [{ default: Page }, cities] = await Promise.all([loadPage(), loadCities[state.slug]()]);
  return { default: () => <Page state={state} cities={cities} /> };
});

const regions = states.map((state) => ({
  slug: state.slug,
  State: lazy(() => import('./pages/StatePage').then(({ default: Page }) => ({ default: () => <Page state={state} /> }))),
  City: withCities(state, () => import('./pages/CityDetail'))
}));

export default function App() {
  return (
    <div className="site-wrapper">
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <Navbar />

      <main id="main">
        <Suspense fallback={<div className="page-loading" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/market-area" element={<MarketArea />} />
            <Route path="/bulk-orders" element={<BulkOrders />} />
            <Route path="/cities-we-serve" element={<Navigate to="/market-area" replace />} />

            {/* Product & Category Routes */}
            <Route path="/products" element={<Products />} />
            <Route path="/product" element={<Navigate to="/products" replace />} />
            <Route path="/product/:productSlug" element={<ProductDetail />} />
            <Route path="/product-category/:categorySlug" element={<CategoryDetail />} />

            {/* Regional Market Routes */}
            {regions.map(({ slug, State }) => <Route key={slug} path={`/${slug}`} element={<State />} />)}
            {regions.map(({ slug, City }) => <Route key={slug} path={`/${slug}/:citySlug`} element={<City />} />)}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
