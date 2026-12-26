import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import FaqAccordion from '../components/FaqAccordion';
import QuoteSection from '../components/QuoteSection';
import { faqSchema, itemListSchema } from '../seo/schema';
import { states } from '../data/locations';
import { stateGuides, stateFaqs } from '../data/stateGuides';

export default function StatePage({ state, cities }) {
  const guide = stateGuides[state.slug];
  const path = `/${state.slug}`;
  const crumbs = [{ name: 'Market Area', path: '/market-area' }, { name: state.name, path }];
  const faqs = stateFaqs(state.name, state.cities.map((city) => city.name));

  return (
    <>
      <Seo
        title={guide.title}
        description={guide.metaDescription}
        path={path}
        pageType="CollectionPage"
        breadcrumbs={crumbs}
        extra={[
          itemListSchema(`Cities supplied in ${state.name}`, state.cities.map((city) => ({ name: city.name, path: `${path}/${city.slug}` }))),
          faqSchema(faqs)
        ]}
      />
      <section className="page-banner">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <h1>SS Nipple Supplier in {state.name}</h1>
          <p className="page-banner-sub">Hex, barrel, close and reducing nipples in SS 304 and SS 316, plus MS and brass. Made in Ahmedabad and sent across {state.name}.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>What {state.name} buyers need from a nipple</h2>
            {guide.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2 className="state-cities-title">Cities we supply in {state.name}</h2>
          <div className="state-city-grid">
            {state.cities.map(({ slug, name }) => (
              <article key={slug} className="state-city-card">
                <h3><Link to={`${path}/${slug}`}>SS nipples in {name}</Link></h3>
                <p>{cities[slug].whyTitle}.</p>
                <p className="state-city-industries"><strong>Main users:</strong> {cities[slug].industries.slice(0, 4).map((industry) => industry.name).join(', ')}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="state-cities-title">Questions from {state.name} buyers</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <QuoteSection
        title={`Get a quote for ${state.name}`}
        text="Send the type, size, grade, thread and quantity. We will reply with price, availability and delivery time."
        productName={`SS nipples for ${state.name}`}
      />

      <section className="section section-light">
        <div className="container">
          <h2 className="state-cities-title">Other states we supply</h2>
          <ul className="link-list">
            {states.filter((other) => other.slug !== state.slug).map((other) => (
              <li key={other.slug}><Link to={`/${other.slug}`}>SS nipples in {other.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
