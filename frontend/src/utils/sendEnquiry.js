import { whatsappLink } from '../site';

const FALLBACK_ERROR = 'We could not send your request from this page. Your details are ready to go by WhatsApp instead.';

// Sends a quote request to the site's mail handler (public/api/enquiry.php).
// Resolves when it was accepted. Otherwise throws an Error with a message for the visitor;
// error.canFix is true when the visitor only has to correct a field.
export async function sendEnquiry(fields) {
  let result = null;
  let status = 0;
  try {
    const response = await fetch('/api/enquiry.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, page: window.location.href })
    });
    status = response.status;
    result = await response.json();
  } catch {
    // Offline, or the server did not answer with JSON
  }
  if (!result?.ok) {
    const canFix = status === 422 && Boolean(result?.error);
    throw Object.assign(new Error(canFix ? result.error : FALLBACK_ERROR), { canFix });
  }
}

// The same request as a WhatsApp message, for when the form cannot be sent.
export function enquiryOnWhatsApp({ product, name, phone, email, company, grade, size, quantity, notes }) {
  const lines = [
    ['Product', product], ['Grade', grade], ['Size', size], ['Quantity', quantity], ['Details', notes],
    ['Name', name], ['Phone', phone], ['Email', email], ['Company', company]
  ].filter(([, value]) => value?.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
  return whatsappLink(['Hi Sunrise Industries, please quote for:', ...lines].join('\n'));
}
