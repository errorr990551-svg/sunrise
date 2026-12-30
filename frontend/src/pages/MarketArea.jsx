import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import Img from '../components/Img';
import { imageAlt } from '../data/imageAlts';
import QuoteSection from '../components/QuoteSection';
import Seo from '../components/Seo';
import { itemListSchema } from '../seo/schema';
import { states } from '../data/locations';

const crumbs = [{ name: 'Market Area', path: '/market-area' }];

// Main buyers in each state and the grade they usually start with
const summaries = {
  'tamil-nadu': 'Pumps, vehicles, textiles and boilers. SS 304 inland, SS 316 on the coast and in dye houses.',
  maharashtra: 'Chemicals, machines, sugar and tall buildings. SS 316L along the Tarapur to Taloja belt, Schedule 80 for sugar mills.',
  karnataka: 'Workshops, aerospace, steel and cement. SS 304 for most lines, SS 316 in Mangaluru.',
  telangana: 'Bulk drugs, data centres, rice mills and power. SS 316L for reactors, SS 304 for chilled water.',
  'west-bengal': 'Foundries, steel, tea, jute and docks. Schedule 80 for steam, SS 316L at Haldia.',
  'madhya-pradesh': 'Food plants, vehicles, cement and coal power. SS 304 for most lines, on short road legs from Gujarat.',
  'andhra-pradesh': 'Ports, shrimp, pharma and spinning. SS 316 near salt water, SS 304 inland.',
  odisha: 'Steel, aluminium, mines and a refinery. Heavy walls first, then SS 316 at the ports.'
};

const deliveryNotes = [
  ['Compare prices on one basis', 'An ex-works price leaves out freight. A price "FOR your city" includes it. Ask every supplier for the same one.'],
  ['Give the pin code and the gate', 'Say whether a large truck can reach you. Old market streets often take only small vehicles during the day.'],
  ['Put your GSTIN on the order', 'Goods sent from Gujarat to another state are billed with IGST. Your GST number must be on the invoice for you to claim the credit.'],
  ['Expect an e-way bill', 'It is normally needed when the goods in one invoice are worth more than ₹50,000. The number should reach you with the dispatch details.'],
  ['Count before you sign', 'Check the number of cartons against the transport receipt. Write any damage on it while the driver is still there.'],
  ['Order by weight', 'Small parcels cost the most per kilo. Joining two months of needs often saves more than a lower unit price.']
];

export default function MarketArea() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = states.map(group => {
    const term = searchTerm.toLowerCase().trim();
    const stateMatches = group.name.toLowerCase().includes(term);
    const matchedCities = group.cities.filter(c => c.name.toLowerCase().includes(term));

    if (stateMatches) {
      return group;
    }
    if (matchedCities.length > 0) {
      return {
        ...group,
        cities: matchedCities
      };
    }
    return null;
  }).filter(Boolean);

  return (
    <div className="market-area-page">
      <Seo
        title="SS Nipple Supplier Across India: 80 Cities | Sunrise"
        description="Sunrise Industries supplies SS nipples from Ahmedabad to 80 industrial cities in 8 states, from Chennai and Mumbai to Kolkata and Hyderabad. Find yours."
        path="/market-area"
        image="/assets/images/counted-carton.webp"
        pageType="CollectionPage"
        breadcrumbs={crumbs}
        extra={[itemListSchema('States supplied', states.map((state) => ({ name: state.name, path: `/${state.slug}` })))]}
      />
      {/* Hero / Header Section matching Homepage theme */}
      <section className="market-header-section">
        <div className="container">
          <Breadcrumbs items={crumbs} />

          <div className="market-title-wrap">
            <span className="tagline-badge">8 states, 80 cities</span>
            <h1 className="market-page-title">
              SS Nipple Supplier in 80 Cities Across India
            </h1>
            <div className="market-title-underline"></div>
            <p className="market-page-desc">
              Orders for Indian buyers leave our Ahmedabad works by road. Open your state for a buying calendar, or your city for the grades, walls and threads that local plants use.
            </p>
          </div>

          {/* Search Box */}
          <div className="market-search-wrap">
            <input
              type="text"
              placeholder="Search city (e.g. Hyderabad, Bengaluru, Mumbai, Pune, Chennai)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search for a city or state"
              className="market-search-input"
            />
          </div>
        </div>
      </section>

      {/* Main Grid of State City Boxes */}
      <section className="market-content-section">
        <div className="container">
          {filteredData.map((group) => (
            <div key={group.slug} className="market-state-block">
              <div className="market-state-header">
                <h2 className="market-state-title"><Link to={`/${group.slug}`}>{group.name}</Link></h2>
                <p className="market-state-summary">{summaries[group.slug]}</p>
              </div>

              <div className="market-city-grid">
                {group.cities.map((city) => (
                  <Link
                    key={city.name}
                    to={`/${group.slug}/${city.slug}`}
                    className="market-city-box"
                  >
                    <span className="market-city-name">{city.name}</span>
                    <span className="market-city-badge">&rarr;</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {filteredData.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
              <h3>No cities found matching "{searchTerm}"</h3>
              <p style={{ marginTop: '0.5rem' }}>Try searching another city or clear the search input.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2>Buying from Ahmedabad when your plant is in another state</h2>
          <div className="text-photo">
            <dl className="note-grid">
              {deliveryNotes.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>
            <figure>
              <Img src="/assets/images/counted-carton.webp" alt={imageAlt('/assets/images/counted-carton.webp')} />
              <figcaption>Threads capped and one size per box for the road (3D illustration)</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <QuoteSection
        title="City not on the list? We still deliver."
        text="Orders leave our Ahmedabad works for buyers across India. Send your size list and pin code for a quote."
        productName="SS Nipples"
      />
    </div>
  );
}
