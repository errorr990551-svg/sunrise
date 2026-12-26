import React from 'react';
import QuoteForm from './QuoteForm';

export default function EnquiryModal({ isOpen, onClose, productName = 'SS Barrel Nipple' }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Request a quote">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <div className="modal-header">
          <span className="modal-badge">Direct Factory RFQ</span>
          <p className="modal-title">Request a Quick Quote</p>
          <p className="modal-subtitle">
            Factory pricing for <strong>{productName}</strong> from our Ahmedabad manufacturing facility.
          </p>
        </div>

        {/* Keyed by product so the form never keeps the previous product's details */}
        <QuoteForm key={productName} productName={productName} />
      </div>
    </div>
  );
}
