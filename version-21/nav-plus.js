/* Edition 22 add-on (staging): the main sections, top and bottom, match — same sections, same order, same names,
   same line icons — and all fit on screen with no sideways scrolling. Base markup and routes are kept; only the
   label and icon inside each button are set, and any missing section is added with the site's own data-go route. */
(() => {
  'use strict';
  const isAr = () => (document.documentElement.lang || 'ar').startsWith('ar');
  const T = (a, e) => isAr() ? a : e;
  const ICON = {
    home: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    arabic: '<path d="M9 7h6l1.5 3-1 9h-7l-1-9zM16.5 10c2 0 3.5 1.2 3.5 3s-1.5 3-3.5 3M8 10L4.5 6.5M11 7V5.5a1 1 0 012 0V7"/>',
    specialty: '<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(35 12 12)"/><path d="M8.2 17.3c2.6-1.4 3.2-3.4 3.8-5.3s1.2-3.9 3.8-5.3"/>',
    tea: '<path d="M4 10h12v4a5 5 0 01-5 5H9a5 5 0 01-5-5zM16 11h1.5a2.5 2.5 0 010 5H15.5M3 21h15M9 7c0-1.5 1.5-1.5 1.5-3M12.5 7c0-1.5 1.5-1.5 1.5-3"/>',
    sparkling: '<path d="M7 3h10l-1.6 17a1 1 0 01-1 .9H9.6a1 1 0 01-1-.9zM7.6 9h8.8"/><circle cx="11" cy="13" r=".9"/><circle cx="13.4" cy="15.6" r=".7"/><circle cx="11.6" cy="17.4" r=".6"/>',
    icecream: '<path d="M8 11l4 10 4-10"/><path d="M7.5 11a4.5 4.5 0 119 0z"/><path d="M9.5 6.6A3 3 0 0112 4a3 3 0 012.5 2.6"/>',
    juice: '<path d="M6 8h12l-1.4 12a1 1 0 01-1 .9H8.4a1 1 0 01-1-.9zM14 8l2.5-5M6.3 11.5h11.4"/><circle cx="8.5" cy="5.5" r="2.3"/>'
  };
  const SECTIONS = [
    ['arabic', '/collection/arabic', 'قهوة عربية', 'Arabic'],
    ['specialty', '/collection/specialty', 'قهوة مختصة', 'Specialty'],
    ['tea', '/collection/tea', 'شاي', 'Tea'],
    ['sparkling', '/collection/sparkling', 'غازية', 'Sparkling'],
    ['icecream', '/icecream', 'آيسكريم', 'Ice cream'],
    ['juice', '/juice', 'المعصرة', 'Juice Press']
  ];
  const svg = k => `<svg class="mjNavIc" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const keyOf = go => (SECTIONS.find(s => s[1] === go) || [])[0];

  function bottom() {
    const nav = document.querySelector('.bottomNav'); if (!nav) return;
    const want = [['home', '/', 'الرئيسية', 'Home']].concat(SECTIONS);
    want.forEach(([k, go, ar, en], i) => {
      let b = nav.querySelector(`[data-go="${go}"]`);
      if (!b) { b = document.createElement('button'); b.type = 'button'; b.dataset.go = go; b.dataset.active = go; b.onclick = () => { location.hash = go; }; nav.appendChild(b); }
      const html = `${svg(k)}<small>${T(ar, en)}</small>`;
      if (b.dataset.mjNav !== html) { b.innerHTML = html; b.dataset.mjNav = html; }
      b.style.order = i;
    });
    nav.classList.add('mjNav');
  }
  function top() {
    document.querySelectorAll('.categorySwitcher').forEach(nav => {
      SECTIONS.forEach(([k, go, ar, en], i) => {
        let b = nav.querySelector(`[data-go="${go}"], a[href="#${go}"], a[href="./#${go}"]`);
        if (!b) { b = document.createElement('button'); b.type = 'button'; b.dataset.go = go; b.onclick = () => { location.hash = go; scrollTo(0, 0); }; nav.appendChild(b); }
        const html = `${svg(k)}<span>${T(ar, en)}</span>`;
        if (b.dataset.mjNav !== html) { b.innerHTML = html; b.dataset.mjNav = html; }
        b.style.order = i;
        const here = location.hash.replace(/^#/, '') || '/';
        b.classList.toggle('active', here === go || here.startsWith(go + '/'));
      });
      nav.classList.add('mjNav');
    });
  }
  const run = () => { bottom(); top(); };
  let q = 0;
  new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; run(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('hashchange', run);
  run();
})();
