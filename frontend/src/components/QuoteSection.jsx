import React from 'react';
import QuoteForm from './QuoteForm';
import { PHONE, PHONE_HREF, whatsappLink } from '../site';

// Bottom-of-page enquiry block that every "Get a Quote" button points to.
export default function QuoteSection({ title, text, productName }) {
  return (
    <section className="section" id="quote-form">
      <div className="container quote-section">
        <div className="quote-section-text">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="quote-section-btns">
            <a href={PHONE_HREF} className="btn btn-primary btn-lg">Call {PHONE}</a>{' '}
            <a href={whatsappLink(`Hi Sunrise Industries, I need a quote for ${productName}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">WhatsApp Us</a>
          </div>
          <p className="quote-section-hint">Have a drawing or an old part? Send a photo on WhatsApp and mention the quantity.</p>
        </div>
        <div className="quote-card">
          <QuoteForm productName={productName} />
        </div>
      </div>
    </section>
  );
}
