import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriesData, productsData } from '../data/productsData';
import EnquiryModal from '../components/EnquiryModal';
import Breadcrumbs from '../components/Breadcrumbs';
import Img from '../components/Img';
import { imageAlt, productImage } from '../data/imageAlts';
import LinkTable from '../components/LinkTable';
import Seo from '../components/Seo';
import { itemListSchema } from '../seo/schema';

const crumbs = [{ name: 'All Products', path: '/products' }];

// For buyers who know the job but not the part name
const jobs = [
  ['Fit a gauge or valve where a pipe wrench cannot turn', ['ss-hex-nipple', 'ss-hex-coupling'], 'Port thread and hex size'],
  ['Take a joint through a wall, slab or insulation', ['ss-long-nipple', 'ss-extended-coupling'], 'Male or female ends on each side'],
  ['Add a threaded outlet to a tank', ['ss-half-coupling', 'ss-welded-nipple'], 'Same grade as the tank, in an L grade'],
  ['Join a hose to a fixed pipe', ['ss-hose-nipple'], 'Inside diameter of the hose'],
  ['Step down to a smaller line', ['ss-reducing-nipple', 'ss-reducing-coupling'], 'Male ends or female ends'],
  ['Join small pressure pipes for good', ['ss-socket-weld-coupling', 'ss-forged-coupling'], 'Class 3000 or 6000'],
  ['Open a line again for cleaning or repair', ['ss-slip-on-flange', 'ss-threaded-flange'], 'Class, face and bolt holes'],
  ['Run a low-cost fire, air or oil line', ['ms-barrel-nipple', 'ms-hex-nipple'], 'Pipe class and coating'],
  ['Build meters, regulators or air panels', ['brass-hex-nipple', 'brass-fittings'], 'Taper or parallel thread'],
  ['Make a railing, gate or machine frame', ['ss-round-tube', 'ms-square-tube'], 'Wall measured in millimetres'],
  ['Line a counter, wall or tank', ['ss-304-sheet', 'ss-316-sheet'], 'Finish and distance from the sea'],
  ['Copy a part that nobody sells any more', ['cnc-machined-components', 'cnc-thread-cutting'], 'A sample with its mating part']
];

const categoryNotes = {
  'ss-nipples': 'Thirteen pages covering 304 and 316. Start here for wet, hot or outdoor lines.',
  'ms-nipples': 'Black or zinc coated. The low-cost choice for dry, oily and painted lines.',
  'brass-nipples': 'Plain or plated. For plumbing, gas, instruments and compressed air.',
  'ss-flanges': 'Slip-on, weld neck, blind and six more, in Class 150 to 600.',
  'ss-couplings': 'Female threaded, weld and forged types that join pipes in line.',
  'ss-ms-tubes': 'Round, square and rectangular, for frames, railings and process lines.',
  'ss-sheets-circles': 'Sheets, plates, coils, circles and perforated sheet, cut to size.',
  'brass-parts': 'Turned parts, bushes, nuts, washers, glands and terminals.',
  'custom-manufacturing': 'Laser cutting, bending, welding, pressing and polishing to drawing.',
  'cnc-machining-services': 'Turning, milling, drilling and threading, from one piece to a full run.'
};

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState('Stainless Steel Nipples');

  const allProductsList = Object.values(productsData);

  const filteredProducts = allProductsList.filter(prod => {
    const matchesCategory = selectedCategory === 'all' || prod.categorySlug === selectedCategory;
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.primaryKeywords?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="products-directory-wrapper">
      <Seo
        title="Pipe Nipples, Fittings & CNC Parts Catalogue | Sunrise"
        description="Browse 83 products: SS, MS and brass nipples, flanges, couplings, tubes, sheets and CNC parts, made or stocked in Ahmedabad. Compare specs and get a quote."
        path="/products"
        pageType="CollectionPage"
        breadcrumbs={crumbs}
        extra={[itemListSchema('All products', allProductsList.map((product) => ({ name: product.name, path: `/product/${product.slug}` })))]}
      />
      <div className="product-breadcrumb-nav">
        <div className="container"><Breadcrumbs items={crumbs} /></div>
      </div>

      <section className="products-hero-banner">
        <div className="container text-center">
          <span className="tagline-badge">{allProductsList.length} products, {categoriesData.length} categories</span>
          <h1 className="products-catalog-h1">Pipe Nipples, Fittings, Tubes, Sheets and CNC Parts</h1>
          <p className="products-catalog-sub">
            Each page gives sizes, standards, a weight or size chart, and an order line you can copy. Know the job but not the part? <a href="#find-by-job">Find it by job</a>.
          </p>

          <div className="catalog-search-bar">
            <input 
              type="text" 
              placeholder="Search by nipple type, material grade, or thread standard..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="products-filter-bar">
        <div className="container">
          <div className="filter-pills-row">
            <button
              type="button"
              className={`filter-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Products ({allProductsList.length})
            </button>{' '}
            {categoriesData.map(cat => (
              <button
                key={cat.slug}
                type="button"
                className={`filter-pill ${selectedCategory === cat.slug ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.slug)}
              >
                {cat.name}{' '}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-grid-section">
        <div className="container">
          <h2 className="visually-hidden">Product list</h2>
          <div className="products-directory-grid">
            {filteredProducts.map(prod => (
              <div key={prod.slug} className="product-dir-card">
                <div className="dir-card-media">
                  <Img 
                    src={productImage(prod.slug)} 
                    alt={imageAlt(productImage(prod.slug))} 
                  />
                  <span className="dir-cat-badge">{prod.categoryName}</span>
                </div>

                <div className="dir-card-body">
                  <h3 className="dir-product-title">
                    <Link to={`/product/${prod.slug}`}>{prod.name}</Link>
                  </h3>
                  <p className="dir-product-desc">{prod.heroSubheading}</p>

                  <ul className="dir-features-list">
                    {prod.keyFeatures.slice(0, 3).map((f, i) => (
                      <li key={i}><span className="mini-chev">&gt;</span> {f}</li>
                    ))}
                  </ul>

                  <div className="dir-card-footer">
                    <Link to={`/product/${prod.slug}`} className="btn btn-outline-primary btn-sm">
                      View Details &rarr;
                    </Link>{' '}
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        setModalProduct(prod.name);
                        setIsModalOpen(true);
                      }}
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-5">
              <h3>No matching products found</h3>
              <p>Try clearing your search query or selecting a different category.</p>
              <button 
                type="button" 
                className="btn btn-primary mt-3" 
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2>What each category holds</h2>
          <dl className="note-grid">
            {categoriesData.map((category) => <div key={category.slug}><dt><Link to={category.url}>{category.name}</Link></dt><dd>{categoryNotes[category.slug]}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" id="find-by-job">
        <div className="container">
          <div className="prose">
            <h2>Find the part by the job</h2>
            <p>Names differ from store to store. A coupling may be called a socket, and a barrel nipple may be called a pipe nipple. Start from the job and check one detail before you order.</p>
          </div>
          <LinkTable label="Parts by job" columns={['The job', 'Look at', 'Check first']} rows={jobs} note={<>Ordering many items? The <Link to="/bulk-orders">bulk order guide</Link> shows how to set out one list.</>} />
        </div>
      </section>

      <EnquiryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        productName={modalProduct}
      />
    </div>
  );
}
