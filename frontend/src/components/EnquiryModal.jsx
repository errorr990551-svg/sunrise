import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import QuoteForm from './QuoteForm';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// The browser's own <dialog>: Escape closes it, focus stays inside and returns to the button afterwards.
export default function EnquiryModal({ isOpen, onClose, productName }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const pressedOutside = useRef(false);
  const [wasOpened, setWasOpened] = useState(false);
  const [sentCount, setSentCount] = useState(0);
  const sent = useRef(false);

  if (isOpen && !wasOpened) setWasOpened(true);

  useBrowserLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return undefined;
    // Browsers from before 2022 have no pop-up dialog: use the form on the contact page
    if (!dialog.showModal) {
      window.location.assign('/contact-us');
      return undefined;
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    // On touch screens this would open the keyboard over the form
    if (window.matchMedia('(pointer: fine)').matches) nameRef.current?.focus();
    return () => dialog.close();
  }, [isOpen, wasOpened]);

  if (!wasOpened) return null;

  const isOutside = (event) => {
    const box = dialogRef.current.getBoundingClientRect();
    return event.target === dialogRef.current
      && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
  };

  // What was typed stays if the pop-up is closed by mistake. After sending, the next one starts empty.
  const handleClose = () => {
    if (sent.current) {
      sent.current = false;
      setSentCount((count) => count + 1);
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-container"
      aria-label="Request a quote"
      onClose={handleClose}
      onPointerDown={(event) => { pressedOutside.current = isOutside(event); }}
      onClick={(event) => { if (pressedOutside.current && isOutside(event)) dialogRef.current.close(); }}
    >
      <button type="button" className="modal-close-btn" onClick={() => dialogRef.current.close()} aria-label="Close">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>

      <div className="modal-header">
        <span className="modal-badge">Direct Factory RFQ</span>
        <p className="modal-title">Request a Quick Quote</p>
        <p className="modal-subtitle">
          Factory pricing for <strong>{productName}</strong> from our Ahmedabad manufacturing facility.
        </p>
      </div>

      {/* Keyed by product so the form never keeps the previous product's details */}
      <QuoteForm key={`${productName}-${sentCount}`} productName={productName} nameRef={nameRef} onSent={() => { sent.current = true; }} />
    </dialog>
  );
}
