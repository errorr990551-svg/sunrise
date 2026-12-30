import React from 'react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import Img from '../components/Img';
import { imageAlt } from '../data/imageAlts';
import QuoteForm from '../components/QuoteForm';
import { PHONE, PHONE_HREF, PHONE_2, PHONE_2_HREF, whatsappLink } from '../site';

const crumbs = [{ name: 'Contact Us', path: '/contact-us' }];

const template = `Company and GSTIN:
Delivery city and pin code:
Needed by:

1) SS hex nipple, 1/2", BSPT both ends, SS 304, 500 pcs
2) SS barrel nipple, 1" x 100 mm, Sch 80, NPT both ends, SS 316, 200 pcs
3) SS reducing nipple, 1" BSPT x 1/2" NPT, SS 316, 100 pcs

Fluid, pressure and temperature:
Certificate needed (none / EN 10204 3.1 / lab report):
Packing (loose / counted boxes / by site):`;

const otherReasons = [
  ['Export enquiry', 'Write to exports@sunrise.industries. Give the destination port, the delivery term you want (such as FOB or CIF), the thread standard and the papers your customs office needs.'],
  ['Part to a drawing or sample', 'Send a PDF or a clear photo beside a ruler. Mark the sizes that matter and say what the part connects to. You can post a worn piece to the works address.'],
  ['Question about a past order', 'Keep the invoice number and the heat number from the tag ready. A photo of the part, the box label and the joint helps to find the batch.'],
  ['Visit to the works', 'Call before you travel, so the right person is there. Bring a sample of the fitting your nipple has to match.']
];

export default function ContactUs() {
  return (
    <>
      <Seo
        title="Contact Sunrise Industries, Ahmedabad | SS Nipple Quotes"
        description="Call or WhatsApp +91 62641 31446 or send your size list for a quote on SS, MS and brass nipples. Works at Rakhiyal Road, Ahmedabad 380023."
        path="/contact-us"
        image="/assets/images/nipple-range.webp"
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

            <h2 className="contact-checklist-title">Not sure what to ask for?</h2>
            <p>Call with the old fitting in your hand. The outside diameter, a count of the threads over 25 mm and the use of the line are enough to start.</p>
          </div>

          <div className="quote-card" id="quote-form">
            <h2>Request a quote</h2>
            <QuoteForm productName="Pipe Nipples and Fittings" />
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container text-photo">
          <div className="prose">
            <h2>A size list you can copy</h2>
            <p>Most delays come from one missing detail, usually the thread or the length. Copy this list, change the lines and send it by email or WhatsApp.</p>
            <pre className="copy-list" tabIndex={0} aria-label="Sample enquiry">{template}</pre>
            <a href={whatsappLink(template)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">Open this list in WhatsApp</a>
          </div>
          <figure>
            <Img src="/assets/images/nipple-range.webp" alt={imageAlt('/assets/images/nipple-range.webp')} />
            <figcaption>Barrel, hex and close types in stainless steel, mild steel and brass (3D illustration)</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Writing about something else</h2>
          <dl className="note-grid">
            {otherReasons.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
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
