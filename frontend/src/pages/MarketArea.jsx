import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import QuoteSection from '../components/QuoteSection';
import Seo from '../components/Seo';
import { itemListSchema } from '../seo/schema';
import { states } from '../data/locations';

const crumbs = [{ name: 'Market Area', path: '/market-area' }];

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
        pageType="CollectionPage"
        breadcrumbs={crumbs}
        extra={[itemListSchema('States supplied', states.map((state) => ({ name: state.name, path: `/${state.slug}` })))]}
      />
      {/* Hero / Header Section matching Homepage theme */}
      <section className="market-header-section">
        <div className="container">
          <Breadcrumbs items={crumbs} />

          <div className="market-title-wrap">
            <span className="tagline-badge">Domestic &amp; Regional Supply</span>
            <h1 className="market-page-title">
              SS Nipple Supplier in 80 Cities Across India
            </h1>
            <div className="market-title-underline"></div>
            <p className="market-page-desc">
              Supplying stainless steel nipples, couplings, flanges, and precision CNC components manufactured in Ahmedabad across key manufacturing clusters with complete MTC 3.1 certification and fast dispatch.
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
                <span className="tagline-badge" style={{ margin: 0 }}>Active Industrial Corridor</span>
                <h2 className="market-state-title" style={{ marginTop: '0.35rem' }}><Link to={`/${group.slug}`}>{group.name}</Link></h2>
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

      <QuoteSection
        title="City not on the list? We still deliver."
        text="Orders leave our Ahmedabad works for buyers across India. Send your size list and pin code for a quote."
        productName="SS Nipples"
      />
    </div>
  );
}
