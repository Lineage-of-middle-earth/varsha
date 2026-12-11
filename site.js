// Interactions for every page. Each feature checks for its own markup, so one script serves all pages.
// The single-file edition calls initSite() again on every page change and passes a signal
// that removes the previous page's listeners and timers.

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function initSite({ search = location.search, signal } = {}) {
  const on = (target, type, handler, options = {}) => target.addEventListener(type, handler, { ...options, signal });
  const onAbort = cleanup => signal?.addEventListener('abort', cleanup, { once: true });

  fixLinksOnDisk();
  initMenu();
  initHeroCarousel();
  initHeaderShadow();
  initReveal();
  initCapabilityScroller();
  initEnquiryForm();
  initConnectForm();

  // Opened straight from disk, a folder link would show a file listing, so point it at its index.html.
  function fixLinksOnDisk() {
    if (location.protocol !== 'file:') return;
    document.querySelectorAll('a[href^="./"], a[href^="../"]').forEach(a => {
      a.setAttribute('href', a.getAttribute('href').replace(/^([^?#]*\/)/, '$1index.html'));
    });
  }

  // Mobile menu: toggles the nav, closes on Escape and when the screen widens.
  function initMenu() {
    const button = document.querySelector('.menu');
    const nav = document.getElementById('main-nav');
    if (!button || !nav) return;
    const setOpen = open => {
      nav.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    };
    on(button, 'click', () => setOpen(!nav.classList.contains('open')));
    on(document, 'keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        button.focus();
      }
    });
    on(matchMedia('(min-width: 781px)'), 'change', event => { if (event.matches) setOpen(false); });
  }

  // Home hero: previous/next buttons, and auto-advance unless hovered, focused or reduced motion.
  function initHeroCarousel() {
    const slides = [...document.querySelectorAll('.hero-slide')];
    if (slides.length < 2) return;
    const carousel = document.querySelector('.hero-carousel');
    const counter = carousel.querySelector('.pager output');
    let current = 0;
    let paused = false;
    const show = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);
    };
    carousel.querySelectorAll('[data-step]').forEach(button =>
      on(button, 'click', () => show(current + Number(button.dataset.step))));
    if (reducedMotion()) return;
    on(carousel, 'mouseenter', () => { paused = true; });
    on(carousel, 'mouseleave', () => { paused = false; });
    on(carousel, 'focusin', () => { paused = true; });
    on(carousel, 'focusout', () => { paused = false; });
    const timer = setInterval(() => { if (!paused) show(current + 1); }, 6500);
    onAbort(() => clearInterval(timer));
  }

  // Shadow under the sticky header once the page scrolls.
  function initHeaderShadow() {
    const header = document.querySelector('header');
    if (!header) return;
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    on(window, 'scroll', update, { passive: true });
    update();
  }

  // Fade sections in as they scroll into view.
  function initReveal() {
    const targets = document.querySelectorAll('.material-strip, .section-head, .cap-heading, .cap-track, .inquiry-grid > div, #trade-form, .product-grid article, .two-cols article, .process-intro, .process details, .finish-card, .guide, .policy-aside, .policy-hub-card, .cert-card, .policy-block, .foot-cta');
    if (!targets.length || reducedMotion() || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('has-motion');
    targets.forEach((el, i) => {
      el.setAttribute('data-reveal', '');
      if (el.matches('.product-grid article, .finish-card, .policy-hub-card, .cert-card')) {
        el.style.setProperty('--reveal-delay', (i % 4) * 70 + 'ms');
      }
    });
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    targets.forEach(el => observer.observe(el));
    onAbort(() => observer.disconnect());
  }

  // "Crafted your way": arrow buttons step card by card through the horizontal list.
  function initCapabilityScroller() {
    const track = document.getElementById('cap-track');
    if (!track) return;
    const controls = document.querySelector('.cap-controls');
    const [previous, next] = controls.querySelectorAll('button');
    const cards = [...track.children];
    const updateButtons = () => {
      previous.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    const step = forward => {
      const stops = cards.map(card => card.offsetLeft - cards[0].offsetLeft);
      const target = forward
        ? stops.find(x => x > track.scrollLeft + 2)
        : stops.reverse().find(x => x < track.scrollLeft - 2);
      track.scrollTo({
        left: target ?? (forward ? track.scrollWidth : 0),
        behavior: reducedMotion() ? 'instant' : 'smooth'
      });
    };
    controls.hidden = false;
    on(previous, 'click', () => step(false));
    on(next, 'click', () => step(true));
    on(track, 'scroll', updateButtons, { passive: true });
    const resize = new ResizeObserver(updateButtons);
    resize.observe(track);
    onAbort(() => resize.disconnect());
    updateButtons();
  }

  // Enquiry form: prefilled from ?type= and ?item=, opens an email or WhatsApp draft on submit.
  function initEnquiryForm() {
    const form = document.getElementById('trade-form');
    if (!form) return;
    const query = new URLSearchParams(search);
    const type = query.get('type');
    const item = query.get('item');
    if ([...form.elements.type.options].some(option => option.value === type)) form.elements.type.value = type;
    if (item) form.elements.brief.value = 'I’m interested in ' + item + '.';

    const labels = {
      name: 'Buyer', company: 'Company', email: 'Email', phone: 'Phone / WhatsApp',
      location: 'Location', type: 'Enquiry', volume: 'Estimated quantity', brief: 'Brief'
    };
    on(form, 'submit', event => {
      event.preventDefault();
      const fields = new FormData(form);
      const body = [...fields]
        .filter(([, value]) => value.trim())
        .map(([key, value]) => labels[key] + ': ' + value.trim())
        .join('\n');
      const subject = fields.get('type') + ' — ' + fields.get('company');
      const viaWhatsApp = event.submitter?.value === 'whatsapp';
      const url = viaWhatsApp
        ? whatsappUrl(form.dataset.whatsapp, body)
        : mailtoUrl(form.dataset.email, subject, body);
      openDraft(url, document.getElementById('draft-status'), viaWhatsApp);
    });
  }

  // "Let's connect": a one-field catalogue request by email.
  function initConnectForm() {
    const form = document.getElementById('connect-form');
    if (!form) return;
    on(form, 'submit', event => {
      event.preventDefault();
      const email = new FormData(form).get('email').trim();
      const url = mailtoUrl(form.dataset.email, 'Catalogue request', 'Please send me your catalogue.\nMy email: ' + email);
      openDraft(url, document.getElementById('connect-status'), false);
    });
  }
}

function pad(number) {
  return String(number).padStart(2, '0');
}

function mailtoUrl(to, subject, body) {
  return 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

function whatsappUrl(number, text) {
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);
}

// Opens the draft, and leaves a link in the status line in case the browser blocked it.
function openDraft(url, status, newTab) {
  const retry = document.createElement('a');
  retry.textContent = newTab ? 'Open WhatsApp draft' : 'Open email draft';
  retry.href = url;
  if (newTab) {
    retry.target = '_blank';
    retry.rel = 'noopener noreferrer';
  }
  status.replaceChildren('Your draft is ready. ', retry);
  retry.click();
}

// The single-file edition sets data-portable and runs initSite() itself for each page.
if (!document.documentElement.hasAttribute('data-portable')) initSite();
