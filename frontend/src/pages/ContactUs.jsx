import React from 'react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import QuoteForm from '../components/QuoteForm';
import { PHONE, PHONE_HREF, PHONE_2, PHONE_2_HREF, whatsappLink } from '../site';

const crumbs = [{ name: 'Contact Us', path: '/contact-us' }];

export default function ContactUs() {
  return (
    <>
      <Seo
        title="Contact Sunrise Industries, Ahmedabad | SS Nipple Quotes"
        description="Call or WhatsApp +91 62641 31446 or send your size list for a quote on SS, MS and brass nipples. Works at Rakhiyal Road, Ahmedabad 380023."
        path="/contact-us"
        pageType="ContactPage"
        breadcrumbs={crumbs}
      />
      <section className="page-banner">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <h1>Contact Sunrise Industries</h1>
          <p className="page-banner-sub">Send your size list, drawing or question. For the fastest answer, call or WhatsApp {PHONE}.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div>
            <h2>Talk to us</h2>
            <dl className="contact-details">
              <dt>Phone and WhatsApp</dt>
              <dd><a href={PHONE_HREF}>{PHONE}</a><br /><a href={PHONE_2_HREF}>{PHONE_2}</a></dd>
              <dt>Quotes and orders</dt>
              <dd><a href="mailto:sales@sunrise.industries">sales@sunrise.industries</a></dd>
              <dt>Exports</dt>
              <dd><a href="mailto:exports@sunrise.industries">exports@sunrise.industries</a></dd>
              <dt>General questions</dt>
              <dd><a href="mailto:info@sunrise.industries">info@sunrise.industries</a></dd>
              <dt>Works</dt>
              <dd>
                <address>
                  Sunrise Industries<br />
                  125-41, Small Scale Co Op Ind Estate Ltd,<br />
                  B/H Ajit Mill, Rakhiyal Road,<br />
                  Ahmedabad 380023, Gujarat, India
                </address>
              </dd>
            </dl>
            <a href={whatsappLink('Hi Sunrise Industries, I need a quote for SS nipples.')} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">WhatsApp Us</a>

            <h2 className="contact-checklist-title">What to include in your enquiry</h2>
            <ul className="tick-list">
              <li>Type: hex, barrel, close, reducing or hose nipple</li>
              <li>Size and length</li>
              <li>Thread at each end: BSPT, BSPP or NPT</li>
              <li>Grade: SS 304, 304L, 316, 316L, MS or brass</li>
              <li>Quantity and delivery city</li>
            </ul>
          </div>

          <div className="quote-card" id="quote-form">
            <h2>Request a quote</h2>
            <QuoteForm productName="Pipe Nipples and Fittings" />
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2>Find our works in Ahmedabad</h2>
          <iframe
            className="contact-map"
            title="Map of Rakhiyal Road, Ahmedabad 380023"
            src="https://maps.google.com/maps?q=Small+Scale+Co+Op+Ind+Estate+Rakhiyal+Road+Ahmedabad+380023&z=15&output=embed"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
