// Essential — vanilla JS for the editorial chassis.
// Handles: wordmark injection (themeable inline SVG), staggered intro,
// mobile nav, the base color polarity (EST-08), and the newsletter form.
// Color variation across the site comes from the
// per-page <good-gradient> field (picked in the gradient tool, ?gg-edit=1) —
// there is no longer a visitor-facing theme picker.
'use strict';

// ----- Essential wordmark — inline SVG, currentColor fill so it inherits the
// active theme's text color. Injected into every [data-wordmark] slot. -----
const ESSENTIAL_WORDMARK_SVG = `
    <svg class="wordmark-svg" viewBox="0 0 1748.251 305.149" role="img" aria-label="Essential" fill="currentColor">
    <g>
    <g>
    <polygon points="61.236 153.953 201.82 153.953 201.82 140.442 61.236 140.442 61.236 23.905 212.169 23.905 212.169 11.238 0 11.238 0 300.046 216.482 300.046 216.482 287.379 61.236 287.379 61.236 153.953"/>
    <path d="M373.872,173.843l-37.691-11.958c-37.481-11.545-58.116-18.476-58.116-41.361,0-23.709,19.372-34.43,49.904-34.43,36.007,0,53.905,15.384,53.484,65.07l56.432-4.742c0-46.388-36.217-67.83-109.073-67.83-70.961,0-105.072,22.885-105.072,62.469,0,34.018,29.479,49.687,66.539,61.851l37.06,11.958c37.059,12.164,60.222,20.125,60.222,45.484,0,25.153-20.214,36.904-52.852,36.904-40.218,0-58.958-16.414-58.748-71.874l-57.695,5.36c.632,52.367,39.586,74.015,115.39,74.015,74.54,0,109.705-22.885,109.705-65.768,0-37.317-31.585-53.398-69.487-65.149Z"/>
    <path d="M607.453,173.843l-37.691-11.958c-37.481-11.545-58.116-18.476-58.116-41.361,0-23.709,19.372-34.43,49.904-34.43,36.007,0,53.905,15.384,53.484,65.07l56.432-4.742c0-46.388-36.217-67.83-109.073-67.83-70.961,0-105.072,22.885-105.072,62.469,0,34.018,29.479,49.687,66.539,61.851l37.059,11.958c37.06,12.164,60.222,20.125,60.222,45.484,0,25.153-20.214,36.904-52.852,36.904-40.218,0-58.958-16.414-58.748-71.874l-57.695,5.36c.632,52.367,39.586,74.015,115.39,74.015,74.54,0,109.705-22.885,109.705-65.768,0-37.317-31.585-53.398-69.487-65.149Z"/>
    <path d="M834.032,279.584c-61.696,0-87.134-30.64-87.344-92.697h178.159c.632-5.154-.02-13.48-.02-19.253,0-54.841-42.745-88.859-118.759-88.859-77.067,0-120.444,38.141-120.444,106.383v12.783c0,69.891,42.324,107.208,122.76,107.208,68.644,0,112.653-28.451,117.917-83.292l-6.147-.618c-5.685,39.378-38.744,58.346-86.121,58.346ZM746.859,165.541c0-57.934,20.249-79.629,59.905-79.629,37.124,0,56.53,20.046,56.53,76.537v10.927h-116.434v-7.834Z"/>
    <path d="M1093.793,79.95c-44.613,0-80.598,21.413-91.751,75.767l-4.209-.824c4.63-35.825,6.313-55.59,6.313-71.032h-61.448v216.184h61.236v-112.32c0-44.533,22.938-81.024,62.712-81.024,27.779,0,42.51,13.813,42.51,46.594v146.751h61.236v-152.358c0-45.09-26.726-67.738-76.599-67.738Z"/>
    <path d="M1270.439,18.506l-61.236,26.39v38.966h-36.224v12.667h36.224v155.087c0,35.049,21.464,53.192,63.761,53.192,28.619,0,52.819-10.309,70.495-37.523l-2.736-2.886c-9.89,11.133-23.148,17.937-38.509,17.937-20.833,0-31.775-9.484-31.775-32.575V96.529h73.311v-12.667h-73.311V18.506Z"/>
    <rect x="1356.67" y="83.862" width="61.236" height="216.184"/>
    <path d="M1653.379,269.5v-119.383c0-49.243-32.407-71.496-104.374-71.496-75.545,0-110.687,26.579-110.687,80.561l62.919,7.829c0-62.224,11.995-80.802,47.347-80.802,29.881,0,43.56,14.011,43.56,51.922v39.13l-61.839,11.159c-62.261,10.952-97.719,24.591-97.719,63.855v1.739c0,31.591,24.251,50.587,67.904,50.587,42.598,0,77.183-21.267,91.523-62.15l4.218.826c-4.85,43.154,5.272,61.324,36.904,61.324,20.245,0,35.217-7.64,45.34-25.191l-1.476-2.891c-13.075,9.705-23.619,8.259-23.619-7.02ZM1592.143,208.977c0,42.755-26.58,70.02-60.965,70.02-24.47,0-36.495-8.103-36.495-30.204v-2.479c0-32.221,19.197-45.854,58.434-53.496l39.026-7.642v23.801Z"/>
    <rect x="1687.016" y="11.238" width="61.236" height="288.808"/>
    <ellipse cx="1387.288" cy="33.713" rx="34.074" ry="33.713"/>
    </g>
    </g>
    </svg>`;

function injectWordmark() {
  document.querySelectorAll('[data-wordmark]').forEach((slot) => {
    if (slot.dataset.wordmarkDone) return;
    slot.classList.add('wordmark-slot');
    slot.innerHTML = ESSENTIAL_WORDMARK_SVG;
    slot.dataset.wordmarkDone = '1';
  });
}

// ----- EST Theme Library (bg + text pair). Essential's base polarity is
// EST-08 (Cream / Black) — the only one applied now that the picker is gone.
// The rest stay as the shared EST registry reference (Then. + Essential). -----
const EST_THEMES = [
  { id: 'EST-08', name: 'Cream / Black',      bg: '#dbd2c0', text: '#262626' },
  { id: 'EST-01', name: 'Black / Cream',      bg: '#262626', text: '#dbd2c0' },
  { id: 'EST-02', name: 'Black / Gold',       bg: '#262626', text: '#96792d' },
  { id: 'EST-03', name: 'Black / Red',        bg: '#231f20', text: '#ea1f27' },
  { id: 'EST-04', name: 'Black / Blue',       bg: '#0f0f0d', text: '#006cb6' },
  { id: 'EST-05', name: 'Brown / Cream',      bg: '#b6894e', text: '#ddd9d3' },
  { id: 'EST-06', name: 'White / Black',      bg: '#f9f8f7', text: '#1e1d1d' },
  { id: 'EST-07', name: 'Cream / Red',        bg: '#ddd9d3', text: '#ea1f27' },
  { id: 'EST-09', name: 'Cream / Orange',     bg: '#f4efe4', text: '#c17e0d' },
  { id: 'EST-10', name: 'Light Blue / Blue',  bg: '#8cd7f8', text: '#006cb6' },
  { id: 'EST-11', name: 'Gold / Black',       bg: '#96792d', text: '#241f20' },
  { id: 'EST-12', name: 'Orange / Maroon',    bg: '#e39d2b', text: '#6c2b13' },
  { id: 'EST-13', name: 'Deep Teal / Yellow', bg: '#0d3d36', text: '#fbd702' },
  { id: 'EST-14', name: 'Green / Pink',       bg: '#044928', text: '#de829d' },
  { id: 'EST-15', name: 'Red / Black',        bg: '#e04f4f', text: '#1e1d1d' },
  { id: 'EST-16', name: 'Purple / Lavender',  bg: '#302b4e', text: '#beb1cf' },
  { id: 'EST-17', name: 'Red / Cream',        bg: '#db1f26', text: '#ddd9d3' },
  { id: 'EST-18', name: 'Aqua / Black',       bg: '#a8e0e2', text: '#1e1d1d' },
  { id: 'EST-19', name: 'Pink / Red',         bg: '#f5cfd9', text: '#d72027' },
  { id: 'EST-20', name: 'Brown / Yellow',     bg: '#96792d', text: '#fde600' },
  { id: 'EST-21', name: 'Teal / Yellow',      bg: '#2b937f', text: '#fbd602' },
];

const DEFAULT_THEME_ID = 'EST-08';

// ============================================================
// Base color polarity
// ============================================================
// Apply the site's base color polarity (one fixed theme). The visitor-facing
// theme picker was removed — color variation now comes from the per-page
// <good-gradient> field, hand-picked in the gradient tool (?gg-edit=1) and baked
// into each page. This just sets the solid surface (--bg) and text (--text)
// beneath that gradient.
function applyTheme(themeId) {
  const t = EST_THEMES.find((x) => x.id === themeId) || EST_THEMES[0];
  const root = document.documentElement;
  root.style.setProperty('--bg', t.bg);
  root.style.setProperty('--text', t.text);
}

// ============================================================
// Mobile nav
// ============================================================
function setupMobileNav() {
  const burger = document.querySelector('.nav-burger');
  const panel = document.getElementById('nav-mobile');
  if (!burger || !panel) return;

  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const labelEl = burger.querySelector('.burger-label');
    if (labelEl) labelEl.textContent = open ? 'Close' : 'Menu';
    panel.setAttribute('data-open', open ? 'true' : 'false');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('nav-open', open);
  };

  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  panel.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') setOpen(false);
  });

  const mq = window.matchMedia('(min-width: 761px)');
  const onChange = (e) => { if (e.matches) setOpen(false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else mq.addListener(onChange);
}

// ============================================================
// Newsletter form
// ============================================================
function setupNewsletter() {
  const form = document.getElementById('news-form');
  if (!form) return;
  const input = form.querySelector('input[type="email"]');
  const fields = form.querySelector('.news-form-fields');
  const thanks = form.querySelector('.news-thanks');

  input.addEventListener('focus', () => form.classList.add('is-focused'));
  input.addEventListener('blur', () => form.classList.remove('is-focused'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (input.value || '').trim();
    if (!/^\S+@\S+\.\S+$/.test(v)) {
      input.focus();
      return;
    }
    fields.hidden = true;
    thanks.hidden = false;
    form.classList.add('is-submitted');
  });
}

// ============================================================
// Hero — measure nav height + apply bg intensity preset
// ============================================================
function publishNavHeight() {
  const n = document.querySelector('.nav');
  if (!n) return;
  const h = Math.round(n.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--nav-h', h + 'px');
}

// ============================================================
// Staggered intro
// ============================================================
function runStagger() {
  document.querySelectorAll('.stagger').forEach((el) => {
    const delay = parseInt(el.getAttribute('data-stagger-delay') || '0', 10);
    const dur = parseInt(el.getAttribute('data-stagger-dur') || '900', 10);
    el.style.transitionDuration = dur + 'ms';
    setTimeout(() => el.classList.add('is-on'), delay);
  });
}

// ============================================================
// Boot
// ============================================================
function init() {
  injectWordmark();
  applyTheme(DEFAULT_THEME_ID);

  setupMobileNav();
  setupNewsletter();
  publishNavHeight();
  setTimeout(publishNavHeight, 80);
  window.addEventListener('resize', publishNavHeight);

  runStagger();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
