import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import FaqAccordion from '../components/FaqAccordion';
import Img from '../components/Img';
import QuoteSection from '../components/QuoteSection';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import { faqSchema, serviceSchema } from '../seo/schema';
import { stateOfCity } from '../data/locations';

// Industry background image mapping
const industryImages = [
  '/assets/images/water-treatment-clarifier.webp',
  '/assets/images/chemical-process-line.webp',
  '/assets/images/food-beverage-cip-skid.webp',
  '/assets/images/pharma-clean-utilities.webp',
  '/assets/images/oil-gas-energy-plant.webp',
  '/assets/images/marine-port-piping.webp'
];

const industryIcons = ['🚗', '⚡', '🏭', '⚗️', '⚓', '💧'];

const nippleTypes = [
  { match: /hex/i, name: 'SS Hex Nipple', slug: 'ss-hex-nipple', alt: 'SS hex nipple with male thread at both ends and hexagonal centre' },
  { match: /barrel/i, name: 'SS Barrel Nipple', slug: 'ss-barrel-nipple', alt: 'SS barrel nipple threaded at both ends with a plain centre' },
  { match: /close/i, name: 'SS Close Nipple', slug: 'ss-close-nipple', alt: 'Short SS pipe nipple with male thread at both ends' },
  { match: /reducing/i, name: 'SS Reducing Nipple', slug: 'ss-reducing-nipple', alt: 'SS reducing hex nipple with a smaller thread at one end' },
  { match: /hose/i, name: 'SS Hose Nipple', slug: 'ss-hose-nipple', alt: 'SS hose nipple with barbed hose end, hex body and male pipe thread' }
];

export default function CityDetail({ state, cities }) {
  const { citySlug } = useParams();
  const city = cities[citySlug];
  if (!city) return <NotFound />;

  const path = `/${state.slug}/${city.slug}`;
  const localTypes = nippleTypes
    .map((type) => ({ ...type, uses: city.snapshotTable.filter((row) => type.match.test(row.type)).map((row) => row.app) }))
    .filter((type) => type.uses.length);
  const otherTypes = nippleTypes.filter((type) => !localTypes.some((local) => local.slug === type.slug));
  const crumbs = [
    { name: 'Market Area', path: '/market-area' },
    { name: state.name, path: `/${state.slug}` },
    { name: city.name, path }
  ];

  return (
    <>
      <Seo
        title={city.title}
        description={city.metaDescription}
        path={path}
        breadcrumbs={crumbs}
        extra={[
          serviceSchema({
            name: `SS nipple supply in ${city.name}`,
            description: city.metaDescription,
            path,
            areaServed: { '@type': 'Place', name: `${city.name}, ${state.name}, India` }
          }),
          faqSchema(city.faqs)
        ]}
      />
      {/* Section 1: Hero Banner */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <Breadcrumbs items={crumbs} />
            <div className="hero-tagline">
              <p>{city.tagline}</p>
            </div>
            <h1>{city.h1}</h1>
            <p className="hero-subhead">{city.headline}</p>
            <p className="hero-desc">{city.subHeading}</p>
            {city.heroParagraphs.map((para, idx) => (
              <p key={idx} className="hero-desc">{para}</p>
            ))}

            <div className="hero-actions">
              <a href="#quote-form" className="btn btn-primary btn-lg">
                Get a {city.name} Quote <span className="btn-arrow">&rarr;</span>
              </a>
              <a href="#bulk-supply" className="btn btn-outline-white btn-lg">
                See a Sample Bulk List &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust strip */}
      <section className="trust-strip">
        <div className="container">
          <h2 className="trust-title">{city.trustTitle}</h2>
          <div className="stats-grid">
            {city.trustStats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-number">{stat.num}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-sublabel">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Regional Analysis (Industrial Fundamentals 2-Col Style) */}
      <section className="section" id="regional-analysis">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Regional Analysis</span>
            <h2>{city.whyTitle}</h2>
            <p className="section-subhead">{city.whySubtitle}</p>
          </div>

          <div className="fundamentals-two-col">
            <div className="fundamentals-text">
              {city.whyParagraphs.map((p, idx) => (
                <p key={idx} style={{ marginTop: idx > 0 ? '1.25rem' : 0 }}>{p}</p>
              ))}
            </div>

            <div className="fundamentals-photo-card">
              <Img 
                src="/assets/images/ss-pipe-fittings-range.webp" 
                alt="Range of stainless steel nipples, tees, couplings and pipe fittings"
              />
              <span className="photo-caption-badge">Precision Joints for {city.name} Industrial Plants</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Bulk supply */}
      <section className="section section-light" id="bulk-supply">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Bulk Supply</span>
            <h2>Bulk SS Nipple Orders in {city.name}</h2>
          </div>
          <div className="guide-grid">
            {city.bulk.buyers.map(([who, what]) => (
              <div key={who} className="guide-card">
                <h3>{who}</h3>
                <p>{what}</p>
              </div>
            ))}
          </div>
          <div className="bulk-split">
            <div className="po-card">
              <h3>Sample enquiry for {city.name}</h3>
              <ul className="po-lines">
                {city.bulk.list.map((line) => <li key={line}>{line}</li>)}
              </ul>
              <p className="ref-table-note">An example only. Change the sizes and quantities to match your job.</p>
            </div>
            <div>
              <h3>When to order</h3>
              <p>{city.bulk.when}</p>
              <h3>A mistake to avoid</h3>
              <p>{city.bulk.avoid}</p>
              <div className="quote-section-btns">
                <a href="#quote-form" className="btn btn-primary btn-lg">Send Your List &rarr;</a>
                <Link to="/bulk-orders" className="btn btn-outline btn-lg">Bulk Order Guide</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Nipple types with this city's own uses */}
      <section className="section" id="nipple-range">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="tagline-badge">Local Demand Profile</span>
              <h2>The SS Nipples {city.name} Buyers Order Most</h2>
            </div>
            <div>
              <Link to="/product-category/ss-nipples" className="btn btn-outline">
                View All SS Nipples &rarr;
              </Link>
            </div>
          </div>

          <div className="cards-grid">
            {localTypes.map((type) => (
              <div key={type.slug} className="feature-card">
                <div className="product-thumb-wrap">
                  <Img src={`/assets/images/${type.slug}.webp`} alt={type.alt} />
                </div>
                <h3 className="feature-card-title">{type.name}</h3>
                <ul className="tick-list feature-card-desc">
                  {type.uses.slice(0, 3).map((use) => <li key={use}>{use}</li>)}
                </ul>
                <Link to={`/product/${type.slug}`} className="feature-card-btn">View {type.name} &rarr;</Link>
              </div>
            ))}
          </div>
          <p className="nipple-types-more">
            Also available: {otherTypes.map((type) => <React.Fragment key={type.slug}><Link to={`/product/${type.slug}`}>{type.name.toLowerCase().replace('ss', 'SS')}</Link>, </React.Fragment>)}
            <Link to="/product/ss-long-nipple">long nipples</Link>, <Link to="/product-category/ms-nipples">MS nipples</Link> and <Link to="/product-category/brass-nipples">brass nipples</Link>.
          </p>
        </div>
      </section>

      {/* Section 6: Uses, grades and threads */}
      <section className="section section-light" id="specifications">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Engineer's Matrix</span>
            <h2>Which Nipple Fits Which Job in {city.name}</h2>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="specs-table-bordered">
              <thead>
                <tr>
                  <th style={{ width: '32%' }}>Application / Duty</th>
                  <th>Grade</th>
                  <th>Type</th>
                  <th>Thread / Wall</th>
                  <th>Engineering Note</th>
                </tr>
              </thead>
              <tbody>
                {city.snapshotTable.map((row, idx) => (
                  <tr key={idx}>
                    <td><strong>{row.app}</strong></td>
                    <td><span className="badge badge-316">{row.grade}</span></td>
                    <td>{row.type}</td>
                    <td>{[row.thread, row.wall].filter(Boolean).join(', ') || 'BSPT / NPT'}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '1.25rem' }}>
            Check exact sizes in the <Link to="/product-category/ss-nipples#size-chart">SS nipple size and weight chart</Link> and the <Link to="/product-category/ss-nipples#thread-chart">BSP and NPT thread chart</Link>.
          </p>
          {city.snapshotNote && <p className="ref-table-note">{city.snapshotNote}</p>}
        </div>
      </section>

      {/* Section 7: Four Questions (Iota Flow Step Cards Style) */}
      <section className="section" id="buying-checklist">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Buying Guide</span>
            <h2>Questions to Ask Before You Order in {city.name}</h2>
            {city.questionsSubtitle && <p className="section-subhead">{city.questionsSubtitle}</p>}
          </div>

          <div className="iota-steps-flow">
            {city.questions.map((q, idx) => (
              <div key={q.title} className="iota-step-card">
                <div className="iota-step-top">
                  <span className="iota-step-num">0{idx + 1}</span>
                  <div className="iota-step-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="iota-step-title">{q.title}</h3>
                <p className="iota-step-desc">{q.text}</p>
                {idx < city.questions.length - 1 && (
                  <div className="iota-step-connector">&rarr;</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Metallurgy Guide (Centered with Proper Table) */}
      <section className="section section-light" id="metallurgy-guide">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Metallurgy Guide</span>
            <h2>SS 304, SS 316, MS or Brass: {city.name} Edition</h2>
          </div>

          <div className="metallurgy-center-wrap">
            <div style={{ overflowX: 'auto' }}>
              <table className="metallurgy-table-center">
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Works Well When…</th>
                    <th>Think Twice When…</th>
                  </tr>
                </thead>
                <tbody>
                  {city.materialTable.map((m, idx) => (
                    <tr key={idx}>
                      <td><strong>{m.mat}</strong></td>
                      <td>{m.good}</td>
                      <td>{m.bad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {city.materialRule && (
              <p style={{ marginTop: '1.75rem', fontStyle: 'italic', color: 'var(--text-muted)', textAlign: 'center', fontSize: '1rem' }}>
                {city.materialRule}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Section 9: Operational Realities & Fitting Tips (Iota Flow Careers Style) */}
      <section className="section" id="best-practices">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Operational Realities</span>
            <h2>{city.conditionsTitle}</h2>
            <p className="section-subhead">{city.conditionsSubtitle}</p>
          </div>

          <div className="best-practices-grid">
            {city.conditions.map((cond, idx) => (
              <div key={idx} className="best-practice-card">
                <div className="bp-icon-badge">
                  {idx === 0 ? '🌊' : idx === 1 ? '🌧️' : idx === 2 ? '⚡' : idx === 3 ? '⚙️' : '⏱️'}
                </div>
                <h3 className="best-practice-title">{cond.title}</h3>
                <p className="best-practice-desc">{cond.text}</p>
              </div>
            ))}
          </div>

          <div className="local-tips">
            {city.fittingTips.length > 0 && (
              <>
                <h3>Fitting tips for {city.name}</h3>
                <ul className="tick-list">
                  {city.fittingTips.map((tip) => <li key={tip}>{tip}</li>)}
                </ul>
              </>
            )}
            <p>General rules on sealing, tightening and storing are in our <Link to="/bulk-orders#fitting">fitting and storage checklist</Link>.</p>
          </div>
        </div>
      </section>

      {/* Section 10: How orders are made and sent */}
      <section className="section section-light" id="logistics">
        <div className="container">
          <div className="custom-fab-grid">
            <div className="custom-fab-photo">
              <Img
                src="/assets/images/cnc-turning-ss-nipple.webp"
                alt="CNC lathe cutting a thread on a stainless steel nipple"
              />
            </div>

            <div className="custom-fab-content">
              <span className="tagline-badge">Made in Ahmedabad</span>
              <h2>Supply From Our Works to {city.name}</h2>
              <p>{city.route} Your quote confirms the freight and transit time.</p>
              {city.whySunrise.length > 0 && (
                <ul className="tick-list">
                  {city.whySunrise.map((reason) => <li key={reason}>{reason}</li>)}
                </ul>
              )}
              {city.customDetails.length > 0 && (
                <>
                  <h3>Special nipples we machine for this area</h3>
                  <ul className="tick-list">
                    {city.customDetails.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </>
              )}
              <p>
                Add <Link to="/product-category/ss-couplings">couplings</Link>, <Link to="/product-category/ss-flanges">flanges</Link>, <Link to="/product-category/ss-ms-tubes">pipes and tubes</Link> or <Link to="/product-category/ss-sheets-circles">sheets and circles</Link> to the same list.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Where City's SS Nipples Go / Industries Served (Agrifuture Style Cards) */}
      <section className="section" id="industries">
        <div className="container">
          <div className="section-header text-center">
            <span className="tagline-badge">Sectors Served</span>
            <h2>Where {city.name}'s SS Nipples Go</h2>
          </div>

          <div className="agri-apps-grid">
            {city.industries.map((ind, idx) => (
              <div 
                key={idx}
                className="agri-app-card"
                style={{ backgroundImage: `url('${industryImages[idx % industryImages.length]}')` }}
              >
                <div className="agri-app-content">
                  <span className="agri-app-icon">{industryIcons[idx % industryIcons.length]}</span>
                  <h3 className="agri-app-title">{ind.name}</h3>
                  <p className="agri-app-desc">{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: FAQ (Centered Content) */}
      <section className="section section-light" id="faq">
        <div className="container" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div className="section-header text-center">
            <span className="tagline-badge">FAQs</span>
            <h2>{city.name} SS Nipple Frequently Asked Questions</h2>
          </div>

          <FaqAccordion items={city.faqs} />
        </div>
      </section>

      {/* Section 13: Quote form */}
      <QuoteSection title={city.ctaHeadline} text={city.ctaSub} productName={`SS nipples for ${city.name}`} />

      {/* Section 14: Nearby cities */}
      <section className="section section-light">
        <div className="container">
          <h2 className="nearby-title">SS nipples in nearby cities</h2>
          <ul className="link-list">
            {(city.neighbourLinks || []).map((nearby) => {
              const nearbyPath = nearby.to || `/${stateOfCity(nearby.slug).slug}/${nearby.slug}`;
              return <li key={nearbyPath + nearby.name}><Link to={nearbyPath}>{nearby.name}</Link></li>;
            })}
            <li><Link to={`/${state.slug}`}>All {state.name} cities</Link></li>
            <li><Link to="/market-area">All cities we supply</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
