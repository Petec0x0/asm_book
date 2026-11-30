// Counts a page view with the self-hosted analytics on petec0x0.me
// (portfolio netlify/functions/hit.js), whose dashboard shows both sites.
// The request is a cross-origin sendBeacon: a plain-text POST, so the browser
// sends it without a CORS preflight and petec0x0.me matches our origin
// (https://asmlab.petec0x0.me) against its allow-list. No cookies or
// identifiers are sent; visits are dropped in development and when the
// visitor asks not to be tracked.
const ENDPOINT = import.meta.env.VITE_STATS_ENDPOINT || 'https://petec0x0.me/api/hit';

export function trackPageView() {
  if (!import.meta.env.PROD) return;
  if (navigator.doNotTrack === '1' || window.globalPrivacyControl) return;
  const body = JSON.stringify({ p: location.pathname, r: document.referrer });
  try {
    if (!navigator.sendBeacon?.(ENDPOINT, body)) {
      fetch(ENDPOINT, { method: 'POST', body, keepalive: true, mode: 'no-cors' }).catch(() => {});
    }
  } catch {
    /* analytics must never break the page */
  }
}
