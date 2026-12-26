import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import EnquiryModal from '../components/EnquiryModal';
import FaqAccordion from '../components/FaqAccordion';
import Img from '../components/Img';
import QuoteSection from '../components/QuoteSection';
import ReferenceTables from '../components/ReferenceTables';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import { categoryGuides, familyFor } from '../data/categoryGuides';
import { imageAlt } from '../data/imageAlts';
import { categoriesData, productsData } from '../data/productsData';
import { tablesForCategory } from '../data/referenceTables';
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
  const family = familyFor(category.slug);
  const tables = tablesForCategory(category.slug);
  const products = category.productSlugs.map((slug) => productsData[slug]).filter(Boolean);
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
          faqSchema(guide.faqs)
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

      {/* Type comparison */}
      <section className="section">
        <div className="container">
          <h2>{guide.chartLabel}</h2>
          <p className="category-intro">{category.description}</p>
          <div className="ref-table-scroll" tabIndex={0} role="region" aria-label={guide.chartLabel}>
            <table className="ref-table ref-table-text">
              <thead>
                <tr><th scope="col">Product</th><th scope="col">What it does</th><th scope="col">Range</th></tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row"><Link to={`/product/${product.slug}`}>{product.name}</Link></th>
                    <td>{product.keyFeatures[0]}</td>
                    <td>{sizeSpec(product)?.details || 'To order'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="category-products-grid-section">
        <div className="container">
          <div className="section-title-wrap text-center">
            <h2 className="section-main-heading">All {category.name}</h2>
          </div>

          <div className="category-cards-grid">
            {products.map((product) => {
              const size = sizeSpec(product);
              const detail = findSpec(product, ['thread', 'finish', 'pattern', 'standard']);
              return (
                <div key={product.slug} className="category-product-card">
                  <div className="card-thumb-wrap">
                    <Img src={product.mainImage} alt="" sizes="(max-width: 768px) 92vw, 380px" />
                    <span className="card-pill-grade">{product.technicalSpecs[0].details.split(',')[0]}</span>
                  </div>

                  <div className="card-body-content">
                    <h3 className="card-product-title">
                      <Link to={`/product/${product.slug}`}>{product.name}</Link>
                    </h3>

                    <p className="card-product-desc">{product.heroSubheading}</p>

                    <ul className="card-features-mini">
                      {product.keyFeatures.slice(0, 3).map((feature) => (
                        <li key={feature}>
                          <span className="mini-chevron" aria-hidden="true">&gt;</span> {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="card-specs-row">
                      {[size, detail].filter(Boolean).map((spec) => (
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

      {/* Buying guide */}
      <section className="section section-light" id="how-to-choose">
        <div className="container">
          <h2 className="charts-title">How to Choose {category.name}</h2>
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

      {/* Charts */}
      {tables.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="charts-title">{category.name}: Size, Weight and Grade Charts</h2>
            <ReferenceTables tables={tables} />
          </div>
        </section>
      )}

      {/* How we work */}
      <section className="category-qa-section">
        <div className="container">
          <h2 className="visually-hidden">What you get with every order</h2>
          <div className="qa-grid">
            {family.cards.map((card) => (
              <div className="qa-box" key={card.title}>
                <div className="qa-icon" aria-hidden="true">&#10003;</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container narrow">
          <h2 className="charts-title">{category.name} FAQs</h2>
          <FaqAccordion items={guide.faqs} />
        </div>
      </section>

      <QuoteSection
        title={`Get a Quote for ${category.name}`}
        text={`Include: ${family.checklist.map((item) => item.charAt(0).toLowerCase() + item.slice(1)).join('; ')}.`}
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
