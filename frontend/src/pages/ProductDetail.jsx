import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import EnquiryModal from '../components/EnquiryModal';
import FaqAccordion from '../components/FaqAccordion';
import Img from '../components/Img';
import QuoteForm from '../components/QuoteForm';
import ReferenceTables from '../components/ReferenceTables';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import { isThreadedFamily } from '../data/categoryGuides';
import { imageAlt, isIllustration, productGallery, productImage } from '../data/imageAlts';
import { typeDrawings } from '../data/typeDrawings';
import TypeDrawing from '../components/TypeDrawing';
import { productsData } from '../data/productsData';
import { productBulk } from '../data/productBulk';
import { chartsForProduct, hsnFor } from '../data/productCharts';
import { faqSchema, serviceSchema } from '../seo/schema';
import { PHONE, PHONE_HREF, whatsappLink } from '../site';
import { findSpec } from '../utils/findSpec';
import { whatIs } from '../utils/grammar';

const SERVICE_CATEGORIES = ['custom-manufacturing', 'cnc-machining-services'];

// Related products first, then others from the same category
function relatedTo(product) {
  const related = (product.relatedSlugs || []).map((slug) => productsData[slug]).filter(Boolean);
  const sameCategory = Object.values(productsData).filter((other) => (
    other.categorySlug === product.categorySlug && other.slug !== product.slug && !related.includes(other)
  ));
  return [...related, ...sameCategory].slice(0, 4);
}

export default function ProductDetail() {
  const { productSlug } = useParams();
  const product = productsData[productSlug];
  if (!product) return <NotFound />;
  // Keyed so the photo, open tab and form reset when moving to another product
  return <ProductPage key={productSlug} product={product} />;
}

function ProductPage({ product }) {
  const [activeTab, setActiveTab] = useState('description');
  const [selectedImage, setSelectedImage] = useState(productImage(product.slug));
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  const path = `/product/${product.slug}`;
  const crumbs = [
    { name: 'Products', path: '/products' },
    { name: product.categoryName, path: `/product-category/${product.categorySlug}` },
    { name: product.name, path }
  ];
  const bulk = productBulk[product.slug];
  const hsn = hsnFor(product);
  const { charts, links } = chartsForProduct(product);
  const isService = SERVICE_CATEGORIES.includes(product.categorySlug);
  const gallery = productGallery(product);

  const quickSpecs = [
    findSpec(product, ['size', 'diameter', 'thickness']),
    findSpec(product, ['thread', 'finish', 'pattern']),
    findSpec(product, ['schedule', 'class', 'process', 'tolerance']),
    findSpec(product, ['standard', 'grade', 'material'])
  ].filter((spec, index, all) => spec && all.indexOf(spec) === index);

  const tabs = [
    ['description', 'Description'],
    ['technical', 'Technical Data'],
    ['faqs', 'FAQs'],
    ['quote', 'Get a Quote']
  ];
  // Every tab stays in the HTML so search engines and AI tools can read all of it
  const pane = (id) => ({
    id: `tab-${id}`,
    role: 'tabpanel',
    'aria-labelledby': `tab-btn-${id}`,
    hidden: activeTab !== id,
    className: `tab-pane tab-pane-${id === 'quote' ? 'rfq' : id} animate-fade-in`
  });

  return (
    <div className="product-page-wrapper">
      <Seo
        title={product.title}
        description={product.metaDescription}
        path={path}
        image={productImage(product.slug)}
        pageType={isService ? 'WebPage' : 'ItemPage'}
        breadcrumbs={crumbs}
        extra={[
          ...(isService ? [serviceSchema({ name: product.name, description: product.metaDescription, path, areaServed: { '@type': 'Country', name: 'India' } })] : []),
          faqSchema(product.faqs)
        ]}
      />

      <div className="product-breadcrumb-nav">
        <div className="container"><Breadcrumbs items={crumbs} /></div>
      </div>

      {/* Hero / Top Showcase */}
      <section className="product-hero-showcase">
        <div className="container">
          <div className="product-showcase-grid">
            {/* Left Column: Product Image Gallery */}
            <div className="product-gallery-card">
              <div className="main-image-viewport">
                <span className="product-quality-badge">ISO 9001:2015</span>
                <Img
                  src={selectedImage}
                  alt={imageAlt(selectedImage)}
                  className="product-main-img"
                  key={selectedImage}
                  eager
                />
              </div>

              <p className="picture-note">
                {isIllustration(selectedImage) && <>3D illustration. </>}
                {isService ? 'The parts we make follow your drawing.' : 'Size, finish and proportions follow your order.'}
              </p>

              {gallery.length > 1 && (
                <div className="product-thumb-carousel">
                  {gallery.map((img) => (
                    <button
                      type="button"
                      key={img}
                      className={`thumb-btn ${selectedImage === img ? 'is-active' : ''}`}
                      onClick={() => setSelectedImage(img)}
                      aria-label={`Show picture: ${imageAlt(img)}`}
                    >
                      <Img src={img} alt="" sizes="90px" />
                    </button>
                  ))}
                </div>
              )}

              {typeDrawings[product.slug] && (
                <figure className="section-drawing">
                  <TypeDrawing slug={product.slug} />
                  <figcaption>{typeDrawings[product.slug].key || 'Orange marks a weld and zigzag lines mark a thread.'} Section drawing, not to scale.</figcaption>
                </figure>
              )}

              <div className="product-trust-strip">
                <div className="trust-pill">
                  <span className="pill-check">&#10003;</span> {isThreadedFamily(product.categorySlug) ? 'Threads Checked With Gauges' : 'Checked Before Dispatch'}
                </div>
                <div className="trust-pill">
                  <span className="pill-check">&#10003;</span> MTC 3.1 Mill Test Available
                </div>
                <div className="trust-pill">
                  <span className="pill-check">&#10003;</span> Custom Drawings Accepted
                </div>
              </div>
            </div>

            {/* Right Column: Key Details and CTA */}
            <div className="product-meta-details">
              <div className="category-meta-tag">
                <Link to={`/product-category/${product.categorySlug}`} className="category-pill-tag">{product.categoryName}</Link>{' '}
                <span className="origin-pill-tag">Ahmedabad, India</span>
              </div>

              <h1 className="product-main-heading">{product.h1}</h1>

              <p className="product-hero-subhead">
                {product.heroSubheading}
              </p>

              <div className="product-key-features-block">
                <h2 className="features-block-title">Key Features</h2>
                <ul className="chevron-feature-list">
                  {product.keyFeatures.map((feat) => (
                    <li key={feat} className="chevron-feature-item">
                      <span className="chevron-symbol" aria-hidden="true">&gt;</span>{' '}
                      <span className="feature-text">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="compliance-badges-strip">
                <div className="compliance-item">
                  <span className="comp-bold">ISO 9001</span>{' '}
                  <span className="comp-sub">Certified</span>
                </div>
                <div className="compliance-item">
                  <span className="comp-bold">Since 2010</span>{' '}
                  <span className="comp-sub">Ahmedabad Works</span>
                </div>
                <div className="compliance-item">
                  <span className="comp-bold">5+ Countries</span>{' '}
                  <span className="comp-sub">Export Reach</span>
                </div>
                <div className="compliance-item">
                  <span className="comp-bold">10+ Lines</span>{' '}
                  <span className="comp-sub">CNC Turning</span>
                </div>
              </div>

              <div className="product-actions-row">
                <button
                  type="button"
                  className="btn btn-primary btn-lg enquiry-cta-btn"
                  onClick={() => setIsEnquiryModalOpen(true)}
                >
                  Enquire Now &rarr;
                </button>{' '}

                <a href={PHONE_HREF} className="btn btn-outline-dark btn-lg phone-cta-btn">
                  Call {PHONE}
                </a>{' '}

                <a
                  href={whatsappLink(`Hi Sunrise Industries, I need a quote for ${product.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="quick-specs-summary-card">
                {quickSpecs.map((spec) => (
                  <div className="spec-item" key={spec.parameter}>
                    <span className="spec-label">{spec.parameter}:</span>{' '}
                    <span className="spec-val">{spec.details}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="product-tabs-section">
        <div className="container">
          <div className="product-tabs-header" role="tablist" aria-label={`${product.name} details`}>
            {tabs.map(([id, label]) => (
              <button
                key={id}
                id={`tab-btn-${id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                aria-controls={`tab-${id}`}
                className={`product-tab-btn ${activeTab === id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="product-tab-content-wrapper">
            <div {...pane('description')}>
              <div className="desc-heading-wrap">
                <h2 className="tab-section-title">{isService ? `${product.name}: What We Do` : whatIs(product.name)}</h2>
              </div>

              <div className="description-text-blocks">
                {product.descriptionParagraphs.map((para) => (
                  <p key={para} className="desc-paragraph">{para}</p>
                ))}
              </div>

              <div className="yellow-accent-divider"></div>

              <div className="tab-applications-overview">
                <h3 className="sub-section-title">Where It Is Used</h3>
                <ul className="applications-bullet-list">
                  {product.applications.map((app) => (
                    <li key={app} className="application-bullet-item">
                      <span className="app-dot" aria-hidden="true">&#9679;</span>{' '}
                      <span className="app-text">{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div {...pane('technical')}>
              <div className="tech-header-wrap">
                <h2 className="tab-section-title">{product.name} Specifications</h2>
              </div>

              <div className="technical-table-responsive">
                <table className="tech-spec-table">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: '35%' }}>Parameter</th>
                      <th scope="col" style={{ width: '65%' }}>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.technicalSpecs.map((spec) => (
                      <tr key={spec.parameter}>
                        <th scope="row" className="spec-param-name">{spec.parameter}</th>
                        <td className="spec-param-val">{spec.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="custom-specs-callout">
                <div className="callout-content">
                  <h3>Need something that is not listed?</h3>
                  <p>Send a drawing, a sample or the dimensions.</p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setIsEnquiryModalOpen(true)}
                >
                  Ask About a Custom Size &rarr;
                </button>
              </div>
            </div>

            <div {...pane('faqs')}>
              <h2 className="tab-section-title">{product.name} FAQs</h2>
              <FaqAccordion items={product.faqs} />
            </div>

            <div {...pane('quote')}>
              <div className="rfq-container-box">
                <h2 className="tab-section-title">Get a Quote for {product.name}</h2>
                <QuoteForm productName={product.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bulk order guide */}
      <section className="section section-light" id="bulk-order">
        <div className="container">
          <h2>{isService ? `${product.name}: Planning a Large Order` : `Buying ${product.name} in Bulk`}</h2>
          <div className="bulk-split">
            <div>
              <p>{bulk.plan}</p>
              <div className="po-card">
                <h3>Sample order line</h3>
                <p className="po-line">{bulk.po}</p>
                {hsn && <p className="ref-table-note">Usual HSN heading: {hsn}, usually at 18% GST. The exact code is on your tax invoice.</p>}
              </div>
              <div className="quote-section-btns">
                <button type="button" className="btn btn-primary btn-lg" onClick={() => setIsEnquiryModalOpen(true)}>
                  Get a Bulk Quote &rarr;
                </button>{' '}
                <a href={PHONE_HREF} className="btn btn-outline btn-lg">Call {PHONE}</a>
              </div>
            </div>
            <div>
              <h3>Order mistakes to avoid</h3>
              <ul className="cross-list">
                {bulk.avoid.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <h3>Check when it arrives</h3>
              <ul className="tick-list">
                {bulk.check.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>
                More help: <Link to={`/product-category/${product.categorySlug}#how-to-choose`}>{product.categoryName} buying guide</Link> and <Link to="/bulk-orders">bulk order guide</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Charts */}
      {charts.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="charts-title">{product.name} Charts and Dimensions</h2>
            <ReferenceTables tables={charts} />
            {links.length > 0 && (
              <p className="more-charts">
                More charts: {links.map((table, index) => (
                  <React.Fragment key={table.id}>
                    {index > 0 && ', '}
                    <Link to={`/product-category/${product.categorySlug}#${table.id}`}>{table.title}</Link>
                  </React.Fragment>
                ))}.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Related products */}
      <section className="product-related-section">
        <div className="container">
          <div className="section-title-wrap text-center">
            <h2 className="related-title">You May Also Need</h2>
            <div className="related-title-divider"></div>
          </div>

          <div className="related-products-grid">
            {relatedTo(product).map((related) => (
              <Link key={related.slug} to={`/product/${related.slug}`} className="related-product-card">
                <div className="related-card-img-wrap">
                  <Img src={productImage(related.slug)} alt="" sizes="(max-width: 768px) 45vw, 280px" />
                </div>
                <div className="related-card-content">
                  <h3 className="related-card-title">{related.name}</h3>
                  <span className="related-card-action">View Product &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        productName={product.name}
      />
    </div>
  );
}
