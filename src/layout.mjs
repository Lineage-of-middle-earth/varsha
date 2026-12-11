// The frame around every page: <head>, header, footer.
import { contact as c, mainNav, legalNav } from './content.mjs';
import { esc, list, icon, link, enquiryLink, favicon, wordmark } from './html.mjs';

const arrow = icon('arrow_outward');
export const emailLink = `<a href="mailto:${c.email}">${c.email}</a>`;
export const phoneLink = `<a href="${c.phoneHref}">${c.phone}</a>`;
export const whatsappLink = (label = 'WhatsApp') => `<a href="${c.whatsapp}">${label} ${arrow}</a>`;

function header(currentPage) {
  const navLinks = list(mainNav, ([label, slug]) =>
    `<a href="/${slug}"${slug === currentPage ? ' aria-current="page"' : ''}>${label}</a>`);
  return `<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap head">
    ${wordmark}
    <nav id="main-nav" aria-label="Main navigation">${navLinks}</nav>
    ${link('Request catalogue', enquiryLink('Catalogue request'), 'header-cta')}
    <button class="menu" aria-controls="main-nav" aria-expanded="false">Menu ${icon('menu')}</button>
  </div>
</header>`;
}

function footerCta() {
  return `<div class="wrap foot-cta">
    <div><small>Contact us</small><strong>Planning a wholesale order or custom 925 silver line?</strong></div>
    <div class="actions">${link('Contact us', '/contact', 'button')}<a class="text-link" href="${c.whatsapp}">WhatsApp ${arrow}</a></div>
  </div>`;
}

function footer({ showCta }) {
  return `<footer>
  ${showCta ? footerCta() : ''}
  <div class="wrap footgrid">
    <div class="foot-brand">
      ${wordmark}
      <p>Manufacturer &amp; wholesale supplier of 925 sterling silver jewellery and calibrated gemstones in Jaipur.</p>
      <small class="foot-gst">GSTIN · ${c.gst}</small>
    </div>
    <div>
      <b>Explore</b>${list(mainNav, ([label, slug]) => `<a href="/${slug}">${label}</a>`)}<a href="${esc(enquiryLink('Catalogue request'))}">Request catalogue ${arrow}</a>
    </div>
    <div class="foot-legal">
      <b>Legal</b>
      <div class="foot-legal-links">${list(legalNav, ([label, slug]) => `<a href="/${slug}">${esc(label)}</a>`)}</div>
    </div>
    <div>
      <b>Contact us</b>
      <address>${esc(c.address)}</address>${phoneLink}${emailLink}${whatsappLink()}<span>${c.hours}</span>
    </div>
  </div>
  <div class="wrap footline"><span>Varsha Impex · Jaipur, India</span><span>GSTIN · ${c.gst}</span></div>
</footer>`;
}

const organisationSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: c.name,
  email: c.email,
  telephone: c.phone,
  taxID: c.gst,
  address: { '@type': 'PostalAddress', ...c.postalAddress }
});

/** A complete HTML document. Links are still site-root (/x); build.mjs makes them relative. */
export function documentHtml({ page, title, description, body, showFooterCta = true }) {
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Varsha Impex, Jaipur</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#402631">
<link rel="icon" href="${favicon}">
<link rel="stylesheet" href="/site.css">
<script defer src="/site.js"></script>
<script type="application/ld+json">${organisationSchema}</script>
</head>
<body>
${header(page)}
<main id="main">
${body}
</main>
${footer({ showCta: showFooterCta })}
</body>
</html>
`;
}
