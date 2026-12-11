// Sections used on more than one page.
import { contact as c, images, enquiryTypes, legalNav } from './content.mjs';
import { esc, list, icon, photo } from './html.mjs';
import { emailLink, phoneLink, whatsappLink } from './layout.mjs';

/** The banner at the top of every inner page: heading on the left, photo on the right. */
export function subHero({ label = '', title, italic, copy, image }) {
  return `<section class="subhero">
  <div class="wrap subgrid">
    <div>
      ${label ? `<div class="eyebrow">${esc(label)}</div>` : ''}
      <h1>${esc(title)} <em>${esc(italic)}</em></h1>
      <p>${esc(copy)}</p>
    </div>
    <figure>${photo(images[image], { eager: true })}</figure>
  </div>
</section>`;
}

/**
 * The enquiry form. It sends nothing itself: site.js opens a prefilled draft in the
 * visitor's email app or WhatsApp, using the addresses in the data attributes.
 */
export function enquiry({ headingLevel = 2 } = {}) {
  const h = 'h' + headingLevel;
  const field = (label, input, wide = false) => `<label${wide ? ' class="wide"' : ''}>${label}${input}</label>`;
  return `<section class="inquiry" id="enquiry">
  <div class="wrap inquiry-grid">
    <div>
      <${h}>Tell us what<br>you’re <em>sourcing.</em></${h}>
      <p>Share your brief for a catalogue, sample or quotation.</p>
      <div class="contact-list">${emailLink}${phoneLink}${whatsappLink('Chat on WhatsApp')}</div>
      <address>${esc(c.address)}</address>
      <small>GSTIN · ${c.gst}</small>
    </div>
    <form id="trade-form" data-email="${c.email}" data-whatsapp="${c.whatsappNumber}">
      <div class="fields">
        ${field('Your name', '<input name="name" autocomplete="name" required>')}
        ${field('Company or brand', '<input name="company" autocomplete="organization" required>')}
        ${field('Email', '<input type="email" name="email" autocomplete="email" required>')}
        ${field('Phone / WhatsApp', '<input type="tel" name="phone" autocomplete="tel">')}
        ${field('City &amp; country', '<input name="location" placeholder="e.g. Jaipur, India">')}
        ${field('Enquiry type', `<select name="type">${list(enquiryTypes, type => `<option>${esc(type)}</option>`)}</select>`)}
        ${field('Estimated quantity', '<input name="volume" placeholder="e.g. 50 pieces per design">', true)}
        ${field('Your brief', '<textarea name="brief" rows="3" placeholder="Product, stone, size, finish or target date"></textarea>', true)}
      </div>
      <p class="form-note">Open a draft, review the details and send it from your chosen app.</p>
      <div class="actions">
        <button class="button" type="submit" value="email">Draft email ${icon('arrow_forward')}</button>
        <button class="text-link" type="submit" value="whatsapp">Use WhatsApp ${icon('arrow_outward')}</button>
      </div>
      <p role="status" id="draft-status"></p>
    </form>
  </div>
</section>`;
}

/** Sidebar on the legal pages: links to every policy plus the compliance desk's details. */
export function legalSidebar(currentSlug) {
  const links = list(legalNav, ([label, slug]) =>
    `<a href="/${slug}"${slug === currentSlug ? ' aria-current="page"' : ''}><span>${esc(label)}</span>${icon('arrow_outward')}</a>`);
  return `<aside class="policy-aside" aria-label="Legal and compliance pages">
    <div><div class="eyebrow">Legal &amp; Governance</div><nav class="policy-nav">${links}</nav></div>
    <div class="policy-contact-box">
      <small>Compliance &amp; Grievance Desk</small><strong>Varsha Impex, Jaipur</strong>
      <span>GSTIN · ${c.gst}</span>${emailLink}${phoneLink}<address>${esc(c.address)}</address>
    </div>
  </aside>`;
}
