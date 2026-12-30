import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import FaqAccordion from '../components/FaqAccordion';
import QuoteSection from '../components/QuoteSection';
import { faqSchema, itemListSchema } from '../seo/schema';
import { states } from '../data/locations';
import { stateGuides } from '../data/stateGuides';
import { stateDetails } from '../data/stateDetails';
import { stateProducts } from '../data/stateProducts';
import LinkTable from '../components/LinkTable';
import Img from '../components/Img';
import { imageAlt, productImage } from '../data/imageAlts';

const RANGE = '/assets/images/nipple-range.webp';

export default function StatePage({ state }) {
  const guide = stateGuides[state.slug];
  const path = `/${state.slug}`;
  const crumbs = [{ name: 'Market Area', path: '/market-area' }, { name: state.name, path }];
  const { cities, calendar, planTitle, plan, faqs } = stateDetails[state.slug];

  return (
    <>
      <Seo
        title={guide.title}
        description={guide.metaDescription}
        path={path}
        image={RANGE}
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
        <div className="container text-photo">
          <div className="prose">
            <h2>What {state.name} buyers need from a nipple</h2>
            {guide.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <figure>
            <Img src={RANGE} alt={imageAlt(RANGE)} eager />
            <figcaption>Barrel, hex and close nipples in stainless steel, mild steel and brass (3D illustration)</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="prose">
            <h2>Which nipple to start with in each {state.name} city</h2>
            <p>Open a city for local grades, sample order lists and planning notes.</p>
          </div>
          <LinkTable
            label={`Nipple guide for ${state.name} cities`}
            columns={['City', 'Main buyers', 'Start with', 'Check first']}
            rows={state.cities.map(({ slug, name }) => [<Link to={`${path}/${slug}`}>SS nipples in {name}</Link>, ...cities[slug]])}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>Four products that suit {state.name} jobs</h2>
          </div>
          <div className="pick-grid">
            {stateProducts[state.slug].map(([slug, name, fits, write]) => (
              <article className="pick-card" key={slug}>
                <Img src={productImage(slug)} alt={imageAlt(productImage(slug))} sizes="(max-width: 640px) 92vw, 280px" />
                <h3><Link to={`/product/${slug}`}>{name}</Link></h3>
                <p>{fits}</p>
                <p className="pick-write"><strong>Write on the order:</strong> {write}.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="prose">
            <h2>Buying calendar for {state.name}</h2>
          </div>
          <LinkTable label={`Buying calendar for ${state.name}`} columns={['When', 'What happens', 'What to do']} rows={calendar} />
          <div className="prose state-plan">
            <h2>{planTitle}</h2>
            {plan.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p>See the <Link to="/bulk-orders">bulk order guide</Link> for certificates, sampling and a list to copy.</p>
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

      <section className="section">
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
