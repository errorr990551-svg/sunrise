const FALLBACK_ERROR = 'We could not send your request. Please call or WhatsApp +91 62641 31446.';

// Sends a quote request to the site's mail handler (public/api/enquiry.php).
// Resolves when it was accepted; throws an Error with a message to show the visitor otherwise.
export async function sendEnquiry(fields) {
  let result = null;
  try {
    const response = await fetch('/api/enquiry.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, page: window.location.href })
    });
    result = await response.json();
  } catch {
    // Offline, or the server did not answer with JSON
  }
  if (!result?.ok) {
    throw new Error(result?.error || FALLBACK_ERROR);
  }
}
