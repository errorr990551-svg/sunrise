import React, { useId, useState } from 'react';
import { enquiryOnWhatsApp, sendEnquiry } from '../utils/sendEnquiry';
import { PHONE, PHONE_HREF } from '../site';

// Quote request form, used inside the pop-up and directly on pages.
export default function QuoteForm({ productName, nameRef, onSent, className = '' }) {
  const id = useId();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    grade: '',
    size: '',
    quantity: '',
    notes: '',
    website: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      await sendEnquiry({ ...formData, product: productName });
      setSubmitted(true);
      onSent?.();
    } catch (err) {
      setError(err);
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="modal-success-state" role="status">
        <div className="success-icon">&#10003;</div>
        <p className="success-title">Thank you for your enquiry!</p>
        <p>Our sales engineer is reviewing your requirement and will share a formal quote within 2 working hours.</p>
        <div className="quick-contact-reminder">
          Need immediate dispatch? Call: <a href={PHONE_HREF}>{PHONE}</a>
        </div>
      </div>
    );
  }

  return (
    <form className={`modal-form ${className}`} onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${id}-name`}>Full Name *</label>
          <input
            id={`${id}-name`}
            ref={nameRef}
            autoComplete="name"
            type="text" 
            required 
            placeholder="e.g. Rajesh Sharma" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label htmlFor={`${id}-phone`}>Phone / WhatsApp *</label>
          <input
            id={`${id}-phone`}
            autoComplete="tel"
            type="tel"
            minLength={7}
            required 
            placeholder="e.g. +91 98765 43210" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${id}-email`}>Business Email *</label>
          <input
            id={`${id}-email`}
            autoComplete="email"
            type="email" 
            required 
            placeholder="e.g. purchase@company.com" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label htmlFor={`${id}-company`}>Company / Location</label>
          <input
            id={`${id}-company`}
            autoComplete="organization"
            type="text" 
            placeholder="e.g. Apex Piping, Mumbai" 
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
          />
        </div>
      </div>

      <div className="form-row form-row-three">
        <div className="form-group">
          <label htmlFor={`${id}-grade`}>Material Grade</label>
          <select
            id={`${id}-grade`}
            value={formData.grade}
            onChange={(e) => setFormData({...formData, grade: e.target.value})}
          >
            <option value="">Not sure yet</option>
            <option value="SS 304">SS 304</option>
            <option value="SS 304L">SS 304L</option>
            <option value="SS 316">SS 316</option>
            <option value="SS 316L">SS 316L</option>
            <option value="Mild Steel (Black)">Mild Steel (Black)</option>
            <option value="Mild Steel (Galvanised)">Mild Steel (GI)</option>
            <option value="Brass">Brass</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor={`${id}-size`}>Size</label>
          <input
            id={`${id}-size`}
            type="text"
            placeholder='e.g. 1/2" NB'
            value={formData.size}
            onChange={(e) => setFormData({...formData, size: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label htmlFor={`${id}-quantity`}>Estimated Qty</label>
          <input
            id={`${id}-quantity`}
            type="text" 
            placeholder="e.g. 500 pcs" 
            value={formData.quantity}
            onChange={(e) => setFormData({...formData, quantity: e.target.value})}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`${id}-notes`}>Length, thread and other details</label>
        <textarea
          id={`${id}-notes`}
          rows="3"
          placeholder="e.g. 100 mm long, BSPT both ends, delivery to Pune" 
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
        />
      </div>

      <input
        type="text"
        name="website"
        className="form-hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={formData.website}
        onChange={(e) => setFormData({...formData, website: e.target.value})}
      />

      <div className="modal-actions">
        {error && (
          <div className="form-error" role="alert">
            <p>{error.message}</p>
            {!error.canFix && (
              <div className="form-error-btns">
                <a href={enquiryOnWhatsApp({ ...formData, product: productName })} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Send on WhatsApp</a>
                <a href={PHONE_HREF} className="btn btn-outline">Call {PHONE}</a>
              </div>
            )}
          </div>
        )}
        <button type="submit" className="btn btn-primary modal-submit-btn" disabled={sending}>
          {sending ? 'Sending…' : <>Submit RFQ & Get Quote &rarr;</>}
        </button>
        <p className="privacy-note">
          🔒 Direct factory price. No spam. MTC 3.1 test certificates provided on request.
        </p>
      </div>
    </form>
  );
}
