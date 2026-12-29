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
import LinkTable from '../components/LinkTable';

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

      <section className="section section-light">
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
