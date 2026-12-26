import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import EnquiryModal from '../components/EnquiryModal';
import FaqAccordion from '../components/FaqAccordion';
import Img from '../components/Img';
import LinkTable from '../components/LinkTable';
import QuoteSection from '../components/QuoteSection';
import ReferenceTables from '../components/ReferenceTables';
import Seo from '../components/Seo';
import TypeDrawing from '../components/TypeDrawing';
import NotFound from './NotFound';
import { categoryDetails, problemColumns } from '../data/categoryDetails';
import { categoryGuides, checklistFor } from '../data/categoryGuides';
import { productBulk } from '../data/productBulk';
import { imageAlt } from '../data/imageAlts';
import { categoriesData, productsData } from '../data/productsData';
import { tablesForCategory } from '../data/referenceTables';
import { typeDrawings } from '../data/typeDrawings';
import { faqSchema, itemListSchema } from '../seo/schema';
import { PHONE, PHONE_HREF } from '../site';
import { findSpec } from '../utils/findSpec';

export default function CategoryDetail() {
  const { categorySlug } = useParams();
  const category = categoriesData.find((item) => item.slug === categorySlug);
  const [quoteFor, setQuoteFor] = useState(null);

  if (!category) return <NotFound />;

  const crumbs = [{ name: 'Products', path: '/products' }, { name: category.name, path: category.url }];
  const guide = categoryGuides[category.slug];
  const detail = categoryDetails[category.slug];
  const tables = [detail.extra, ...tablesForCategory(category.slug)].filter(Boolean);
  const headings = {
    choose: `How to Choose ${category.name}`,
    bulk: `Buying ${category.name} in Bulk`,
    problems: `${category.name}: Problems and Fixes`,
    charts: `${category.name}: Size, Weight and Grade Charts`,
    ...detail.headings
  };
  const faqs = [...guide.faqs, ...detail.faqs];
  const products = category.productSlugs.map((slug) => productsData[slug]).filter(Boolean);
  // Card photos are shown only when most products have their own. Otherwise a drawing is used, or no picture at all.
  const hasOwnPhotos = new Set(products.map((product) => product.mainImage)).size * 2 >= products.length;
  const hasDrawings = !hasOwnPhotos && products.every((product) => typeDrawings[product.slug]);
  const sizeSpec = (product) => findSpec(product, ['size', 'diameter', 'thickness', 'capacity', 'tolerance', 'material']);

  return (
    <div className="category-page-wrapper">
      <Seo
        title={category.title}
        description={category.metaDescription}
        path={category.url}
        image={category.image}
        pageType="CollectionPage"
        breadcrumbs={crumbs}
        extra={[
          itemListSchema(category.name, products.map((product) => ({ name: product.name, path: `/product/${product.slug}` }))),
          faqSchema(faqs)
        ]}
      />

      <div className="product-breadcrumb-nav">
        <div className="container"><Breadcrumbs items={crumbs} /></div>
      </div>

      {/* Category Hero */}
      <section className="category-hero-section">
        <div className="container">
          <div className="category-hero-layout">
            <div className="category-hero-content">
              <div className="category-tagline">
                <span className="hero-badge">{category.badge || 'Direct Factory Manufacturer'}</span>
                <span className="iso-tag">ISO 9001:2015 Certified</span>
              </div>

              <h1 className="category-h1-title">{category.h1}</h1>

              <p className="category-hero-desc">{category.heroSubheading}</p>

              <div className="category-hero-highlights">
                <div className="highlight-pill">
                  <span className="pill-check">&#10003;</span> 10+ CNC Production Lines
                </div>
                <div className="highlight-pill">
                  <span className="pill-check">&#10003;</span> Test Certificates on Request
                </div>
                <div className="highlight-pill">
                  <span className="pill-check">&#10003;</span> Made in Ahmedabad Since 2010
                </div>
              </div>

              <div className="category-hero-actions">
                <button type="button" className="btn btn-primary btn-lg" onClick={() => setQuoteFor(category.name)}>
                  Get a Quote &rarr;
                </button>
                <a href={PHONE_HREF} className="btn btn-outline-white btn-lg">
                  Call: {PHONE}
                </a>
              </div>
            </div>

            <div className="category-hero-media">
              <Img src={category.image} alt={imageAlt(category.image)} className="category-hero-featured-img" eager />
            </div>
          </div>
        </div>
      </section>

      {/* Job finder */}
      <section className="section" id="choose-by-job">
        <div className="container">
          <h2>{guide.chartLabel}</h2>
          <p className="category-intro">{detail.intro}</p>
          <LinkTable label={guide.chartLabel} columns={detail.jobs.columns} rows={detail.jobs.rows} note={detail.jobs.note} />
          <nav className="page-jumps link-list" aria-label="On this page">
            <a href="#compare">{detail.compare.title}</a>
            <a href="#bulk-buying">Bulk orders and prices</a>
            <a href="#problems">Problems and fixes</a>
            {tables.length > 0 && <a href="#charts">Charts</a>}
            <a href="#faqs">FAQs</a>
          </nav>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="category-products-grid-section">
        <div className="container">
          <div className="section-title-wrap text-center">
            <h2 className="section-main-heading">All {category.name}</h2>
            {hasDrawings && <p className="drawing-key">Section drawings, not to scale. Orange marks a weld and zigzag lines mark a thread.</p>}
          </div>

          <div className="category-cards-grid">
            {products.map((product) => {
              const size = sizeSpec(product);
              const second = findSpec(product, ['thread', 'finish', 'pattern', 'standard']);
              return (
                <div key={product.slug} className="category-product-card">
                  {(hasOwnPhotos || hasDrawings) && (
                    <div className="card-thumb-wrap">
                      {hasOwnPhotos ? <Img src={product.mainImage} alt="" sizes="(max-width: 768px) 92vw, 380px" /> : <TypeDrawing slug={product.slug} />}
                      {hasOwnPhotos && <span className="card-pill-grade">{product.technicalSpecs[0].details.split(',')[0]}</span>}
                    </div>
                  )}

                  <div className="card-body-content">
                    <h3 className="card-product-title">
                      <Link to={`/product/${product.slug}`}>{product.name}</Link>
                    </h3>

                    <p className="card-product-desc">{productBulk[product.slug].pick}.</p>

                    <div className="card-specs-row">
                      {[size, second].filter(Boolean).map((spec) => (
                        <span className="spec-badge" key={spec.parameter}>{spec.parameter}: {spec.details}</span>
                      ))}
                    </div>

                    <div className="card-actions-flex">
                      <Link to={`/product/${product.slug}`} className="btn btn-outline-primary btn-sm" aria-label={`View ${product.name}`}>
                        View Details &rarr;
                      </Link>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => setQuoteFor(product.name)}>
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison and buying guide */}
      <section className="section section-light" id="compare">
        <div className="container">
          <h2 className="charts-title">{detail.compare.title}</h2>
          <LinkTable label={detail.compare.title} columns={detail.compare.columns} rows={detail.compare.rows} note={detail.compare.note} />
          <h2 className="charts-title section-gap" id="how-to-choose">{headings.choose}</h2>
          <div className="guide-grid">
            {guide.choose.map((item) => (
              <div className="guide-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk buying */}
      <section className="section" id="bulk-buying">
        <div className="container">
          <h2 className="charts-title">{headings.bulk}</h2>
          <div className="guide-grid">
            {guide.bulk.map((item) => (
              <div className="guide-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="bulk-split">
            <div className="po-card">
              <h3>Sample bulk enquiry</h3>
              <ul className="po-lines">
                {detail.enquiry.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
            <div>
              <h3>What moves the price</h3>
              <ul className="tick-list">
                {detail.price.map((line) => <li key={line}>{line}</li>)}
              </ul>
              <p>More on certificates, sampling and GST: <Link to="/bulk-orders">bulk order guide</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems and arrival checks */}
      <section className="section section-light" id="problems">
        <div className="container">
          <h2 className="charts-title">{headings.problems}</h2>
          <LinkTable label={headings.problems} columns={problemColumns} rows={detail.problems} />
          <h3 className="section-gap">When the lot arrives</h3>
          <ul className="tick-list arrival-list">
            {detail.arrival.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </div>
      </section>

      {/* Charts */}
      {tables.length > 0 && (
        <section className="section" id="charts">
          <div className="container">
            <h2 className="charts-title">{headings.charts}</h2>
            <ReferenceTables tables={tables} />
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section section-light" id="faqs">
        <div className="container narrow">
          <h2 className="charts-title">{category.name} FAQs</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <QuoteSection
        title={`Get a Quote for ${category.name}`}
        text={`Include: ${checklistFor(category.slug).map((item) => item.charAt(0).toLowerCase() + item.slice(1)).join('; ')}.`}
        productName={category.name}
      />

      {/* Other Categories Selector */}
      <section className="other-categories-section">
        <div className="container">
          <div className="section-title-wrap text-center">
            <h2>Other Product Categories</h2>
            <div className="related-title-divider"></div>
          </div>

          <div className="category-pills-wrap">
            {categoriesData.filter((other) => other.slug !== category.slug).map((other) => (
              <Link key={other.slug} to={other.url} className="category-nav-pill">
                <span>{other.name}</span>
                <span className="pill-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquiryModal isOpen={quoteFor !== null} onClose={() => setQuoteFor(null)} productName={quoteFor || category.name} />
    </div>
  );
}
