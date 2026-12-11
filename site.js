// Opened straight from disk, a folder link would show a file listing, so point it at its index.html.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href^="./"], a[href^="../"]').forEach(a => {
    a.setAttribute('href', a.getAttribute('href').replace(/^([^?#]*\/)/, '$1index.html'));
  });
}

const menu = document.querySelector('.menu');
const nav = document.getElementById('main-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 781px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

const slides = [...document.querySelectorAll('.hero-slide')];
let current = 0;
function showSlide(nextIndex) {
  current = (nextIndex + slides.length) % slides.length;
  slides.forEach((slide, index) => { slide.hidden = index !== current; });
  const output = document.querySelector('.pager output');
  if (output) output.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
}
document.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
  showSlide(current + Number(button.dataset.step));
}));
if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const heroCarousel = document.querySelector('.hero-carousel');
  let paused = false;
  if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', () => { paused = true; });
    heroCarousel.addEventListener('mouseleave', () => { paused = false; });
    heroCarousel.addEventListener('focusin', () => { paused = true; });
    heroCarousel.addEventListener('focusout', () => { paused = false; });
  }
  const timer = setInterval(() => { if (!paused) showSlide(current + 1); }, 6500);
  if (typeof signal !== 'undefined') signal.addEventListener('abort', () => clearInterval(timer), { once: true });
}

// Header scroll shadow
const headerEl = document.querySelector('header');
if (headerEl) {
  const onScroll = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (typeof signal !== 'undefined') signal.addEventListener('abort', () => window.removeEventListener('scroll', onScroll), { once: true });
}

// Scroll reveal animations
const revealTargets = document.querySelectorAll('.material-strip, .section-head, .feature, .cap-heading, .cap-track, .inquiry-grid > div, #trade-form, .product-grid article, .stone-list, .two-cols article, .process-intro, .process details, .finish-card, .guide, .policy-aside, .policy-hub-card, .cert-card, .policy-block, .foot-cta');
if (revealTargets.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-motion');
  revealTargets.forEach((el, idx) => {
    el.setAttribute('data-reveal', '');
    if (el.matches('.feature, .product-grid article, .finish-card, .policy-hub-card, .cert-card')) {
      el.style.setProperty('--reveal-delay', ((idx % 4) * 70) + 'ms');
    }
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  revealTargets.forEach((el) => revealObserver.observe(el));
  if (typeof signal !== 'undefined') signal.addEventListener('abort', () => revealObserver.disconnect(), { once: true });
}
const filters = [...document.querySelectorAll('[data-filter]')];
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-category]').forEach(item => {
    item.hidden = category !== 'All' && category !== item.dataset.category;
    if (!item.hidden) item.classList.add('is-visible');
  });
}));
const form = document.getElementById('trade-form');
if (form) {
  const query = new URLSearchParams(location.search);
  const type = query.get('type');
  const item = query.get('item');
  if ([...form.elements.type.options].some(option => option.value === type)) {
    form.elements.type.value = type;
  }
  if (item) form.elements.brief.value = 'I’m interested in ' + item + '.';
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const subject = fields.get('type') + ' — ' + fields.get('company');
    const labels = {name:'Buyer',company:'Company',email:'Email',phone:'Phone / WhatsApp',location:'Location',type:'Enquiry',volume:'Estimated quantity',brief:'Brief'};
    const body = [...fields].filter(([,value]) => value.trim()).map(([key,value]) => labels[key] + ': ' + value.trim()).join('\n');
    const whatsapp = event.submitter?.value === 'whatsapp';
    const url = whatsapp ? 'https://wa.me/919828013230?text=' + encodeURIComponent(body)
      : 'mailto:varshaimpex2@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const retry = document.createElement('a');
    retry.textContent = whatsapp ? 'Open WhatsApp draft' : 'Open email draft';
    retry.href = url;
    if (whatsapp) { retry.target = '_blank'; retry.rel = 'noopener noreferrer'; }
    document.getElementById('draft-status').replaceChildren('Your draft is ready. ', retry);
    retry.click();
  });
}

const capTrack = document.getElementById('cap-track');
if (capTrack) {
  const controls = document.querySelector('.cap-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const cards = Array.from(capTrack.children);
  const positions = () => cards.map(card => card.offsetLeft - cards[0].offsetLeft);
  function updateRange() {
    const left = capTrack.scrollLeft;
    const right = left + capTrack.clientWidth;
    previous.disabled = left <= 2;
    next.disabled = right >= capTrack.scrollWidth - 2;
  }
  controls.hidden = false;
  for (const button of [previous, next]) {
    button.addEventListener('click', () => {
      const forward = button === next;
      const stops = positions();
      const target = forward ? stops.find(x => x > capTrack.scrollLeft + 2)
        : stops.reverse().find(x => x < capTrack.scrollLeft - 2);
      capTrack.scrollTo({left:target ?? (forward ? capTrack.scrollWidth : 0), behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
  }
  capTrack.addEventListener('scroll', updateRange, {passive:true});
  const observer = new ResizeObserver(updateRange);
  observer.observe(capTrack);
  if (typeof signal !== 'undefined') signal.addEventListener('abort', () => observer.disconnect(), {once:true});
  updateRange();
}

const connectForm = document.getElementById('connect-form');
if (connectForm) {
  connectForm.addEventListener('submit', event => {
    event.preventDefault();
    const email = new FormData(connectForm).get('email').trim();
    const body = 'Please send me your catalogue.\nMy email: ' + email;
    const url = 'mailto:varshaimpex2@gmail.com?subject=' + encodeURIComponent('Catalogue request') + '&body=' + encodeURIComponent(body);
    const retry = document.createElement('a');
    retry.textContent = 'Open email draft';
    retry.href = url;
    document.getElementById('connect-status').replaceChildren('Your draft is ready. ', retry);
    retry.click();
  });
}
