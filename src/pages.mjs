// One render function per page. build.mjs writes each to <slug>/index.html.
import {
  contact as c, images, slides, materials, capabilities, collections,
  steps, finishes, services, story, visit, descriptions, mainNav, legalNav, legalPolicies
} from './content.mjs';
import { esc, list, pad, icon, link, enquiryLink, photo } from './html.mjs';
import { subHero, enquiry, legalSidebar } from './sections.mjs';
import { worldMap } from './worldmap.mjs';

const arrow = icon('arrow_outward');

/* ---------- Home ---------- */

function hero() {
  const lead = slides[0];
  const figures = list(slides, (slide, i) => `<figure class="hero-image hero-slide"${i ? ' hidden' : ''}>
        ${photo(images[slide.image], { eager: i === 0 })}
        <figcaption><span>${esc(slide.caption)}</span><small>${esc(slide.detail)}</small></figcaption>
      </figure>`);
  return `<section class="hero" aria-label="Featured sourcing options">
  <div class="wrap hero-frame hero-grid">
    <div class="hero-copy">
      <div class="eyebrow">${esc(lead.label)}</div>
      <h1>${esc(lead.title)}<br><em>${esc(lead.italic)}</em></h1>
      <p>${esc(lead.copy)}</p>
      <div class="actions">${link(...lead.primary, 'button')}${link(...lead.secondary)}</div>
    </div>
    <div class="hero-carousel" aria-label="Showcased products">
      ${figures}
      <div class="pager" aria-label="Featured slides">
        <button data-step="-1" aria-label="Previous feature">${icon('chevron_left')}</button>
        <output aria-live="polite">01 / ${pad(slides.length)}</output>
        <button data-step="1" aria-label="Next feature">${icon('chevron_right')}</button>
      </div>
    </div>
  </div>
</section>`;
}

function materialStrip() {
  return `<div class="material-strip"><div class="wrap">${list(materials, ([name, text]) => `<span>${icon(name)}${esc(text)}</span>`)}</div></div>`;
}

function capabilityCarousel() {
  const cards = list(capabilities, ([slug, title, alt, copy], i) => `
        <li><img src="/assets/cap-${slug}.webp" alt="${esc(alt)}" loading="lazy" width="440" height="440"><div class="cap-caption"><small>${pad(i + 1)}</small><h3>${esc(title)}</h3><p>${esc(copy)}</p></div></li>`);
  return `<section class="capabilities" id="capabilities" aria-labelledby="cap-title">
  <div class="wrap section">
    <div class="cap-heading"><h2 id="cap-title">Crafted your way</h2><p>Explore seven ways to shape and finish a piece. Use these examples to brief us on your next collection.</p></div>
    <ol class="cap-track" id="cap-track" tabindex="0" aria-label="Jewellery capabilities">${cards}
    </ol>
    <div class="cap-controls" hidden>
      <button type="button" data-shift="-1" aria-label="Previous capabilities" aria-controls="cap-track">${icon('chevron_left')}</button>
      <button type="button" data-shift="1" aria-label="Next capabilities" aria-controls="cap-track">${icon('chevron_right')}</button>
    </div>
  </div>
</section>`;
}

function collectionPreview() {
  const cards = list(collections, item => `
    <a class="coll-card" href="/collections"><div class="coll-img">${photo(item.home)}</div><div class="coll-info"><div><h3>${esc(item.name)}</h3><p>${esc(item.sub)}</p></div><span class="feature-arrow" aria-hidden="true">${arrow}</span></div></a>`);
  return `<section class="wrap section" id="collections-preview">
  <div class="section-head">
    <div><h2>Our <em>collections.</em></h2><p class="section-sub">Six 925 sterling silver categories to build your next line from.</p></div>
    ${link('View all collections', '/collections', 'button')}
  </div>
  <div class="coll-grid">${cards}
  </div>
</section>`;
}

/** Dotted world map with curved routes from Jaipur to the export markets. */
function supplyNetwork() {
  const m = worldMap;
  const [ix, iy] = m.india;
  const route = ([x, y]) => {
    const cx = ((ix + x) / 2).toFixed(1);
    const cy = (Math.min(iy, y) - Math.abs(ix - x) * 0.22).toFixed(1);
    return `<path class="net-route" d="M${ix} ${iy} Q${cx} ${cy} ${x} ${y}"/>`;
  };
  const position = ([x, y]) => `left:${(x / m.W * 100).toFixed(2)}%;top:${(y / m.H * 100).toFixed(2)}%`;
  const pins = [['us', 'USA', m.us], ['uk', 'United Kingdom', m.uk], ['eu', 'Europe', m.europe], ['in', 'Jaipur, India', m.india]];
  const svg = `<svg class="net-map" viewBox="0 0 ${m.W} ${m.H}" role="img" aria-label="Dotted world map showing supply routes from Jaipur, India to the USA, the United Kingdom and Europe">`
    + `<path d="${m.base}" stroke="#fff" stroke-opacity=".26" stroke-width="5" stroke-linecap="round" fill="none"/>`
    + `<path d="${m.high}" stroke="#e9c9a1" stroke-width="5.4" stroke-linecap="round" fill="none"/>`
    + [m.us, m.uk, m.europe].map(route).join('') + '</svg>';
  return `<section class="wrap section" id="connect">
  <div class="connect-grid">
    <figure class="net-card">
      <figcaption class="net-title">Our <em>global</em> supply network</figcaption>
      <div class="net-stage">${svg}${list(pins, ([key, label, point]) => `<span class="net-pin pin-${key}" style="${position(point)}"><i></i><b>${label}</b></span>`)}</div>
      <div class="net-legend"><span><i class="lg-hub"></i>Supply hub · Jaipur, India</span><span><i class="lg-cl"></i>Clients · USA, UK, Europe</span></div>
    </figure>
    <div class="connect-copy">
      <h2>Let’s <em>connect.</em></h2>
      <p>We supply wholesale buyers and brands in the USA, UK and Europe from our Jaipur workshop. Leave your email and we will send our catalogue and get in touch.</p>
      <form class="connect-form" id="connect-form" data-email="${c.email}">
        <label for="connect-email">Enter email address</label>
        <div class="connect-row"><input id="connect-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><button class="button" type="submit">Submit ${arrow}</button></div>
        <p class="connect-status" id="connect-status" role="status"></p>
      </form>
    </div>
  </div>
</section>`;
}

function home() {
  return [hero(), materialStrip(), capabilityCarousel(), collectionPreview(), supplyNetwork(), enquiry()].join('\n');
}

/* ---------- Collections ---------- */

function collectionsPage() {
  const cards = list(collections, item => `
    <article data-category="${esc(item.name)}">
      <div class="cat-head"><div class="product-photo">${photo(item.page)}</div><div><small>925 sterling silver</small><h3>${esc(item.name)}</h3></div></div>
      <strong>${esc(item.sub)}</strong>
      <p>${esc(item.copy)}</p>
      ${link('Enquire about ' + item.name.toLowerCase(), enquiryLink('925 silver jewellery', item.name))}
    </article>`);
  return subHero({ title: 'The silver', italic: 'collections.', copy: 'Explore 925 sterling silver categories. Choose a line to discuss stones, settings, finishes and sampling.', image: 'silver' })
    + `
<section class="wrap section">
  <h2>Browse by <em>category.</em></h2>
  <div class="product-grid">${cards}
  </div>
</section>`;
}

/* ---------- Manufacturing ---------- */

function manufacturingPage() {
  const serviceCards = list(services, s => `
    <article>
      <small>${esc(s.tag)}</small>
      <h2>${esc(s.title)} <em>${esc(s.italic)}</em></h2>
      <p>${esc(s.copy)}</p>
      <dl class="mfg-specs">${list(s.specs, ([term, detail]) => `<div><dt>${esc(term)}</dt><dd>${esc(detail)}</dd></div>`)}</dl>
      ${link(s.cta[0], enquiryLink(s.cta[1]))}
    </article>`);
  const stages = list(steps, ([title, copy], i) =>
    `<details${i === 0 ? ' open' : ''}><summary><span>${pad(i + 1)}</span>${esc(title)}</summary><p>${esc(copy)}</p></details>`);
  const finishCards = list(finishes, ([tag, title, copy]) =>
    `<article class="finish-card"><small>${esc(tag)}</small><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`);

  return subHero({ label: 'OEM & ODM', title: 'Made for', italic: 'your label.', copy: 'Develop a design from your own brief or personalise a piece from the wholesale catalogue.', image: 'craft' })
    + `
<section class="wrap section">
  <div class="two-cols mfg-cards">${serviceCards}
  </div>
  <div class="process-layout">
    <div class="process-intro">
      <div class="eyebrow">Production workflow</div>
      <h2>The making <em>process.</em></h2>
      <p>Every order moves through five controlled stages in Jaipur, from CAD dimensions and wax prototyping to stone calibration, plating, and final dispatch inspection.</p>
      <div class="guide">
        <h3>Sampling &amp; production terms</h3>
        <p>Ask for the minimum order per design, sample cost and production lead time with your brief. The team can quote against your quantity, design and finish.</p>
        ${link('Request a sample', enquiryLink('Sample request'))}
      </div>
    </div>
    <div class="process">${stages}</div>
  </div>
  <div class="finish-grid">${finishCards}</div>
</section>`;
}

/* ---------- About ---------- */

function aboutPage() {
  return subHero({ label: 'About Varsha Impex', title: 'Rooted in', italic: 'Jaipur.', copy: 'A B2B manufacturer, wholesaler and export supplier working with 925 sterling silver and coloured gemstones.', image: 'craft' })
    + `
<section class="wrap section story">
  <div class="story-copy">
    <div class="eyebrow eyebrow-rule">Our story</div>
    <h2>A family trade, <em>since 1998.</em></h2>
    ${list(story.paragraphs, text => `<p>${esc(text)}</p>`)}
    <ul class="story-facts">${list(story.facts, ([title, caption]) => `<li><strong>${esc(title)}</strong><span>${esc(caption)}</span></li>`)}</ul>
  </div>
  <figure class="story-photo">${photo(images.founder)}</figure>
</section>
<section class="visit">
  <div class="wrap visit-grid">
    <div>
      <div class="eyebrow eyebrow-rule">Meet us in person</div>
      <h2>Visit our Jaipur office <em>by appointment.</em></h2>
      <p>${esc(visit.copy)}</p>
    </div>
    <div class="actions">${link('Book a visit', '/contact', 'button')}<a class="text-link" href="${c.whatsapp}">WhatsApp ${arrow}</a></div>
  </div>
</section>`;
}

/* ---------- Legal ---------- */

function policiesPage() {
  const cards = list(legalNav.filter(([, slug]) => slug !== 'policies'), ([label, slug]) => {
    const p = legalPolicies[slug];
    return `
      <article class="policy-hub-card"><small>${esc(p.eyebrow)}</small><h2>${esc(label)}</h2><p>${esc(p.lead)}</p>${link('Read policy', '/' + slug)}</article>`;
  });
  return subHero({ label: 'Legal & Governance', title: 'Policies &', italic: 'Compliance.', copy: 'Ethical manufacturing, supply chain due diligence, human rights, AML/CFT controls, and statutory registrations for Varsha Impex.', image: 'craft' })
    + `
<section class="wrap section policy-layout">
  ${legalSidebar('policies')}
  <div>
    <div class="policy-meta">Entity: Varsha Impex · GSTIN: ${c.gst} · Jaipur, Rajasthan, India</div>
    <div class="policy-hub-grid">${cards}
    </div>
  </div>
</section>`;
}

function policyPage(slug) {
  const p = legalPolicies[slug];
  const cards = p.cards
    ? `<div class="cert-grid">${list(p.cards, ([tag, title, copy]) => `<article class="cert-card"><small>${esc(tag)}</small><h2>${esc(title)}</h2><p>${esc(copy)}</p></article>`)}</div>`
    : '';
  const sections = list(p.sections, ([heading, paragraphs]) => `
    <section class="policy-block"><h2>${esc(heading)}</h2>${list(paragraphs, text => `<p>${esc(text)}</p>`)}</section>`);
  return subHero({ label: p.eyebrow, title: p.title, italic: p.italic, copy: p.lead, image: 'craft' })
    + `
<section class="wrap section policy-layout">
  ${legalSidebar(slug)}
  <div class="policy-doc">
    <div class="policy-meta">${esc(p.meta)} · GSTIN: ${c.gst}</div>
    ${cards}${sections}
  </div>
</section>`;
}

/* ---------- Page list ---------- */

const navLabels = Object.fromEntries([...mainNav, ...legalNav].map(([label, slug]) => [slug, label]));

const page = (slug, render, extra = {}) => ({
  slug,
  title: navLabels[slug] ?? 'Silver Jewellery & Gemstones',
  description: descriptions[slug] ?? legalPolicies[slug].lead,
  render,
  ...extra
});

/** Every page on the site, in build order. */
export const pages = [
  page('home', home),
  page('collections', collectionsPage),
  page('manufacturing', manufacturingPage),
  page('about', aboutPage),
  page('contact', () => enquiry({ headingLevel: 1 }), { showFooterCta: false }),
  page('policies', policiesPage),
  ...Object.keys(legalPolicies).map(slug => page(slug, () => policyPage(slug)))
];
