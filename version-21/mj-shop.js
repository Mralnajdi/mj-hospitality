/* MJ Shopping — one list for the whole hospitality page (Edition 22 add-on, staging only).
   Sections publish their items on window.MJ_SHOP_SOURCES; prices come from shop-prices.js, written with source and date.
   Rule from the owner: an order goes to ONE place first — the store that covers the most items, then the lowest total. */
(() => {
  'use strict';
  const P = window.MJ_SHOP_PRICES || { stores: {}, items: {} };
  const isAr = () => (document.documentElement.lang || 'ar').startsWith('ar');
  const T = (a, e) => isAr() ? a : e;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const ROOT = 'version-21/assets/produce/';
  const KD = n => n.toFixed(3);
  const Q = n => n < 10 ? String(Math.round(n * 10) / 10) : String(Math.round(n));
  const I = {
    cart:'<path d="M3 4h2l2.2 10.4a1.5 1.5 0 001.5 1.1h8.6a1.5 1.5 0 001.4-1l2-6.5H6.2"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>', store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0M10 20v-5h4v5"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
    refresh:'<path d="M20 11a8 8 0 00-14.9-3.5M4 4v4h4M4 13a8 8 0 0014.9 3.5M20 20v-4h-4"/>',
    bag:'<path d="M6 8h12l-1 12H7zM9 8V6a3 3 0 016 0v2"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 8.5h.01M11 12h1v4h1"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', leaf:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>', link:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    home:'<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>', pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', star:'<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 19l1-5.4-4-3.8 5.4-.7z"/>'
  };
  const svg = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  const doneKey = 'mj-shop-bought', storeKey = 'mj-shop-store';
  /* each store shown by its own site icon, so it is recognised at a glance; falls back to its initial */
  const logo = (k, size = 40) => { const S = P.stores[k] || {}; const ini = esc((T(S.ar, S.en) || '?').trim()[0]);
    return S.domain ? `<span class="mjLogo" style="--s:${size}px"><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(S.domain)}&sz=128" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('b'),{textContent:'${ini}'}))"></span>` : `<span class="mjLogo gen" style="--s:${size}px">${svg('store', Math.round(size * .5))}</span>`; };
  /* the owner reads numbers in English digits everywhere */
  const AR = /[\u0660-\u0669\u066B]/;
  const toEn = t => t.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/\u066B/g, '.');
  function digits(root) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => AR.test(n.nodeValue) && !n.parentElement.closest('script,style,textarea,input') ? 1 : 2 }); const ns = []; while (w.nextNode()) ns.push(w.currentNode); ns.forEach(n => n.nodeValue = toEn(n.nodeValue)); }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) digits(n); else if (n.nodeType === 3 && AR.test(n.nodeValue)) n.nodeValue = toEn(n.nodeValue); }))).observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) digits(document.body);

  function collect() {
    const out = [];
    Object.entries(window.MJ_SHOP_SOURCES || {}).forEach(([sec, src]) => { try { src.items().forEach(it => out.push(Object.assign({ sec, secName: T(src.ar, src.en) }, it))); } catch {} });
    return out;
  }
  /* what to buy at one store: whole packs only */
  /* What to actually buy. Grams → whole pieces (USDA SR28 edible weight per piece).
     Juice ml → pieces: lemon, lime and orange by USDA «juice of 1 fruit» (48 g, 44 g, 86 g; density from 1 cup);
     other produce by the Kuvings official Beet Carrot Juice yield (500 g produce → 350 ml), rounded up. */
  const PIECE = { orange:[131,'برتقالة','برتقالات'], lemon:[58,'ليمونة','ليمونات'], lime:[67,'ليمة','ليمات'], carrot:[61,'جزرة','جزرات'], 'green-apple':[182,'تفاحة','تفاحات'], 'red-apple':[182,'تفاحة','تفاحات'], beet:[82,'شمندرة','حبات شمندر'], pomegranate:[282,'رمانة','رمانات'], tomato:[123,'طماطة','حبات طماطم'], cucumber:[301,'خيارة','خيارات'], 'gold-kiwi':[81,'كيوية','حبات كيوي'], celery:[40,'عود','أعواد'], garlic:[3,'فص','فصوص'], strawberry:[12,'حبة','حبات'] };
  const JUICE = { lemon: 48 / (244 / 236.588), lime: 44 / (242 / 236.588), orange: 86 / (248 / 236.588) };
  const KUV = 500 / 350;
  function need(it) {
    if (it.vendor || !it.slug) return null;
    let g, basis, pcs = null; const P1 = PIECE[it.slug];
    if (it.u === 'ml') {
      if (JUICE[it.slug]) { pcs = Math.max(1, Math.ceil(it.n / JUICE[it.slug])); g = pcs * P1[0]; basis = T(`عصير الحبة ${Math.round(JUICE[it.slug])} مل · وزارة الزراعة الأمريكية`, `${Math.round(JUICE[it.slug])} ml juice per fruit · USDA`); }
      else { g = it.n * KUV; basis = T('نسبة العصر في وصفة كوفينغز الرسمية: 500 غ ← 350 مل', 'Kuvings official recipe yield: 500 g → 350 ml'); }
    } else { g = it.n; basis = ''; }
    if (!pcs && P1 && g >= P1[0] * 0.5) pcs = Math.ceil(g / P1[0]);
    if (pcs && P1) g = Math.max(g, pcs * P1[0]);
    return { g, pcs, noun: P1 ? (pcs >= 2 && pcs < 11 ? P1[2] : P1[1]) : '', basis };
  }
  function offer(it, store) {
    const list = (P.items[it.slug] || []).filter(o => o[0] === store); if (!list.length) return null;
    const [, product, pack, price, url] = list[0];
    const nd = need(it), grams = nd ? nd.g : it.n;
    const packs = pack ? Math.max(1, Math.ceil(grams / pack)) : 1;
    return { product, pack, price, url, packs, total: price * packs };
  }
  function plan(items) {
    const want = items.filter(i => !i.bought && !i.vendor);
    return Object.keys(P.stores).map(k => {
      const got = want.map(i => offer(i, k)); const n = got.filter(Boolean).length;
      return { k, n, of: want.length, total: got.reduce((t, o) => t + (o ? o.total : 0), 0) };
    }).sort((a, b) => b.n - a.n || a.total - b.total);
  }


  /* Coffee & tea: any product whose pack size is published (product page, source link or description) gets a «تسوق» button
     on its card; it is bought from its own roaster/maker, so it sits outside the grocery-store plan. */
  const pKey = 'mj-shop-products';
  const prods = () => (window.MJ_MENU && window.MJ_MENU.products) || [];
  function packOf(p) {
    const txt = [p.descEn, toEn(p.descAr || ''), p._source && p._source.source, p.productPage, p.source, p.nameEn].filter(Boolean).join(' | ');
    let m = txt.match(/(\d{2,4})\s?(?:g|gr|gram|grams)\b/i) || txt.match(/(\d{2,4})\s?غ/);
    if (m) return { n: Number(m[1]), u: 'g' };
    m = txt.match(/(\d{1,3})\s*(?:capsules|pods)/i); if (m) return { n: Number(m[1]), u: 'capsules' };
    return null;
  }
  const secOf = p => p.cat === 'tea' ? 'tea' : (p.cat === 'specialty' || p.cat === 'arabic') ? 'coffee' : null;
  const linkOf = p => p.productPage || p.source || (p._source && p._source.source) || '';
  window.MJ_SHOP_SOURCES = Object.assign(window.MJ_SHOP_SOURCES || {}, {
    coffee: { ar: 'القهوة', en: 'Coffee', items: () => prodItems('coffee') },
    tea: { ar: 'الشاي', en: 'Tea', items: () => prodItems('tea') }
  });
  function prodItems(sec) {
    const sel = read(pKey, {});
    return Object.keys(sel).map(id => prods().find(p => p._id === id)).filter(p => p && secOf(p) === sec).map(p => {
      const pk = packOf(p) || { n: 1, u: 'pack' }, q = sel[p._id].qty || 1;
      return { key: p._id, name: T(p.labelAr || p.nameAr, p.labelEn || p.nameEn), n: pk.n * q, u: pk.u, packN: pk.n, qty: q, img: p._visual || p.image || '', vendor: { ar: (p._maker && p._maker.ar) || p.brandAr || '', en: (p._maker && p._maker.en) || p.brandEn || '', url: linkOf(p) }, from: [T(p.subAr, p.subEn)] };
    });
  }
  function modalBtn() {
    const m = document.querySelector('#modalRoot .productModal[data-product-id]'); if (!m) return;
    const p = prods().find(x => x._id === m.dataset.productId); if (!p || !secOf(p)) return;
    const pk = packOf(p); const row = m.querySelector('.modalTitleRow'); if (!row) return;
    let b = row.querySelector('.mjProdBuy');
    if (!pk) { b && b.remove(); return; }
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'mjProdBuy'; row.appendChild(b); b.onclick = () => { const sel = read(pKey, {}); sel[p._id] ? delete sel[p._id] : sel[p._id] = { qty: 1, at: Date.now() }; write(pKey, sel); modalBtn(); button(); if (open) sheet(); }; }
    const on = !!read(pKey, {})[p._id];
    b.setAttribute('aria-pressed', on);
    b.innerHTML = `${svg(on ? 'check' : 'cart', 16)}<span>${on ? T('بالتسوق','In list') : T('تسوق','Shop')}</span><small>${pk.u === 'g' ? `${pk.n} ${T('غ','g')}` : `${pk.n} ${T('كبسولة','caps')}`}</small>`;
  }
  new MutationObserver(() => { const m = document.querySelector('#modalRoot .productModal[data-product-id]'); if (m && (!m.querySelector('.mjProdBuy') || m.dataset.mjSeen !== m.dataset.productId)) { m.dataset.mjSeen = m.dataset.productId; modalBtn(); } }).observe(document.documentElement, { childList: true, subtree: true });

  let open = false, tab = 'all', orderMode = false;
  const addedKey = 'mj-shop-added';
  // delivery addresses: asked every time an order is prepared; the default is preselected
  const addrKey = 'mj-shop-addr';
  const AREAS = { 'قرطبة': { slug: 'qortuba', aid: 43 }, 'صباح السالم': { slug: 'sabah-al-salem', aid: 40 } };
  const addrs = () => { const d = read(addrKey, null); if (d && d.list && d.list.length) return d; const v = { list: [{ id: 'home', label: 'البيت', area: 'قرطبة' }], def: 'home' }; write(addrKey, v); return v; };
  let addrStep = false, addrSel = null, addrAdd = false;
  const curAddr = () => { const d = addrs(); return d.list.find(a => a.id === addrSel) || d.list.find(a => a.id === d.def) || d.list[0]; };
  const TMART = 43836;
  const areaUrl = (store, url, a) => { const A = a && AREAS[a.area]; if (store !== 'talabat' || !A) return url; const m = /\/s\/(\d+)/.exec(url || ''); return m ? `https://www.talabat.com/ar/kuwait/grocery/${TMART}/${A.slug}/product/p/s/${m[1]}?aid=${A.aid}` : `https://www.talabat.com/ar/kuwait/grocery/${TMART}/${A.slug}?aid=${A.aid}`; };
  function count() { return collect().filter(i => !read(doneKey, {})[i.sec + ':' + i.key]).length; }
  function button() {
    const act = document.querySelector('.topbar .actions'); if (!act) return;
    let b = act.querySelector('.mjCartBtn');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'btn mjCartBtn'; b.onclick = () => { open = true; sheet(); }; act.prepend(b); }
    const n = count();
    b.innerHTML = `${svg('cart',17)}<span>${T('التسوق','Shopping')}</span>${n ? `<em>${n}</em>` : ''}`;
    b.setAttribute('aria-label', T(`التسوق ${n}`, `Shopping ${n}`));
  }

  function orderText(store, rows) {
    const S = P.stores[store];
    return [T(`جهّز لي سلة في «${S.ar}» من حسابي بالمتصفح، وأوقف قبل الدفع واعرض علي السلة والمجموع:`, `Prepare a ${S.en} basket in my account in the browser; stop before payment and show me the basket and total:`)]
      .concat(rows.map(r => r.o ? `- ${r.o.product} × ${r.o.packs}` : `- ${r.name} (${T('مو موجود بالقائمة، دوّر عليه','not in the price list, search for it')})`)).join('\n');
  }
  async function copy(txt, btn) { try { await navigator.clipboard.writeText(txt); const l = btn.querySelector('span'); const o = l.textContent; l.textContent = T('تم النسخ','Copied'); setTimeout(() => l.textContent = o, 1600); } catch {} }

  function sheet() {
    document.querySelector('.mjShop')?.remove(); if (!open) return;
    const bought = read(doneKey, {});
    const all = collect().map(i => Object.assign(i, { bought: !!bought[i.sec + ':' + i.key] }));
    const secs = [...new Set(all.map(i => i.sec))];
    if (tab !== 'all' && !secs.includes(tab)) tab = 'all';
    const items = all.filter(i => tab === 'all' || i.sec === tab);
    const ranks = plan(items);
    let store = read(storeKey, '');
    const best = ranks[0];
    if (!store || !ranks.find(r => r.k === store && r.n)) store = best && best.n ? best.k : 'talabat';
    const rows = items.map(i => Object.assign(i, { o: i.vendor ? null : offer(i, store) }));
    const todo = rows.filter(r => !r.bought), groc = todo.filter(r => !r.vendor), vend = todo.filter(r => r.vendor), miss = groc.filter(r => !r.o);
    const total = todo.reduce((t, r) => t + (r.o ? r.o.total : 0), 0);
    const S = P.stores[store] || { ar: store, en: store };
    const el = document.createElement('div'); el.className = 'mjShop'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T('قائمة التسوق','Shopping list'));
    const others = r => (P.items[r.slug] || []).filter(o => o[0] !== store).map(o => `<span>${logo(o[0], 14)}${KD(o[3])}</span>`).join('');
    const rowHTML = r => r.vendor ? `<li class="mjShopRow vend${r.bought ? ' done' : ''}">
      <button type="button" class="mjTick" data-buy="${esc(r.sec + ':' + r.key)}" aria-pressed="${r.bought}" aria-label="${T('اشتريته','Bought')}">${svg('check',14)}</button>
      ${r.img ? `<span class="mjIc prod" style="background-image:url('${esc(r.img)}')"></span>` : `<span class="mjIc none">${svg('bag',15)}</span>`}
      <span class="mjNm"><b>${esc(r.name)}</b><small>${esc(T(r.vendor.ar, r.vendor.en))}${r.from && r.from[0] ? ' · ' + esc(r.from[0]) : ''}</small></span>
      <span class="mjQ"><b>${r.u === 'g' ? `${r.n} ${T('غرام','g')}` : r.u === 'capsules' ? `${r.n} ${T('كبسولة','caps')}` : ''}</b><span class="mjQty"><button type="button" data-q="${esc(r.key)}" data-d="-1" aria-label="${T('أقل','Less')}">−</button><small>${r.qty} × ${r.u === 'g' ? `${r.packN} ${T('غ','g')}` : r.packN}</small><button type="button" data-q="${esc(r.key)}" data-d="1" aria-label="${T('أكثر','More')}">+</button></span></span>
      ${r.vendor.url ? `<a class="mjSrc" href="${esc(r.vendor.url)}" target="_blank" rel="noopener">${svg('store',13)}<span>${T('اطلبه من','Order from')} ${esc(T(r.vendor.ar, r.vendor.en))}</span>${svg('link',12)}</a>` : ''}</li>`
      : `<li class="mjShopRow${r.bought ? ' done' : ''}">
      <button type="button" class="mjTick" data-buy="${esc(r.sec + ':' + r.key)}" aria-pressed="${r.bought}" aria-label="${T('اشتريته','Bought')}">${svg('check',14)}</button>
      ${r.slug ? `<span class="mjIc" style="background-image:url(${ROOT}${r.slug}.webp)"></span>` : `<span class="mjIc none">${svg('leaf',15)}</span>`}
      <span class="mjNm"><b>${esc(r.name)}</b><small>${r.missing ? `<i>${T('ناقص عندي','Missing')}</i> · ` : ''}${esc((r.from || []).join('، '))}</small></span>
      <span class="mjQ">${(nd => nd && nd.pcs ? `<b>${nd.pcs} ${T(nd.noun, '')}</b><small>≈ ${Math.round(nd.g)} ${T('غ','g')} · ${r.u === 'ml' ? `${T('لـ','for ')}${Q(r.n)} ${T('مل عصير','ml juice')}` : `${T('تحتاج','need')} ${Q(r.n)} ${T('غ','g')}`}</small>` : nd && r.u === 'ml' ? `<b>${Math.ceil(nd.g / 10) * 10} ${T('غرام','g')}</b><small>${T('لـ','for ')}${Q(r.n)} ${T('مل عصير','ml juice')}</small>` : `<b>${r.u === 'g' ? `${Q(r.n)} ${T('غرام','g')}` : `${Q(r.n)} ${T('مل عصير','ml juice')}`}</b>`)(need(r))}${r.o ? `<small>${r.o.pack ? (r.o.pack >= 1000 ? `${r.o.pack / 1000} ${T('كغ','kg')}` : `${r.o.pack} ${T('غ','g')}`) + ' × ' + r.o.packs : T('كيس','bag') + ' × 1'} · ${KD(r.o.total)}</small>` : `<small class="off">${T(`مو موجود في ${S.ar}`, `Not at ${S.en}`)}</small>`}</span>
      ${r.o ? `<a class="mjSrc" href="${esc(r.o.url)}" target="_blank" rel="noopener" title="${esc(r.o.product)}">${logo(store, 16)}<span>${esc(r.o.product)}</span>${svg('link',12)}</a>` : ''}
      ${(nd => nd && nd.basis ? `<small class="mjAlt mjBasis">${svg('info',11)} ${nd.basis}</small>` : '')(need(r))}
      ${others(r) ? `<small class="mjAlt">${T('عند غيرهم','Elsewhere')}${others(r)}</small>` : ''}</li>`;
    const groups = (tab === 'all' ? secs : [tab]).map(sec => { const g = rows.filter(r => r.sec === sec); return g.length ? `<section class="mjSec"><h3>${esc(g[0].secName)}<small>${T(`${g.filter(r => !r.bought).length} صنف`, `${g.filter(r => !r.bought).length} items`)}</small></h3><ul>${g.map(rowHTML).join('')}</ul></section>` : ''; }).join('');
    const ml = todo.some(r => r.u === 'ml');
    el.innerHTML = `<div class="mjShopIn">
      <header><div><small class="mjKick">${T('ضيافة MJ','MJ Hospitality')}</small><h2>${T('قائمة التسوق','Shopping list')}</h2><p>${rows.length ? (groc.length ? T(`${groc.length} صنف · طلب واحد من ${S.ar} · ${KD(total)} د.ك`, `${groc.length} items · one order from ${S.en} · ${KD(total)} KD`) : '') + (vend.length ? T(`${groc.length ? ' · ' : ''}${vend.length} من المحامص والمتاجر`, `${groc.length ? ' · ' : ''}${vend.length} from roasters`) : '') : T('كل أقسام الضيافة بمكان واحد','Every hospitality section in one place')}</p></div><button type="button" class="mjX" data-close aria-label="${T('إغلاق','Close')}">${svg('x',20)}</button></header>
      <ol class="mjSteps"><li class="on">${T('الناقص','Missing')}</li><li class="${rows.length ? 'on' : ''}">${T('الكميات','Amounts')}</li><li class="${rows.length ? 'on' : ''}">${T('المتجر','Store')}</li><li>${T('السلة','Basket')}</li><li>${T('موافقتك','Approval')}</li></ol>
      ${secs.length > 1 ? `<div class="mjTabs" role="tablist"><button type="button" role="tab" data-tab="all" aria-selected="${tab === 'all'}">${T('الكل','All')} <em>${all.filter(i => !i.bought).length}</em></button>${secs.map(s => `<button type="button" role="tab" data-tab="${s}" aria-selected="${tab === s}">${esc(all.find(i => i.sec === s).secName)} <em>${all.filter(i => i.sec === s && !i.bought).length}</em></button>`).join('')}</div>` : ''}
      ${rows.length ? `
      ${groc.length ? `<div class="mjStores"><small>${svg('store',14)} ${T('طلب واحد من مكان واحد · الأكثر تغطية أولاً','One order, one place · most coverage first')}</small><div>${ranks.map((r, i) => `<button type="button" data-store="${r.k}" aria-pressed="${r.k === store}" ${r.n ? '' : 'disabled'}>${i === 0 && r.n ? `<i>${T('الأنسب','Best')}</i>` : ''}${logo(r.k, 38)}<b>${T(P.stores[r.k].ar, P.stores[r.k].en)}</b><span class="mjCov"><span style="width:${r.of ? Math.round(r.n / r.of * 100) : 0}%"></span></span><small>${r.n ? `${r.n}/${r.of} · ${KD(r.total)} ${T('د.ك','KD')}` : T('ما فيه أسعار بعد','No prices yet')}</small></button>`).join('')}</div></div>
      ${miss.length ? `<div class="mjSmart">${svg('info',15)}<div><b>${T(`${S.ar} يغطي ${groc.length - miss.length} من ${groc.length}`, `${S.en} covers ${groc.length - miss.length} of ${groc.length}`)}</b><span>${miss.map(r => { const alt = (P.items[r.slug] || []).find(o => o[0] !== store); return esc(r.name) + (alt ? ` ← ${T(P.stores[alt[0]].ar, P.stores[alt[0]].en)}` : ''); }).join(' · ')}</span></div></div>` : ''}` : ''}
      ${groups}
      <div class="mjSum"><div><small>${T('المجموع التقديري','Estimated total')}</small><b>${KD(total)} <span>${T('د.ك','KD')}</span></b></div><div><small>${T('آخر تحديث للأسعار','Prices updated')}</small><b>${esc(P.updated || '—')}</b></div></div>
      ${miss.length ? `<p class="mjNote warn">${svg('info',14)} ${T(`${miss.length} صنف مو موجود في ${S.ar} حسب آخر تحديث. أدوّر عليه وقت تجهيز الطلب، وإذا ما لقيته أقترح لك مكان ثاني.`, `${miss.length} item(s) not listed at ${S.en}; I'll look for them when preparing the order.`)}</p>` : ''}
      ${ml ? `<p class="mjNote">${svg('info',14)} ${T('الكميات اللي بالمل عصير تتحول لحبات أو غرامات تشتريها، والمصدر مكتوب تحت كل صنف.','Juice amounts in ml are turned into pieces or grams to buy; the basis is shown under each item.')}</p>` : ''}
      <div class="mjActs"><button type="button" class="pri" data-order>${logo(store, 24)}<span>${T(`جهّز الطلب في ${S.ar} · ${groc.length} صنف`, `Prepare ${S.en} order · ${groc.length}`)}</span></button><button type="button" data-refresh>${svg('refresh',16)}<span>${T('حدّث الأسعار والأماكن','Refresh prices')}</span></button><button type="button" data-copy>${svg('copy',16)}<span>${T('انسخ القائمة','Copy list')}</span></button></div>
      <p class="mjNote">${svg('info',14)} ${T('«جهّز الطلب» يفتح خطوات الطلب هنا: كل صنف بزر يفتحه في تطبيق المتجر. والدفع منك أنت.','“Prepare” opens the order steps here: each item opens in the store app. You pay.')}</p>`
      : `<div class="mjEmpty">${svg('cart',30)}<b>${T('القائمة فاضية','The list is empty')}</b><p>${T('في أي وصفة اضغط «ما عندي» جنب المكوّن، أو «تسوق» لتضيف الوصفة كاملة.','In any recipe press “Missing” beside an ingredient, or “Shop” to add the whole recipe.')}</p></div>`}
    </div>`;
    if (addrStep && rows.length) {
      const d = addrs(), sel = curAddr();
      el.querySelector('.mjShopIn').innerHTML = `
      <header><div><small class="mjKick">${T('تجهيز الطلب','Preparing the order')}</small><h2>${T('وين يوصل الطلب؟','Deliver to?')}</h2><p>${T(`${S.ar} · ${groc.length} صنف`, `${S.en} · ${groc.length} items`)}</p></div><button type="button" class="mjX" data-close aria-label="${T('إغلاق','Close')}">${svg('x',20)}</button></header>
      <ul class="mjAddr">${d.list.map(a => `<li><button type="button" data-addr="${esc(a.id)}" aria-pressed="${a.id === sel.id}">${svg(a.id === 'home' ? 'home' : 'pin', 18)}<span><b>${esc(a.label)}</b><small>${esc(a.area)}</small></span>${a.id === d.def ? `<em>${T('الأساسي','Default')}</em>` : ''}<i>${svg('check',14)}</i></button></li>`).join('')}</ul>
      ${addrAdd ? `<form class="mjAddrNew" data-addr-form><label><span>${T('الاسم','Name')}</span><input name="label" required placeholder="${T('مثلاً: الدوام','e.g. Work')}"></label><label><span>${T('المنطقة','Area')}</span><input name="area" required placeholder="${T('مثلاً: صباح السالم','e.g. Sabah Al-Salem')}"></label><div><button type="submit" class="pri">${svg('check',16)}<span>${T('احفظ العنوان','Save')}</span></button><button type="button" data-addr-cancel>${T('إلغاء','Cancel')}</button></div></form>` : `<button type="button" class="mjAddrPlus" data-addr-new>${svg('plus',16)}<span>${T('أضف عنوان','Add address')}</span></button>`}
      <div class="mjActs"><button type="button" class="pri" data-addr-go>${logo(store, 24)}<span>${T(`كمّل · يوصل ${sel.label} في ${sel.area}`, `Continue · ${sel.label}`)}</span></button>${sel.id !== d.def ? `<button type="button" data-addr-def="${esc(sel.id)}">${svg('star',16)}<span>${T('خله الأساسي','Make default')}</span></button>` : ''}<button type="button" data-order-back>${svg('cart',16)}<span>${T('رجوع للقائمة','Back to the list')}</span></button></div>
      <p class="mjNote">${svg('info',14)} ${T('في التطبيق، اختر نفس العنوان عند الدفع حتى يطابق الفرع والأسعار.','In the app, pick the same address at checkout.')}</p>`;
    }
    if (orderMode && rows.length) {
      const added = read(addedKey, {}); const list = groc.filter(r => r.o || true); const done = list.filter(r => added[store + ':' + r.key]).length;
      el.querySelector('.mjShopIn').innerHTML = `
      <header><div><small class="mjKick">${T('تجهيز الطلب','Preparing the order')}</small><h2>${T(S.ar, S.en)}</h2><p>${T(`طلب واحد · ${list.length} صنف · ${KD(total)} د.ك`, `One order · ${list.length} items · ${KD(total)} KD`)}</p><button type="button" class="mjTo" data-addr-change>${svg(curAddr().id === 'home' ? 'home' : 'pin', 15)}<span>${T('يوصل إلى','To')} <b>${esc(curAddr().label)} · ${esc(curAddr().area)}</b></span><u>${T('غيّر','Change')}</u></button></div><button type="button" class="mjX" data-close aria-label="${T('إغلاق','Close')}">${svg('x',20)}</button></header>
      <div class="mjProg"><span><i style="width:${list.length ? Math.round(done / list.length * 100) : 0}%"></i></span><small>${T(`انضاف ${done} من ${list.length}`, `${done} of ${list.length} added`)}</small></div>
      <ol class="mjOrder">${list.map((r, i) => { const k = store + ':' + r.key, on = !!added[k], url = areaUrl(store, r.o ? r.o.url : (S.url || ''), curAddr()); return `<li class="${on ? 'on' : ''}">
        <span class="mjN">${i + 1}</span>${r.slug ? `<span class="mjIc" style="background-image:url(${ROOT}${r.slug}.webp)"></span>` : `<span class="mjIc none">${svg('leaf',15)}</span>`}
        <span class="mjNm"><b>${esc(r.name)}</b><small>${r.o ? `${esc(r.o.product)} × ${r.o.packs}` : T('دوّر عليه في المتجر','Search for it in the store')}</small></span>
        ${url ? `<a class="mjGo" href="${esc(url)}" target="_blank" rel="noopener" data-go-app="${esc(k)}">${logo(store, 20)}<span>${on ? T('افتح مرة ثانية','Open again') : T('افتح في التطبيق','Open in app')}</span></a>` : ''}
        <button type="button" class="mjTick" data-added="${esc(k)}" aria-pressed="${on}" aria-label="${T('انضاف للسلة','Added')}">${svg('check',14)}</button></li>`; }).join('')}</ol>
      ${vend.length ? `<section class="mjSec"><h3>${T('من المحامص والمتاجر','From roasters')}</h3><ul>${vend.map(r => `<li class="mjShopRow vend"><span></span>${r.img ? `<span class="mjIc prod" style="background-image:url('${esc(r.img)}')"></span>` : `<span class="mjIc none">${svg('bag',15)}</span>`}<span class="mjNm"><b>${esc(r.name)}</b><small>${esc(T(r.vendor.ar, r.vendor.en))} · ${r.qty} × ${r.packN}${r.u === 'g' ? T(' غ',' g') : ''}</small></span><span></span>${r.vendor.url ? `<a class="mjSrc" href="${esc(r.vendor.url)}" target="_blank" rel="noopener">${svg('store',13)}<span>${T('اطلبه من','Order from')} ${esc(T(r.vendor.ar, r.vendor.en))}</span>${svg('link',12)}</a>` : ''}</li>`).join('')}</ul></section>` : ''}
      <div class="mjActs">${S.url ? `<a class="pri" href="${esc(areaUrl(store, S.url, curAddr()))}" target="_blank" rel="noopener">${logo(store, 24)}<span>${done === list.length ? T('كلها انضافت · افتح السلة وكمّل الدفع','All added · open the basket and pay') : T(`افتح ${S.ar}`, `Open ${S.en}`)}</span></a>` : ''}<button type="button" data-claude>${svg('copy',16)}<span>${T('أو خلّ كلود يجهزها لك','Or let Claude prepare it')}</span></button><button type="button" data-order-back>${svg('cart',16)}<span>${T('رجوع للقائمة','Back to the list')}</span></button></div>
      <p class="mjNote">${svg('info',14)} ${T('كل صنف يفتح صفحته في تطبيق المتجر إذا كان مثبّت، أو في المتصفح. تضيفه للسلة وترجع، وينعلّم «انضاف». الدفع منك أنت في التطبيق.','Each item opens its page in the store app if installed, or the browser. Add it and come back; it is ticked. Payment is yours in the app.')}</p>`;
    }
    document.body.appendChild(el);
    el.addEventListener('submit', e => { const f = e.target.closest('[data-addr-form]'); if (!f) return; e.preventDefault(); const label = f.label.value.trim(), area = f.area.value.trim(); if (!label || !area) return; const d = addrs(); const id = 'a' + Date.now().toString(36); d.list.push({ id, label, area }); write(addrKey, d); addrSel = id; addrAdd = false; sheet(); });
    el.addEventListener('click', e => {
      if (e.target === el || e.target.closest('[data-close]')) { open = false; orderMode = false; addrStep = false; el.remove(); return; }
      const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; sheet(); return; }
      const s = e.target.closest('[data-store]'); if (s) { write(storeKey, s.dataset.store); sheet(); return; }
      const q = e.target.closest('[data-q]'); if (q) { const sel = read(pKey, {}); const it = sel[q.dataset.q]; if (it) { it.qty = Math.max(1, Math.min(20, (it.qty || 1) + Number(q.dataset.d))); write(pKey, sel); sheet(); } return; }
      const b = e.target.closest('[data-buy]'); if (b) { const d = read(doneKey, {}); d[b.dataset.buy] ? delete d[b.dataset.buy] : d[b.dataset.buy] = 1; write(doneKey, d); sheet(); button(); return; }
      if (e.target.closest('[data-copy]')) { copy(todo.map(r => { const nd = need(r); return `${r.name}: ${nd && nd.pcs ? `${nd.pcs} ${nd.noun} (≈ ${Math.round(nd.g)} ${T('غ','g')})` : nd && r.u === 'ml' ? `${Math.ceil(nd.g / 10) * 10} ${T('غرام','g')}` : `${Q(r.n)} ${r.u === 'g' ? T('غرام','g') : r.u === 'capsules' ? T('كبسولة','caps') : T('مل','ml')}`}${r.o ? ` · ${r.o.product} × ${r.o.packs}` : ''}${r.vendor ? ` · ${T(r.vendor.ar, r.vendor.en)}` : ''}`; }).join('\n'), e.target.closest('[data-copy]')); return; }
      if (e.target.closest('[data-order]')) { addrStep = true; addrAdd = false; addrSel = addrs().def; orderMode = false; sheet(); return; }
      const pa = e.target.closest('[data-addr]'); if (pa) { addrSel = pa.dataset.addr; sheet(); return; }
      if (e.target.closest('[data-addr-new]')) { addrAdd = true; sheet(); return; }
      if (e.target.closest('[data-addr-cancel]')) { addrAdd = false; sheet(); return; }
      const df = e.target.closest('[data-addr-def]'); if (df) { const d = addrs(); d.def = df.dataset.addrDef; write(addrKey, d); sheet(); return; }
      if (e.target.closest('[data-addr-go]')) { addrStep = false; orderMode = true; sheet(); return; }
      if (e.target.closest('[data-addr-change]')) { orderMode = false; addrStep = true; sheet(); return; }
      if (e.target.closest('[data-order-back]')) { orderMode = false; addrStep = false; sheet(); return; }
      const ad = e.target.closest('[data-added]'); if (ad) { const d = read(addedKey, {}); d[ad.dataset.added] ? delete d[ad.dataset.added] : d[ad.dataset.added] = 1; write(addedKey, d); sheet(); return; }
      const go = e.target.closest('[data-go-app]'); if (go) { const d = read(addedKey, {}); d[go.dataset.goApp] = 1; write(addedKey, d); setTimeout(sheet, 400); return; }
      if (e.target.closest('[data-claude]')) { const txt = orderText(store, groc) + (vend.length ? '\n\n' + T('ومن المحامص والمتاجر:','And from roasters:') + '\n' + vend.map(r => `- ${r.name} · ${T(r.vendor.ar, r.vendor.en)} · ${r.qty} × ${r.packN}${r.u === 'g' ? ' g' : ''} · ${r.vendor.url}`).join('\n') : ''); copy(txt, e.target.closest('[data-order]')); window.open('https://claude.ai/new?q=' + encodeURIComponent(txt), '_blank', 'noopener'); return; }
      if (e.target.closest('[data-refresh]')) { const txt = T('حدّث أسعار قائمة التسوق في موقع الضيافة (مستودع mj-hospitality، الملف version-21/shop-prices.js) من طلبات مارت والجمعيات ولولو وسلطان وكارفور وجراند هايبر، مع المصدر والتاريخ، لهالأصناف:\n', 'Refresh the hospitality shopping prices (repo mj-hospitality, version-21/shop-prices.js) for:\n') + todo.map(r => '- ' + r.name).join('\n'); copy(txt, e.target.closest('[data-refresh]')); window.open('https://claude.ai/new?q=' + encodeURIComponent(txt), '_blank', 'noopener'); }
    });
    el.querySelector('[data-close]').focus();
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { open = false; document.querySelector('.mjShop')?.remove(); } });
  const refresh = () => { button(); if (open) sheet(); };
  window.addEventListener('mj-shop-change', refresh);
  window.addEventListener('storage', refresh);
  window.addEventListener('hashchange', () => setTimeout(button, 50));
  new MutationObserver(() => { if (!document.querySelector('.mjCartBtn')) button(); }).observe(document.body, { childList: true, subtree: true });
  window.MJ_SHOP = { open: () => { open = true; sheet(); }, need };
  button();
})();
