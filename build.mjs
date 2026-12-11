import { mkdir, writeFile } from 'node:fs/promises';
import { worldMap } from './worldmap.mjs';
import { contact as c, images, slides, collections, gemstones, steps, legalNav, legalPolicies } from './catalogue.mjs';

const nav = [['Collections', 'collections'], ['Manufacturing', 'manufacturing'], ['About', 'about'], ['Contact', 'contact']];
const routes = Object.fromEntries([...nav, ...legalNav].map(([label, key]) => [key, label]));
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
// Google Material Icons, Apache 2.0: https://github.com/google/material-design-icons
const materialPaths = {
  arrow_outward: 'M6 18 18 6M8 6h10v10',
  arrow_forward: 'M4 12h15m-7-7 7 7-7 7',
  chevron_left: 'm15 6-6 6 6 6',
  chevron_right: 'm9 6 6 6-6 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  place: 'M12 21s-6-5-6-11a6 6 0 1 1 12 0c0 6-6 11-6 11Z M14 10a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z',
  diamond: 'M6 5h12l4 5-10 10L2 10Z M2 10h20M9 5l-2 5 5 10 5-10-2-5',
  build: 'M22 19.6l-9.1-9.1c.9-2.3.4-5-1.5-6.9C9.5 1.7 6.7 1.3 4.4 2.2l4.2 4.2-2.2 2.2-4.2-4.2c-.9 2.3-.5 5.1 1.4 7 1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1Z',
  language: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a17 17 0 0 1 0 20 17 17 0 0 1 0-20Z'
};
const icon = name => `<svg class="material-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${materialPaths[name]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrow = icon('arrow_outward');
const right = icon('arrow_forward');
const link = (label, href, kind = 'text-link') => `<a class="${kind}" href="${esc(href)}">${label} ${kind === 'button' ? right : arrow}</a>`;
const photo = (key, high = false) => `<img src="/assets/${images[key][0]}" alt="${images[key][1]}" ${high ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const request = (type, item = '') => '/contact?' + new URLSearchParams({ type, ...(item ? { item } : {}) });
// The broad left facet and fine right edge form a V within a step-cut stone.
const hallmark = `<path d="M13 5h22l9 10v8L24 45 4 23v-8Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M9 16h13v1.6h-3.4l6.7 13.9 6.9-13.9h-3.7V16H39v1.6h-3.4L24.5 39 13.2 17.6H9Z" fill="currentColor"/>
  <path d="m24 8 3 3.5-3 3.5-3-3.5Z" fill="currentColor"/>`;
const mark = `<svg class="mark" viewBox="0 0 48 50" aria-hidden="true" focusable="false">${hallmark}</svg>`;
const favicon = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 50" color="#522c3f"><rect width="48" height="50" rx="6" fill="#faf8f2"/>${hallmark}</svg>`);
const brand = `<a class="wordmark" href="/" aria-label="Varsha Impex home">${mark}<span class="brand-type"><span class="brand-name">Varsha</span><span class="brand-impex">Impex</span></span></a>`;
const email = `<a href="mailto:${c.email}">${c.email}</a>`;
const phone = `<a href="tel:+919828013230">${c.phone}</a>`;

function header(page) {
  return `<a class="skip" href="#main">Skip to content</a>
  <header><div class="wrap head">${brand}<nav id="main-nav" aria-label="Main navigation">${nav.map(([label, key]) => `<a href="/${key}" ${key === page ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  ${link('Request catalogue', request('Catalogue request'), 'header-cta')}<button class="menu" aria-controls="main-nav" aria-expanded="false">Menu ${icon('menu')}</button></div></header>`;
}
function footer(showCta = true) {
  const cta = showCta ? `<div class="wrap foot-cta"><div><small>Contact us</small><strong>Planning a wholesale order or custom 925 silver line?</strong></div><div class="actions">${link('Contact us', '/contact', 'button')}<a class="text-link" href="${c.whatsapp}">WhatsApp ${arrow}</a></div></div>` : '';
  return `<footer>${cta}<div class="wrap footgrid"><div class="foot-brand">${brand}<p>Manufacturer &amp; wholesale supplier of 925 sterling silver jewellery and calibrated gemstones in Jaipur.</p><small class="foot-gst">GSTIN · ${c.gst}</small></div><div><b>Explore</b>${nav.map(([a, b]) => `<a href="/${b}">${a}</a>`).join('')}<a href="/contact?type=Catalogue+request">Request catalogue ${arrow}</a></div><div class="foot-legal"><b>Legal</b><div class="foot-legal-links">${legalNav.map(([a, b]) => `<a href="/${b}">${a}</a>`).join('')}</div></div><div><b>Contact us</b><address>${c.address}</address>${phone}${email}<a href="${c.whatsapp}">WhatsApp ${arrow}</a><span>Mon – Sat · 10:00 AM – 7:00 PM IST</span></div></div><div class="wrap footline"><span>Varsha Impex · Jaipur, India</span><span>GSTIN · ${c.gst}</span></div></footer>`;
}
function hero() {
  const lead = slides[0];
  return `<section class="hero" aria-label="Featured sourcing options"><div class="wrap hero-frame hero-grid"><div class="hero-copy"><div class="eyebrow">${lead.label}</div><h1>${lead.title}<br><em>${lead.italic}</em></h1><p>${lead.copy}</p><div class="actions">${link(...lead.primary, 'button')}${link(...lead.secondary)}</div></div><div class="hero-carousel" aria-label="Showcased products">${slides.map((s, i) => `<figure class="hero-image hero-slide" ${i ? 'hidden' : ''}>${photo(s.image, i === 0)}<figcaption><span>${s.caption}</span><small>${s.detail}</small></figcaption></figure>`).join('')}<div class="pager" aria-label="Featured slides"><button data-step="-1" aria-label="Previous feature">${icon('chevron_left')}</button><output aria-live="polite">01 / ${String(slides.length).padStart(2, '0')}</output><button data-step="1" aria-label="Next feature">${icon('chevron_right')}</button></div></div></div></section>`;
}
const features = [
  ['silver', 'Silver jewellery', 'Rings, earrings, pendants, cuffs and sets in 925 sterling silver.', 'View collections', '/collections'],
  ['craft', 'Made for your brand', 'Bring a sketch or pick a design. We make it in our workshop.', 'Start a brief', '/manufacturing']
];
function sourcing() {
  return `<section class="wrap section"><div class="section-head"><div><h2>Silver, stone <em>&amp; made to order.</em></h2><p class="section-sub">Two ways to source from our Jaipur workshop: ready collections, or a line made for your brand.</p></div>${link('Request a catalogue', request('Catalogue request'), 'button')}</div><div class="feature-grid">${features.map(([key, title, desc, cta, url]) => `<a class="feature" href="${url}"><div class="feature-img">${photo(key, true)}</div><div class="feature-label"><div><h3>${title}</h3><p>${desc}</p><span class="feature-cta">${cta}</span></div><span class="feature-arrow" aria-hidden="true">${arrow}</span></div></a>`).join('')}</div></section>`;
}
function materials() {
  return `<div class="material-strip"><div class="wrap">${['925 sterling silver', 'Calibrated gemstones', 'Domestic & export supply'].map((t, i) => `<span>${icon(['diamond', 'diamond', 'language'][i])}${t}</span>`).join('')}</div></div>`;
}
function subHero(label, title, italic, copy, img) {
  return `<section class="subhero"><div class="wrap subgrid"><div>${label ? `<div class="eyebrow">${label}</div>` : ''}<h1>${title} <em>${italic}</em></h1><p>${copy}</p></div><figure>${photo(img, true)}</figure></div></section>`;
}
const types = ['Catalogue request', '925 silver jewellery', 'Custom manufacturing', 'Sample request'];
function enquiry(accent = false) {
  return `<section class="inquiry" id="enquiry"><div class="wrap inquiry-grid"><div><h2>Tell us what<br>you’re <em>sourcing.</em></h2><p>Share your brief for a catalogue, sample or quotation.</p><div class="contact-list">${email}${phone}<a href="${c.whatsapp}">Chat on WhatsApp ${arrow}</a></div><address>${c.address}</address><small>GSTIN · ${c.gst}</small></div>
  <form id="trade-form"><div class="fields"><label>Your name<input name="name" autocomplete="name" required></label><label>Company or brand<input name="company" autocomplete="organization" required></label><label>Email<input type="email" name="email" autocomplete="email" required></label><label>Phone / WhatsApp<input type="tel" name="phone" autocomplete="tel"></label><label>City & country<input name="location" placeholder="e.g. Jaipur, India"></label><label>Enquiry type<select name="type">${types.map(t => `<option>${t}</option>`).join('')}</select></label><label class="wide">Estimated quantity<input name="volume" placeholder="e.g. 50 pieces per design"></label><label class="wide">Your brief<textarea name="brief" rows="3" placeholder="Product, stone, size, finish or target date"></textarea></label></div><p class="form-note">Open a draft, review the details and send it from your chosen app.</p><div class="actions"><button class="button" type="submit" value="email">Draft email ${right}</button><button class="text-link" type="submit" value="whatsapp">Use WhatsApp ${arrow}</button></div><p role="status" id="draft-status"></p></form></div></section>`;
}
function capabilities() {
  const cards = [
    ['cast', 'Cast jewellery', 'A sculptural silver signet ring', 'A single cast form gives a signet its broad face and rounded shoulders.'],
    ['handmade', 'Handmade', 'Hand-formed silver wire drops', 'Bent wire creates open shapes with subtle differences between pieces.'],
    ['beaded', 'Beaded', 'A strand of green and pink gemstone beads', 'Bead size, colour and spacing set the rhythm of a strand.'],
    ['texture', 'Texture', 'Hammered silver disc earrings', 'Hammer marks break up reflections across a silver surface.'],
    ['tube', 'Tube', 'A pair of rounded tubular hoops', 'Hollow tubing gives a hoop a bold profile with less weight.'],
    ['vermeil', 'Vermeil jewellery', 'A gold-coloured pendant on a fine chain', 'Gold over sterling silver brings warmth to a pendant or chain.'],
    ['gold-silver', 'Gold & silver', 'Interlocking gold- and silver-coloured bands', 'Contrasting metals define the two bands of a mixed-metal design.']
  ];
  return `<section class="capabilities" id="capabilities" aria-labelledby="cap-title">
    <div class="wrap section">
      <div class="cap-heading"><h2 id="cap-title">Crafted your way</h2><p>Explore seven ways to shape and finish a piece. Use these examples to brief us on your next collection.</p></div>
      <ol class="cap-track" id="cap-track" tabindex="0" aria-label="Jewellery capabilities">
        ${cards.map(([slug, title, alt, copy], index) => `<li><img src="/assets/cap-${slug}.webp" alt="${esc(alt)}" loading="lazy" width="440" height="440"><div class="cap-caption"><small>${String(index + 1).padStart(2, '0')}</small><h3>${esc(title)}</h3><p>${esc(copy)}</p></div></li>`).join('')}
      </ol>
      <div class="cap-controls" hidden><button type="button" data-shift="-1" aria-label="Previous capabilities" aria-controls="cap-track">${icon('chevron_left')}</button><button type="button" data-shift="1" aria-label="Next capabilities" aria-controls="cap-track">${icon('chevron_right')}</button></div>
    </div></section>`;
}
const homeCollectionPhotos = {
  Rings: ['cap-cast.webp', 'A sculptural silver signet ring'],
  Earrings: ['cap-handmade.webp', 'Hand-formed silver wire drops'],
  Necklaces: ['cap-beaded.webp', 'A strand of green and pink gemstone beads'],
  Bracelets: ['silver-collection.jpg', 'A broad sterling silver cuff', 'zoom-cuff'],
  Vermeil: ['cap-vermeil.webp', 'A gold-coloured pendant on a fine chain'],
  Sets: ['silver-collection.jpg', 'Ring, earrings, pendant and cuff arranged together']
};
function homeCollections() {
  return `<section class="wrap section" id="collections-preview"><div class="section-head"><div><h2>Our <em>collections.</em></h2><p class="section-sub">Six 925 sterling silver categories to build your next line from.</p></div>${link('View all collections', '/collections', 'button')}</div><div class="coll-grid">${collections.map(([key, sub]) => {
    const [filename, alt, cls = ''] = homeCollectionPhotos[key];
    return `<a class="coll-card" href="/collections"><div class="coll-img"><img class="${cls}" src="/assets/${filename}" alt="${alt}" loading="lazy" decoding="async"></div><div class="coll-info"><div><h3>${key}</h3><p>${sub}</p></div><span class="feature-arrow" aria-hidden="true">${arrow}</span></div></a>`;
  }).join('')}</div></section>`;
}
function connect() {
  const m = worldMap;
  const curve = ([x, y]) => `M${m.india[0]} ${m.india[1]} Q${((m.india[0] + x) / 2).toFixed(1)} ${(Math.min(m.india[1], y) - Math.abs(m.india[0] - x) * 0.22).toFixed(1)} ${x} ${y}`;
  const pts = [
    ['USA', m.us, 'middle', 0, 34],
    ['United Kingdom', m.uk, 'end', -6, -22],
    ['Europe', m.europe, 'middle', 2, 38]
  ];
  const svg = `<svg class="net-map" viewBox="0 0 ${m.W} ${m.H}" role="img" aria-label="World map showing supply routes from Jaipur, India to the USA, the United Kingdom and Europe"><path class="net-land" d="${m.land}"/>${pts.map(([, p]) => `<path class="net-route" d="${curve(p)}"/>`).join('')}${pts.map(([label, [x, y], anchor, dx, dy]) => `<circle class="net-ring" cx="${x}" cy="${y}" r="13"/><circle class="net-dot" cx="${x}" cy="${y}" r="6"/><text class="net-label" x="${x + dx}" y="${y + dy}" text-anchor="${anchor}">${label}</text>`).join('')}<circle class="net-hub-ring" cx="${m.india[0]}" cy="${m.india[1]}" r="20"/><circle class="net-hub" cx="${m.india[0]}" cy="${m.india[1]}" r="9"/><text class="net-label net-label-hub" x="${m.india[0]}" y="${m.india[1] + 38}" text-anchor="middle">Jaipur, India</text></svg>`;
  return `<section class="wrap section" id="connect"><div class="connect-grid"><figure class="net-card"><figcaption class="net-title">Our <em>global</em> supply network</figcaption>${svg}<div class="net-note"><small>Clientele</small><p>USA, UK, Europe</p></div></figure><div class="connect-copy"><h2>Let’s <em>connect.</em></h2><p>We supply wholesale buyers and brands in the USA, UK and Europe from our Jaipur workshop. Leave your email and we will send our catalogue and get in touch.</p><form class="connect-form" id="connect-form"><label for="connect-email">Enter email address</label><div class="connect-row"><input id="connect-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><button class="button" type="submit">Submit ${arrow}</button></div><p class="connect-status" id="connect-status" role="status"></p></form></div></div></section>`;
}
function home() {
  return hero() + materials() + capabilities() + homeCollections() + sourcing() + connect() + enquiry(true);
}
const collectionPhotos = {
  Rings: ['cap-cast.webp', 'Polished silver signet ring'],
  Earrings: ['cap-handmade.webp', 'Silver wire drop earrings'],
  Necklaces: ['silver-collection.jpg', 'Silver pendant and chain'],
  Bracelets: ['silver-collection.jpg', 'Broad sterling silver cuff'],
  Vermeil: ['cap-vermeil.webp', 'Gold-toned pendant on a fine chain'],
  Sets: ['silver-collection.jpg', 'Ring, earrings, pendant and cuff arranged together']
};
function collectionPage() {
  return subHero('', 'The silver', 'collections.', 'Explore 925 sterling silver categories. Choose a line to discuss stones, settings, finishes and sampling.', 'silver') + `<section class="wrap section"><h2>Browse by <em>category.</em></h2><div class="product-grid">${collections.map(([key, sub, desc]) => {
    const [filename, alt] = collectionPhotos[key];
    return `<article data-category="${key}"><div class="cat-head"><div class="product-photo"><img src="/assets/${filename}" alt="${alt}" loading="lazy" decoding="async"></div><div><small>925 sterling silver</small><h3>${key}</h3></div></div><strong>${sub}</strong><p>${desc}</p>${link('Enquire about ' + key.toLowerCase(), request('925 silver jewellery', key))}</article>`;
  }).join('')}</div></section>`;
}
function manufacturing() {
  const finishes = [
    ['01 · Mirror Polish', 'Natural 925 Silver', 'High-lustre hand-buffed sterling silver with nickel-free alloy consistency.'],
    ['02 · Protective', 'Anti-Tarnish Rhodium', 'Bright cool-white rhodium electroplating built for everyday fine retail lines.'],
    ['03 · Demi-Fine', '18K / 22K Gold Vermeil', 'Thick micron gold layer bonded over 925 sterling silver with e-coat seal.'],
    ['04 · Artisanal', 'Oxidized Heritage', 'Hand-antiqued recesses paired with brushed silver highlights for textured lines.']
  ];
  return subHero('OEM & ODM', 'Made for', 'your label.', 'Develop a design from your own brief or personalise a piece from the wholesale catalogue.', 'craft')
    + `<section class="wrap section"><div class="two-cols mfg-cards"><article><small>OEM · Custom manufacturing</small><h2>Start with <em>a sketch.</em></h2><p>Share a drawing, 3D CAD file, or reference with your intended metal, stone calibration, and finish.</p><dl class="mfg-specs"><div><dt>Input</dt><dd>Sketches, moodboards or .STL / .3DM CAD</dd></div><div><dt>Exclusivity</dt><dd>Client moulds kept confidential under NDA</dd></div><div><dt>Branding</dt><dd>925 purity mark + custom brand stamping</dd></div></dl>${link('Discuss a custom design', request('Custom manufacturing'))}</article><article><small>ODM · Wholesale collections</small><h2>Start with <em>a collection.</em></h2><p>Select an existing wholesale silhouette and tailor stone choices, micron plating, stamping, and packaging.</p><dl class="mfg-specs"><div><dt>Input</dt><dd>Ready Varsha Impex 925 line sheets</dd></div><div><dt>Turnaround</dt><dd>Faster sampling with existing silver moulds</dd></div><div><dt>Customisation</dt><dd>Stone swaps, plating tone &amp; size runs</dd></div></dl>${link('Request the catalogue', request('Catalogue request'))}</article></div><div class="process-layout"><div class="process-intro"><div class="eyebrow">Production workflow</div><h2>The making <em>process.</em></h2><p>Every order moves through five controlled stages in Jaipur, from CAD dimensions and wax prototyping to stone calibration, plating, and final dispatch inspection.</p><div class="guide"><h3>Sampling &amp; production terms</h3><p>Ask for the minimum order per design, sample cost and production lead time with your brief. The team can quote against your quantity, design and finish.</p>${link('Request a sample', request('Sample request'))}</div></div><div class="process">${steps.map(([title, copy], i) => `<details ${i === 0 ? 'open' : ''}><summary><span>0${i + 1}</span>${title}</summary><p>${copy}</p></details>`).join('')}</div></div><div class="finish-grid">${finishes.map(([tag, title, copy]) => `<article class="finish-card"><small>${tag}</small><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div></section>`;
}
function about() {
  return subHero('About Varsha Impex', 'Rooted in', 'Jaipur.', 'A B2B manufacturer, wholesaler and export supplier working with 925 sterling silver and coloured gemstones.', 'craft') + `<section class="wrap section two-cols"><article><small>Materials & making</small><h2>Silver and <em>lapidary.</em></h2><p>Jaipur’s traditions of stone cutting and silversmithing meet in stone-set jewellery. We work with jewellery brands, boutiques, wholesalers and stone dealers on collections and sourcing briefs.</p>${link('See manufacturing', '/manufacturing')}</article><article><small>Trade office</small><h2>Visit <em>Jaipur.</em></h2><address>${c.address}</address><p>GSTIN · ${c.gst}</p>${link('Contact the team', '/contact')}</article></section>`;
}
function legalSidebar(activeSlug) {
  return `<aside class="policy-aside" aria-label="Legal and compliance pages">
    <div><div class="eyebrow">Legal &amp; Governance</div><nav class="policy-nav">${legalNav.map(([label, slug]) => `<a href="/${slug}" ${slug === activeSlug ? 'aria-current="page"' : ''}><span>${label}</span>${arrow}</a>`).join('')}</nav></div>
    <div class="policy-contact-box"><small>Compliance &amp; Grievance Desk</small><strong>Varsha Impex, Jaipur</strong><span>GSTIN · ${c.gst}</span>${email}${phone}<address>${c.address}</address></div>
  </aside>`;
}
function policiesPage() {
  const cards = legalNav.slice(1).map(([label, slug]) => {
    const p = legalPolicies[slug];
    return `<article class="policy-hub-card"><small>${p.eyebrow}</small><h2>${label}</h2><p>${p.lead}</p>${link('Read policy', '/' + slug)}</article>`;
  }).join('');
  return subHero('Legal & Governance', 'Policies &', 'Compliance.', 'Ethical manufacturing, supply chain due diligence, human rights, AML/CFT controls, and statutory registrations for Varsha Impex.', 'craft')
    + `<section class="wrap section policy-layout">${legalSidebar('policies')}<div><div class="policy-meta">Entity: Varsha Impex · GSTIN: ${c.gst} · Jaipur, Rajasthan, India</div><div class="policy-hub-grid">${cards}</div></div></section>`;
}
function renderPolicyPage(slug) {
  const p = legalPolicies[slug];
  const cardsHtml = p.cards ? `<div class="cert-grid">${p.cards.map(([tag, title, copy]) => `<article class="cert-card"><small>${tag}</small><h2>${title}</h2><p>${copy}</p></article>`).join('')}</div>` : '';
  const blocksHtml = p.sections.map(([heading, paras]) => `<section class="policy-block"><h2>${heading}</h2>${paras.map(text => `<p>${text}</p>`).join('')}</section>`).join('');
  return subHero(p.eyebrow, p.title, p.italic, p.lead, 'craft')
    + `<section class="wrap section policy-layout">${legalSidebar(slug)}<div class="policy-doc"><div class="policy-meta">${p.meta} · GSTIN: ${c.gst}</div>${cardsHtml}${blocksHtml}</div></section>`;
}
const legalRenderers = Object.fromEntries(Object.keys(legalPolicies).map(slug => [slug, () => renderPolicyPage(slug)]));
const legalDescriptions = Object.fromEntries([
  ['policies', 'Corporate policies, RJC alignment, AML/CFT, Human Rights, Grievance Mechanism, Supply Chain Policy and Certifications for Varsha Impex, Jaipur.'],
  ...Object.entries(legalPolicies).map(([slug, p]) => [slug, p.lead])
]);
const pages = { home, collections: collectionPage, manufacturing, about, contact: enquiry, policies: policiesPage, ...legalRenderers };
const descriptions = { home: slides[0].copy, collections: 'Wholesale 925 silver rings, earrings, necklaces, bracelets and sets.', manufacturing: 'Custom OEM and ODM sterling silver jewellery manufacturing in Jaipur.', about: 'Meet the Jaipur wholesale jewellery and gemstone supplier.', contact: 'Request a wholesale catalogue, sample or custom manufacturing quote.', ...legalDescriptions };
const schema = { '@context': 'https://schema.org', '@type': 'Organization', name: c.name, email: c.email, telephone: c.phone, taxID: c.gst, address: { '@type': 'PostalAddress', streetAddress: '158, Vivek Vihar, Opp. Dainik Bhaskar', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', postalCode: '302015', addressCountry: 'IN' } };
for (const [page, render] of Object.entries(pages)) {
  const prefix = page === 'home' ? './' : '../';
  let body = render();
  if (page === 'contact') body = body.replace('<h2>', '<h1>').replace('</h2>', '</h1>');
  const html = `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${routes[page] ?? 'Silver Jewellery & Gemstones'} | Varsha Impex, Jaipur</title><meta name="description" content="${descriptions[page]}"><meta name="theme-color" content="#402631"><link rel="icon" href="${favicon}"><link rel="stylesheet" href="${prefix}site.css"><script defer src="${prefix}site.js"></script><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body>${header(page)}<main id="main">${body}</main>${footer(page !== 'contact')}</body></html>`
    .replaceAll('src="/assets/', 'src="' + prefix + 'assets/')
    .replace(/href="\/([\w-]*)([^"]*)"/g, (_, name, query) => 'href="' + prefix + (name ? name + '/index.html' : 'index.html') + query + '"');
  if (page !== 'home') await mkdir(page, { recursive: true });
  await writeFile(page === 'home' ? 'index.html' : page + '/index.html', html);
}
import { makePortableHomepage } from './portable.mjs';
await makePortableHomepage('.', 'Varsha-Impex-merged.html', Object.keys(pages));
