// Small helpers shared by every template: escaping, icons, links and the brand mark.
// Templates write site-root links such as "/contact" and "/assets/x.jpg";
// build.mjs turns them into relative links so the site also works from disk.

/** Escapes text for use in HTML content or a double-quoted attribute. */
export function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/** Joins a list of rendered fragments. */
export const list = (items, render) => items.map(render).join('');

/** Pads a number to two digits: 1 → "01". */
export const pad = number => String(number).padStart(2, '0');

// Outline icons adapted from Google Material Icons (Apache 2.0):
// https://github.com/google/material-design-icons
const iconPaths = {
  arrow_outward: 'M6 18 18 6M8 6h10v10',
  arrow_forward: 'M4 12h15m-7-7 7 7-7 7',
  chevron_left: 'm15 6-6 6 6 6',
  chevron_right: 'm9 6 6 6-6 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  diamond: 'M6 5h12l4 5-10 10L2 10Z M2 10h20M9 5l-2 5 5 10 5-10-2-5',
  language: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a17 17 0 0 1 0 20 17 17 0 0 1 0-20Z'
};

export function icon(name) {
  return `<svg class="material-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">`
    + `<path d="${iconPaths[name]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/**
 * A link with a trailing arrow. `kind` is its CSS class:
 * 'text-link' (outward arrow), 'button' (forward arrow) or 'header-cta'.
 */
export function link(label, href, kind = 'text-link') {
  const arrow = icon(kind === 'button' ? 'arrow_forward' : 'arrow_outward');
  return `<a class="${kind}" href="${esc(href)}">${esc(label)} ${arrow}</a>`;
}

/** Link to the contact form with the enquiry type (and optionally a product) filled in. */
export function enquiryLink(type, item) {
  return '/contact?' + new URLSearchParams(item ? { type, item } : { type });
}

/** A photograph from /assets. The first image on a page loads eagerly. */
export function photo([filename, alt, className], { eager = false } = {}) {
  const cls = className ? ` class="${className}"` : '';
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img${cls} src="/assets/${filename}" alt="${esc(alt)}" ${loading} decoding="async">`;
}

// The hallmark: a step-cut stone with a V formed by a broad left facet and a fine right edge.
const hallmark = '<path d="M13 5h22l9 10v8L24 45 4 23v-8Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>'
  + '<path d="M9 16h13v1.6h-3.4l6.7 13.9 6.9-13.9h-3.7V16H39v1.6h-3.4L24.5 39 13.2 17.6H9Z" fill="currentColor"/>'
  + '<path d="m24 8 3 3.5-3 3.5-3-3.5Z" fill="currentColor"/>';

export const favicon = 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 50" color="#522c3f"><rect width="48" height="50" rx="6" fill="#faf8f2"/>${hallmark}</svg>`
);

export const wordmark = `<a class="wordmark" href="/" aria-label="Varsha Impex home">`
  + `<svg class="mark" viewBox="0 0 48 50" aria-hidden="true" focusable="false">${hallmark}</svg>`
  + `<span class="brand-type"><span class="brand-name">Varsha</span><span class="brand-impex">Impex</span></span></a>`;
