import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import Img from '../components/Img';
import { imageAlt, productImage } from '../data/imageAlts';
import FaqAccordion from '../components/FaqAccordion';
import QuoteSection from '../components/QuoteSection';
import Seo from '../components/Seo';
import { faqSchema } from '../seo/schema';
import LinkTable from '../components/LinkTable';

const crumbs = [{ name: 'About Us', path: '/about-us' }];

const aboutFaqs = [
  { q: 'Is Sunrise Industries a manufacturer or a trader?', a: 'A manufacturer. Nipples are cut, threaded and checked at our works on Rakhiyal Road, Ahmedabad. We also hold stock of pipe, tube, sheet and fittings, so one order can cover both.' },
  { q: 'When was the company started?', a: 'In 2010, in Ahmedabad. Our team brings 25+ years of combined experience in this trade.' },
  { q: 'Are you ISO certified?', a: 'Yes. Our quality system is certified to ISO 9001:2015. Ask for a copy of the certificate with your vendor registration form.' },
  { q: 'Which countries do you export to?', a: 'We export to 5+ countries, with documents and export packing. Write to exports@sunrise.industries with your port and thread standard.' },
  { q: 'Can I visit before placing a large order?', a: 'Yes. Call first to fix a time. Bring your drawing or the fitting that the nipple has to match.' }
];

const facts = [
  ['Company', 'Sunrise Industries, Ahmedabad, Gujarat, India'],
  ['Started', '2010'],
  ['Main product', 'Stainless steel pipe nipples, 1/8" to 4" NB'],
  ['Also makes and supplies', 'MS and brass nipples, couplings, flanges, tubes, sheets, brass parts and CNC parts'],
  ['Grades', 'SS 304, 304L, 316, 316L, mild steel, brass'],
  ['Threads', 'BSPT, BSPP and NPT'],
  ['Production', '10+ lines for CNC turning and threading'],
  ['Quality system', 'ISO 9001:2015'],
  ['Papers on request', 'EN 10204 3.1 certificate, NABL lab report, dimensional report'],
  ['Markets', 'All Indian states and 5+ export countries']
];

export default function AboutUs() {
  return (
    <>
      <Seo
        title="About Sunrise Industries | SS Nipple Maker, Ahmedabad"
        description="Sunrise Industries has made stainless steel nipples, fittings and CNC parts in Ahmedabad since 2010. See how we work, check quality and serve buyers."
        path="/about-us"
        image="/assets/images/gauge-check.webp"
        pageType="AboutPage"
        breadcrumbs={crumbs}
        extra={[faqSchema(aboutFaqs)]}
      />
      {/* Section 1: Banner */}
      <section className="page-banner">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <h1>About Sunrise Industries: SS Nipples and Precision Parts From Ahmedabad</h1>
          <p className="page-banner-sub">
            Making and stocking stainless steel nipples, fittings and CNC parts since 2010.
          </p>
        </div>
      </section>

      {/* Section 2: Our story */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Our Origins</span>
            <h2>We Started With a Small Part and Built a Business Around It</h2>
            <p className="section-subhead">Why a nipple maker cares so much about small details</p>
          </div>
          <div className="prose">
            <p>Sunrise Industries began in 2010 as a small workshop in Ahmedabad. The first product was the stainless steel nipple. When it is right, nobody notices it. When it is wrong, a line leaks, a plant stops and somebody gets a phone call.</p>
            <p>That taught us to check three things before anything else: the thread, the grade and the length. A nipple that is a little too short, or made of the wrong steel, is worse than no nipple at all.</p>
            <p>Buyers then asked for the parts on either side of the nipple. First came couplings and flanges, then tubes and sheets, then parts machined to a drawing. Today we run 10+ production lines and hold stainless steel, mild steel and brass in stock.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Company facts */}
      <section className="section section-light" id="company-facts">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Company Facts</span>
            <h2>Sunrise at a Glance</h2>
            <p className="section-subhead">The details buyers ask for first</p>
          </div>
          <LinkTable label="Company facts" columns={['Detail', 'Answer']} rows={facts} />
        </div>
      </section>

      {/* Section 4: What we do */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Capabilities</span>
            <h2>From a Single Nipple to a Full Production Run</h2>
            <p className="section-subhead">Our main product and what grew around it</p>
          </div>

          <div className="cards-grid range-grid">
            <div className="feature-card">
              <div className="product-thumb-wrap"><Img src={productImage('ss-304-nipple')} alt={imageAlt(productImage('ss-304-nipple'))} /></div>
              <h3 className="feature-card-title">Stainless Steel Nipples</h3>
              <p className="feature-card-desc">
                Hex, barrel, close, reducing and hose nipples in SS 304 and 316, with mild steel and brass options.
              </p>
              <Link to="/product-category/ss-nipples" className="feature-card-btn">View SS nipples &rarr;</Link>
            </div>

            <div className="feature-card">
              <div className="product-thumb-wrap"><Img src={productImage('ss-weld-neck-flange')} alt={imageAlt(productImage('ss-weld-neck-flange'))} /></div>
              <h3 className="feature-card-title">Fittings &amp; Flanges</h3>
              <p className="feature-card-desc">
                Couplings up to Class 6000, flanges in Class 150 to 600, and investment-cast elbows, tees and unions.
              </p>
              <Link to="/product-category/ss-flanges" className="feature-card-btn">View SS flanges &rarr;</Link>
            </div>

            <div className="feature-card">
              <div className="product-thumb-wrap"><Img src={productImage('ss-round-tube')} alt={imageAlt(productImage('ss-round-tube'))} /></div>
              <h3 className="feature-card-title">Pipes, Tubes &amp; Flat Products</h3>
              <p className="feature-card-desc">
                Seamless, welded and EFW pipes, plus stainless sheets, plates, coils and slit strips.
              </p>
              <Link to="/product-category/ss-ms-tubes" className="feature-card-btn">View tubes &rarr;</Link>
            </div>

            <div className="feature-card">
              <div className="product-thumb-wrap"><Img src={productImage('ss-perforated-sheet')} alt={imageAlt(productImage('ss-perforated-sheet'))} /></div>
              <h3 className="feature-card-title">Special Products</h3>
              <p className="feature-card-desc">
                Perforated sheets, expanded metal mesh, decorative sheets and profiles, billets and special alloy plates.
              </p>
              <Link to="/product-category/ss-sheets-circles" className="feature-card-btn">View sheets and circles &rarr;</Link>
            </div>

            <div className="feature-card">
              <div className="product-thumb-wrap"><Img src={productImage('cnc-machined-components')} alt={imageAlt(productImage('cnc-machined-components'))} /></div>
              <h3 className="feature-card-title">Custom Machining</h3>
              <p className="feature-card-desc">
                CNC machining in stainless, mild steel, brass and aluminium, from one-off prototypes to mass production.
              </p>
              <Link to="/product-category/cnc-machining-services" className="feature-card-btn">View CNC machining &rarr;</Link>
            </div>

            <div className="feature-card">
              <div className="product-thumb-wrap"><Img src={productImage('sheet-metal-fabrication')} alt={imageAlt(productImage('sheet-metal-fabrication'))} /></div>
              <h3 className="feature-card-title">Fabrication &amp; Finishing</h3>
              <p className="feature-card-desc">
                Laser cutting, sheet-metal bending, powder coating, pickling passivation and PVD coating.
              </p>
              <Link to="/product-category/custom-manufacturing" className="feature-card-btn">View custom manufacturing &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: How we work */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Manufacturing Process</span>
            <h2>How a Nipple Gets Made at Sunrise</h2>
            <p className="section-subhead">Four steps, each with a check</p>
          </div>

          <ol className="steps-list">
            <li><strong>Material:</strong> Pipe or hex bar is picked by grade and wall. Each lot of SS 304 and SS 316 is tested by spectrometer, because the two look the same.</li>
            <li><strong>Cutting and threading:</strong> Pipe is cut to length, or hex bar is turned, and the thread is cut on a CNC lathe.</li>
            <li><strong>Inspection:</strong> Each batch is checked with ring and plug gauges. Length and finish are checked too.</li>
            <li><strong>Packing:</strong> Threads get a cap or sleeve, since one dent on the first thread can spoil a joint. Then the goods go by road, or in export packing by sea.</li>
          </ol>
          <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '1rem' }}>
            Material, machining and finishing are in one place, so there are fewer hand-overs where something can go wrong.
          </p>
        </div>
      </section>

      {/* Section 7: Quality */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Quality Assurance</span>
            <h2>What ISO 9001 Means for Your Order</h2>
            <p className="section-subhead">Records that lead back from the box to the bar</p>
          </div>
          <div className="text-photo">
            <div className="prose">
              <p>Our quality system is certified to ISO 9001:2015. In daily work that means written steps, fixed inspection points and records for each batch. If you have a question about a part months later, the batch can be traced.</p>
              <p>ISO 9001 covers how we work. It does not certify the metal in your box. For that, ask for an EN 10204 3.1 certificate with the enquiry, or a NABL lab report if your project needs one. Our <Link to="/bulk-orders">bulk order guide</Link> explains which paper proves what.</p>
            </div>
            <figure>
              <Img src="/assets/images/gauge-check.webp" alt={imageAlt('/assets/images/gauge-check.webp')} />
              <figcaption>A nipple between a ring gauge and a plug gauge (3D illustration)</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 8: Core values */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Working With Us</span>
            <h2>What Buyers Can Expect</h2>
          </div>

          <div className="conditions-grid">
            <div className="condition-item">
              <h3>You talk to the maker</h3>
              <p>There is no trader in between. A question about a thread goes to the shop that cuts it.</p>
            </div>
            <div className="condition-item">
              <h3>The cheaper grade, if it is enough</h3>
              <p>We say so when SS 304 will do. We also say so when it will not last and SS 316 will.</p>
            </div>
            <div className="condition-item">
              <h3>Questions before cutting</h3>
              <p>If a thread, wall or length is missing from your list, we ask. Guessing is how good metal turns into scrap.</p>
            </div>
            <div className="condition-item">
              <h3>Small and large orders</h3>
              <p>A maintenance store can buy a short list. An OEM can place repeat runs to one drawing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Industries and markets */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Markets We Serve</span>
            <h2>Who We Supply</h2>
            <p className="section-subhead">Industrial buyers across sectors, in India and overseas</p>
          </div>
          <div className="prose">
            <p>
              Plants buy from us for maintenance and shutdowns. OEMs and skid builders buy one size again and again. Contractors send floor-wise lists for towers and hospitals, and dealers take boxed stock sizes.
            </p>
            <p>
              They work in water treatment, chemicals, food and dairy, pharma utilities, oil and gas, textiles, vehicles, power and building services. See the <Link to="/market-area">80 cities we supply</Link> for local advice.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Visit us */}
      <section className="section section-light" id="visit">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">Factory Location</span>
            <h2>Come and See Where It's Made</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Ahmedabad Manufacturing Facility</h3>
              <p style={{ lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                <strong>Address:</strong><br />
                125-41, Small Scale Co Op Ind Estate Ltd,<br />
                B/H Ajit Mill, Rakhiyal Road,<br />
                Ahmedabad 380023, Gujarat, India.
              </p>
              <p style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
                <strong>Call:</strong> +91 62641 31446 | +91 97830 43132<br />
                <strong>Email:</strong> info@sunrise.industries | sales@sunrise.industries
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <a href="tel:+916264131446" className="btn btn-primary btn-md">
                  Arrange a Factory Visit &rarr;
                </a>
              </div>
            </div>

            <div style={{ borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--light-border)', minHeight: '300px' }}>
              <iframe
                title="Sunrise Industries Location Map"
                src="https://maps.google.com/maps?q=Rakhiyal+Road+Ahmedabad+380023&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: About FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="tagline-badge">FAQs</span>
            <h2>About Sunrise FAQs</h2>
          </div>
          <FaqAccordion items={aboutFaqs} />
        </div>
      </section>

      {/* Section 13: Quote form */}
      <QuoteSection
        title="Looking for an SS Nipple Supplier You Can Rely On?"
        text="Tell us the type, size, grade, thread and quantity you need."
        productName="SS Nipples"
      />
    </>
  );
}
