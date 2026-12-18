/* MJ Press — Edition 22 add-on. Adds produce icons, prep mode, shopping list, guest scaling and "my version" to the existing Press pages without changing them. */
(() => {
  const D = window.MJ_JUICE_DATA, BASE = window.MJ_JUICE;
  if (!D || !BASE) return;
  const ROOT = 'version-21/assets/produce/';
  const isAr = () => (document.documentElement.lang || 'ar').startsWith('ar');
  const T = (a, e) => isAr() ? a : e;
  const L = a => Array.isArray(a) ? a[isAr() ? 0 : 1] : (a || '');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f } catch { return f } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };

  /* Arabic ingredient name → produce photo. Longest match wins. */
  const ICONS = [
    ['ملفوف أحمر','red-cabbage'],['تفاح أحمر','red-apple'],['تفاح أخضر','green-apple'],['فجل أبيض','daikon'],['شمندر ذهبي','golden-beet'],
    ['جزر أبيض','parsnip'],['أوراق شمندر','beet-greens'],['كيوي ذهبي','gold-kiwi'],['كرنب أجعد','kale'],['حبوب رمان','pomegranate'],
    ['سبيرولينا','spirulina'],['زنجبيل','ginger'],['كركم','turmeric'],['ليمون','lemon'],['ليم','lime'],['برتقال','orange'],['أناناس','pineapple'],
    ['شمندر','beet'],['جزر','carrot'],['كرفس','celery'],['ثوم','garlic'],['رقي','watermelon'],['كيوي','kiwi'],['نعناع','mint'],['ملح','salt'],
    ['فراولة','strawberry'],['خيار','cucumber'],['بقدونس','parsley'],['سبانخ','spinach'],['شمام','melon'],['طماطم','tomato'],['ملفوف','cabbage'],['تفاح','red-apple']
  ];
  /* Loading order from the AUTO10S card «Quick Guide to Layering Ingredients»: 01 leafy → 02 soft → 03 semi-hard → 04 hard.
     The card names kale, spinach · orange, grapefruit · apple, celery · carrot, beet; other produce is placed by texture. */
  const LAYERS = [['ورقيات','Leafy'],['طري','Soft'],['نص قاسي','Semi-hard'],['قاسي','Hard']];
  const LAYER_OF = { 'spinach':1,'kale':1,'beet-greens':1,'parsley':1,'mint':1,'cabbage':1,'red-cabbage':1,
    'orange':2,'lemon':2,'lime':2,'pomegranate':2,'strawberry':2,'kiwi':2,'gold-kiwi':2,'pineapple':2,'watermelon':2,'melon':2,'tomato':2,'cucumber':2,
    'green-apple':3,'red-apple':3,'celery':3,
    'carrot':4,'beet':4,'golden-beet':4,'parsnip':4,'daikon':4,'ginger':4,'turmeric':4,'garlic':4 };
  const CARD = ['spinach','kale','orange','green-apple','red-apple','celery','carrot','beet'];
  const GUIDE = 'version-21/assets/kuvings-layering-guide.jpg';
  function layerBlock(list) {
    const by = [[], [], [], []], none = [];
    list.forEach(x => { const l = LAYER_OF[x.slug] || ({ '~green':1, '=lemon':2, '~sweet':2, '=ginger':4 })[x.like]; (l ? by[l - 1] : none).push(x); });
    if (!list.length) return '';
    const guessed = list.some(x => x.slug && LAYER_OF[x.slug] && !CARD.includes(x.slug));
    return `<div class="jpLayer"><div class="jpLayerHead"><b>${T('ترتيب التعبئة في الماكينة','Loading order')}</b><button type="button" class="jpLayerCard" data-guide aria-label="${T('دليل الماكينة','Machine guide')}"><img src="${GUIDE}" alt="" width="40" height="53" loading="lazy"><span>${T('دليل الماكينة','Guide')}</span></button></div>
      <ol class="jpLayerSteps">${by.map((xs, i) => `<li class="${xs.length ? '' : 'off'}"><em>0${i + 1}</em><small>${T(LAYERS[i][0], LAYERS[i][1])}</small><div>${xs.map(x => `<span title="${esc(x.name)}">${x.custom || !x.slug ? `<span class="jpIcon sm jpIconC">${svg('leafx',14)}</span>` : `<span class="jpIcon sm"><span style="background-image:url(${ROOT}${x.slug}.webp)"></span></span>`}<i>${esc(x.name)}</i></span>`).join('') || '<i class="none">—</i>'}</div></li>`).join('')}</ol>
      <p class="jpMeasNote">${svg('info',13)} ${T('حط المكونات بهالترتيب من 01 إلى 04 ولا تتعدّى خط التعبئة.','Load 01 → 04 and stay below the fill line.')}${guessed ? T(' المكونات اللي مو مذكورة في الدليل مرتبة حسب قوامها.',' Items not named on the card are placed by texture.') : ''}${none.length ? T(' بدون تصنيف: ',' Unplaced: ') + none.map(x => esc(x.name)).join('، ') : ''}</p></div>`;
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-guide]'); if (!g || document.documentElement.classList.contains('mjNotesOn')) return;
    e.preventDefault();
    const d = document.createElement('div'); d.className = 'jpGuide juiceExperience'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', T('دليل ترتيب المكونات','Layering guide'));
    d.innerHTML = `<button type="button" aria-label="${T('إغلاق','Close')}">${svg('x',20)}</button><img src="${GUIDE}" alt="${T('دليل كوفينغز لترتيب المكونات','Kuvings layering guide')}">`;
    d.onclick = () => d.remove(); document.body.appendChild(d); d.querySelector('button').focus();
  });
  const closeGuide = () => document.querySelectorAll('.jpGuide').forEach(x => x.remove());
  window.addEventListener('hashchange', closeGuide);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeGuide(); });
  const iconFor = arName => { const n = String(arName || ''); const hit = ICONS.find(([k]) => n.includes(k)); return hit ? hit[1] : null; };

  const SVG = {
    play:'<path d="M7 4v16l13-8z"/>',
    cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.4 11h10.2l2-8H6.3"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5"/><path d="M16 5.5a3 3 0 010 5.6M18.5 15c1.4.8 2.2 2.4 2.5 5"/>',
    edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>', next:'<path d="M15 6l-6 6 6 6"/>', prev:'<path d="M9 6l6 6-6 6"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
    star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5"/>',
    scale:'<path d="M7 20h10M6 6l6-1 6 1M12 3v17M9 12L6 6l-3 6a3 3 0 006 0M21 12l-3-6-3 6a3 3 0 006 0"/>',
    cup:'<path d="M5 11h14V8H5zM17.5 11L16 21H8l-1.5-10M6 8V7a2 2 0 012-2h8a2 2 0 012 2v1M15 5V3"/>',
    count:'<circle cx="7" cy="8" r="2.4"/><circle cx="16.5" cy="8" r="2.4"/><circle cx="7" cy="16.5" r="2.4"/><circle cx="16.5" cy="16.5" r="2.4" stroke-dasharray="2 2"/>',
    spoon:'<ellipse cx="8.5" cy="8" rx="4" ry="5" transform="rotate(-40 8.5 8)"/><path d="M11.4 11.2L20 20"/>',
    measure:'<path d="M17 3l4 4L7 21l-4-4zM16 7l-1.5-1.5M13 10l-1.5-1.5M10 13l-1.5-1.5M7 16l-1.5-1.5"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 8.5h.01M11 12h1v4h1"/>',
    wash:'<path d="M7.5 19.4c2.6 2.1 6.4 2.1 9 0 2.6-2.1 3.3-5.7 1.6-8.5L13.2 3.6a1.4 1.4 0 00-2.4 0L5.9 10.9c-1.7 2.8-1 6.4 1.6 8.5"/>',
    peel:'<path d="M19 3v12h-5c0-3.7.2-7.4 5-12zm0 12v6h-1v-3M8 4v17M5 4v3a3 3 0 006 0V4"/>',
    cut:'<circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/><path d="M9.2 14.9L18 4M6 4l8.9 10.9"/>',
    whole:'<path d="M4 11.3c0 3.1.4 5.3 2.2 8 1.4 1.8 3.2 2.2 5.1 1a1.3 1.3 0 011.4 0c1.9 1.3 3.7.8 5.1-1 1.8-2.7 2.2-4.9 2.2-8 0-2.7-2-5.3-4.4-5.3-1.3 0-2.4.7-3.2 1.4a.5.5 0 01-.7 0C10.9 6.7 9.8 6 8.4 6 6 6 4 8.7 4 11.3zM12 7c0-1.2.9-4 3-4"/>',
    trim:'<path d="M5 19L19 5M8 5h-3v3M16 19h3v-3"/>',
    arils:'<circle cx="8" cy="9" r="2.2"/><circle cx="14" cy="7" r="2.2"/><circle cx="16" cy="13" r="2.2"/><circle cx="10" cy="15" r="2.2"/>',
    swap:'<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
    spread:'<path d="M12 4v16M5 9l-2 3 2 3M19 9l2 3-2 3M3 12h6M15 12h6"/>',
    miss:'<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',
    spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/>',
    leafx:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',
    cart:'<path d="M3 4h2l2.2 10.4a1.5 1.5 0 001.5 1.1h8.6a1.5 1.5 0 001.4-1l2-6.5H6.2"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    print:'<path d="M7 9V4h10v5M7 17H5a1 1 0 01-1-1v-5a2 2 0 012-2h12a2 2 0 012 2v5a1 1 0 01-1 1h-2M7 14h10v6H7z"/>',
    drop:'<path d="M12 3.5c-3 4-6 7.2-6 10.5a6 6 0 0012 0c0-3.3-3-6.5-6-10.5zM9.5 15a2.5 2.5 0 002.5 2.5"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    layers:'<path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/>',
    glass:'<path d="M7 3h10l-1.5 17a1 1 0 01-1 1h-5a1 1 0 01-1-1zM7.6 9h8.8"/>',
    store:'<path d="M4 9l1.5-5h13L20 9M5 9v11h14V9M4 9h16"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>'
  };
  const svg = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[n]}</svg>`;

  /* Amounts exactly as the base page prints them, parsed into number + unit so they can be scaled. */
  const parseAmt = t => { const m = String(t).replace(/,/g,'.').match(/([\d.]+)\s*(غ|g|مل|ml)?/); return m ? { n: parseFloat(m[1]), u: /مل|ml/.test(m[2]||'') ? 'ml' : 'g', raw: t } : null; };
  const fmtN = n => (Math.round(n * 10) / 10).toString();
  const unitWord = u => u === 'ml' ? T('مل','ml') : T('غرام','g');
  /* Studied measures. Every equivalent comes from the USDA National Nutrient Database (SR28, table WEIGHT): grams of the
     edible part per published household measure. Grams are the reference; a count or a volume is shown only where SR28
     publishes one for that exact produce, with the size it assumes. US cup/spoon volumes are converted to millilitres,
     then to the metric 15 ml / 5 ml spoons. No measure is shown where none is published. */
  const SRC = 'https://fdc.nal.usda.gov/';
  const USCUP = 236.5882365;
  const M = {
    'orange':      { count:[131,'برتقالة|برتقالات','قطرها 6.7 سم','fruit','2.6 in'] },
    'carrot':      { count:[61,'جزرة|جزرات','متوسطة','medium',''] },
    'green-apple': { count:[182,'تفاحة|تفاحات','قطرها 7.6 سم','apple','3 in'] },
    'red-apple':   { count:[182,'تفاحة|تفاحات','قطرها 7.6 سم','apple','3 in'] },
    'lemon':       { count:[58,'ليمونة|ليمونات','مقشّرة · قطرها 5.4 سم','lemon','peeled · 2.1 in'] },
    'beet':        { count:[82,'شمندرة|حبات شمندر','قطرها 5 سم','beet','2 in'] },
    'pomegranate': { count:[282,'رمانة|رمانات','قطرها 10 سم','pomegranate','4 in'], cup:[174,'حبوب','arils'], prefer:'cup' },
    'ginger':      { count:[2.2,'شريحة|شرائح','قطرها 2.5 سم','slice','1 in'] },
    'garlic':      { count:[3,'فص|فصوص','متوسط','clove',''] },
    'cucumber':    { count:[301,'خيارة|خيارات','طولها 21 سم','cucumber','8.25 in'] },
    'celery':      { count:[40,'عود|أعواد','طوله 19 سم','stalk','7.5 in'] },
    'tomato':      { count:[123,'طماطة|حبات طماطم','قطرها 6.6 سم','tomato','2.6 in'] },
    'gold-kiwi':   { count:[81,'كيوية|حبات كيوي','ذهبية','fruit','gold'] },
    'spinach':     { count:[10,'ورقة|أوراق','','leaf',''], cup:[30,'أوراق غير مضغوطة','leaves'] },
    'kale':        { cup:[16,'قطع 2.5 سم غير مضغوطة','1 in pieces, loosely packed'] },
    'parsley':     { cup:[60,'مفروم','chopped'] },
    'cabbage':     { count:[23,'ورقة|أوراق','متوسطة','leaf','medium'], cup:[89,'مفروم','chopped'] },
    'melon':       { cup:[160,'مكعبات','cubes'] },
    'strawberry':  { count:[12,'حبة|حبات','قطرها 3.2 سم','berry','1.25 in'], cup:[144,'حبات كاملة','whole'] }
  };
  const NONE = { 'turmeric':['ما فيه وزن معياري منشور للكركم الطازج، فيُوزن بالميزان فقط.','No published household measure for fresh turmeric; weigh it.'] };
  const FR = [[0,''],[.25,'¼'],[.5,'½'],[.75,'¾'],[1,'']];
  const fmtQ = v => { const w = Math.floor(v), f = v - w; const [q, g] = FR.reduce((b, x) => Math.abs(x[0] - f) < Math.abs(b[0] - f) ? x : b); const W = w + (q === 1 ? 1 : 0); return (W ? String(W) : '') + g || '¼'; };
  const fmtU = v => { const r = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; return String(r); };
  function measures(slug, n, u) {
    const out = [];
    if (u === 'ml') {
      out.push({ k:'cup', ic:'cup', t:T('كوب','Cup'), v:`${fmtU(n)} ${T('مل','ml')}`, s: n >= 60 ? `${fmtQ(n / 250)} ${T('كوب 250 مل','× 250 ml cup')}` : '' });
      if (n < 60) out.push(spoons(n));
      return out;
    }
    out.push({ k:'scale', ic:'scale', t:T('ميزان','Scale'), v:`${fmtU(n)} ${T('غرام','g')}`, s:T('المرجع الأدق','Most exact') });
    const m = M[slug];
    if (m && m.count) out.push({ k:'count', ic:'count', t:T('عدد','Count'), v:(c => `≈ ${fmtQ(c)} ${T(noun(m.count[1], c), m.count[3])}`)(n / m.count[0]), s:T(m.count[2], m.count[4]) });
    if (m && m.cup) { const ml = n / m.cup[0] * USCUP; out.push({ k:'cup', ic:'cup', t:T('كوب','Cup'), v:`≈ ${fmtU(Math.round(ml / 5) * 5)} ${T('مل','ml')}`, s:T(m.cup[1], m.cup[2]) }); if (ml < 60) out.push(spoons(ml)); }
    return out;
  }
  const noun = (f, v) => { const [one, many] = f.split('|'); const r = Math.round(v * 4) / 4; return r >= 2 && r < 11 ? (many || one) : one; };
  function spoons(ml) {
    const tb = Math.floor(ml / 15 + 1e-6), ts = Math.round((ml - tb * 15) / 5 * 4) / 4;
    const parts = []; if (tb) parts.push(`${tb} ${T('كبيرة','tbsp')}`); if (ts) parts.push(`${fmtQ(ts)} ${T('صغيرة','tsp')}`);
    return { k:'spoon', ic:'spoon', t:T('ملعقة','Spoon'), v: parts.join(' + ') || `${fmtQ(ml / 5)} ${T('صغيرة','tsp')}`, s:T('15 مل و5 مل','15 ml & 5 ml') };
  }
  const hint = (slug, n, u) => { const l = measures(slug, n, u).filter(x => x.k !== 'scale'); const pf = M[slug] && M[slug].prefer; const h = (pf && l.find(x => x.k === pf)) || l[0]; return h ? h.v : ''; };
  const fresh = (slug, n) => (window.MJ_SHOP && window.MJ_SHOP.need && slug) ? window.MJ_SHOP.need({ slug, n, u: 'ml' }) : null;
  const amtHTML = (n, u, slug) => {
    const head = `<span class="jpAmt" data-n="${n}" data-u="${u}" data-slug="${slug || ''}" role="button" tabindex="0" aria-expanded="false" title="${T('المكاييل','Measures')}">`;
    const f = u === 'ml' ? fresh(slug, n) : null;
    if (f) return head + (f.pcs ? `<b>${f.pcs}</b><small>${T(f.noun, '')}</small><i>≈ ${Math.round(f.g)} ${T('غ','g')} · ${T('يطلع','gives')} ${fmtU(n)} ${T('مل','ml')}</i>` : `<b>${Math.ceil(f.g)}</b><small>${T('غرام','g')}</small><i>${T('يطلع','gives')} ${fmtU(n)} ${T('مل','ml')}</i>`) + '</span>';
    const h = u === 'g' ? hint(slug, n, u) : ''; return head + `<b>${fmtU(n)}</b><small>${unitWord(u)}</small>${h ? `<i>${h}</i>` : ''}</span>`; };
  function drawer(slug, n, u, name) {
    const list = measures(slug, n, u), none = NONE[slug];
    const f = u === 'ml' ? fresh(slug, n) : null;
    if (f) list.unshift({ k:'scale', ic:'scale', t:T('طازج','Fresh'), v: f.pcs ? `${f.pcs} ${T(f.noun,'')} · ${Math.round(f.g)} ${T('غ','g')}` : `${Math.ceil(f.g)} ${T('غرام','g')}`, s: f.basis });
    return `<div class="jpMeas" role="region" aria-label="${T('مكاييل','Measures')} ${esc(name)}"><div class="jpMeasGrid">${list.map(x => `<div class="jpMeasCard${x.k === 'scale' ? ' ref' : ''}"><span class="ic">${svg(x.ic,20)}</span><small>${x.t}</small><b>${x.v}</b>${x.s ? `<em>${x.s}</em>` : ''}</div>`).join('')}</div>${none ? `<p class="jpMeasNote">${svg('info',14)} ${L(none)}</p>` : ''}${u === 'g' && !none ? `<p class="jpMeasNote">${svg('info',14)} ${T('الأوزان المعيارية للجزء المأكول من','Standard edible-portion weights from')} <a href="${SRC}" target="_blank" rel="noopener">${T('قاعدة بيانات الأغذية — وزارة الزراعة الأمريكية','USDA FoodData Central (SR28)')}</a>${M[slug] ? '' : T(' · ما نشرت مكيالاً لهذا المكوّن',' · no household measure published for this item')}</p>` : ''}</div>`;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('.jpAmt') || e.target.closest('.jpMeasBtn')?.closest('.jpAmtCell')?.querySelector('.jpAmt'); if (!a || document.documentElement.classList.contains('mjNotesOn')) return;
    const row = a.closest('.iceIngredientRow, .jpShopRow'); if (!row) return;
    const next = row.nextElementSibling;
    if (next && next.classList.contains('jpMeas')) { next.remove(); a.setAttribute('aria-expanded','false'); return; }
    document.querySelectorAll('.jpMeas').forEach(x => x.remove()); document.querySelectorAll('.jpAmt[aria-expanded="true"]').forEach(x => x.setAttribute('aria-expanded','false'));
    row.insertAdjacentHTML('afterend', drawer(a.dataset.slug, Number(a.dataset.n), a.dataset.u, row.querySelector('label, .nm')?.textContent || ''));
    a.setAttribute('aria-expanded','true');
    if (row.classList.contains('jpShopRow')) e.preventDefault();
  });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('jpAmt')) { e.preventDefault(); e.target.click(); } });

  /* Prep details read only from the recipe's own name and steps — never added. */
  const FAMILY = { 'green-apple':['تفاح'], 'red-apple':['تفاح'], 'pomegranate':['رمان'], 'gold-kiwi':['كيوي'], 'golden-beet':['شمندر'], 'beet':['شمندر'], 'kale':['كرنب'], 'lemon':['ليمون','حمضيات'], 'lime':['ليم','حمضيات'], 'orange':['برتقال','حمضيات'], 'carrot':['جزر'], 'ginger':['زنجبيل'], 'turmeric':['كركم'], 'garlic':['ثوم'], 'cucumber':['خيار'], 'parsley':['بقدونس'], 'celery':['كرفس'], 'spinach':['سبانخ'], 'melon':['شمام'], 'tomato':['طماطم'], 'cabbage':['ملفوف'], 'red-cabbage':['ملفوف'], 'pineapple':['أناناس'], 'watermelon':['رقي'], 'mint':['نعناع'], 'strawberry':['فراولة'], 'daikon':['فجل'], 'parsnip':['جزر أبيض'] };
  const bare = t => String(t || '').replace(/[\u064B-\u0652\u0640]/g, '');
  const TAGS = { wash:['غسل','Wash'], peel:['تقشير','Peel'], whole:['بقشره','Skin on'], trim:['إزالة','Trim'], cut:['تقطيع','Cut'], arils:['حبوب','Arils'] };
  function prepTags(r) {
    const ings = r.ingredients.map(i => { const slug = iconFor(i[0][0]); return { slug, name: i[0][0], keys: FAMILY[slug] || [], tags: new Set(/مقشر/.test(bare(i[0][0])) ? ['peel'] : []) }; });
    const has = (cl, k) => new RegExp('(^|[\\sو])(ب|ل)?(ال)?' + k + '(?=$|[\\s.،؛:]|ه|ها)').test(cl);
    (r.steps || []).forEach(st => {
      let prev = [];
      bare(st[0] || st).split(/[.،؛]|\s+(?=و(?:اغسل|قش|قط|أزل|افصل))/).forEach(raw => {
        const cl = raw.trim().replace(/^و/, ''); if (!cl) return;
        let who = ings.filter(x => x.keys.some(k => has(cl, k)));
        if (/^اغسل\s+(ال)?مكونات/.test(cl)) who = ings;
        if (!who.length) who = prev;
        const v = [];
        if (/^اغسل/.test(cl)) v.push('wash');
        if (/كما هو|بقشره/.test(cl)) v.push('whole');
        else if (/^قشر/.test(cl)) v.push('peel');
        if (/^أزل/.test(cl)) v.push('trim');
        if (/^قطع/.test(cl) || /\sوقطع/.test(' ' + cl)) v.push('cut');
        if (/^افصل حبوب/.test(cl)) v.push('arils');
        who.forEach(x => v.forEach(t => x.tags.add(t)));
        ings.forEach(x => x.keys.forEach(k => { if (new RegExp('(ال)?' + k + '\\s+المقشر').test(cl)) x.tags.add('peel'); }));
        if (/^(اغسل|قشر|أزل|قطع|افصل|استخدم)/.test(cl) || who.length) prev = who;
      });
    });
    return ings.map(x => ['wash','peel','whole','trim','cut','arils'].filter(t => x.tags.has(t) && !(t === 'peel' && x.tags.has('whole')) && !(t === 'arils' && /حبوب/.test(x.name))));
  }

  let guests = 1;
  const mineKey = id => 'mj-juice-mine-' + id;

  function enhanceIngredients(r) {
    const rows = [...document.querySelectorAll('.iceIngredients .iceIngredientRow')];
    const mine = read(mineKey(r.id), null);
    const tags = prepTags(r);
    document.querySelectorAll('.jpMeas').forEach(x => x.remove());
    rows.forEach((row, j) => {
      const label = row.querySelector('label'), b = row.querySelector('b');
      const nameAr = (r.ingredients[j] && r.ingredients[j][0][0]) || label.textContent;
      const ic = iconFor(nameAr);
      if (ic && !row.querySelector('.jpIcon')) label.insertAdjacentHTML('afterbegin', `<span class="jpIcon" aria-hidden="true"><span style="background-image:url(${ROOT}${ic}.webp)"></span></span>`);
      if (!row.querySelector('.jpName')) {
        const txt = [...label.childNodes].filter(n => (n.nodeType === 3 && n.textContent.trim()) || (n.nodeType === 1 && n.tagName === 'SPAN' && !n.className));
        const nm = document.createElement('span'); nm.className = 'jpName'; label.appendChild(nm);
        txt.forEach(n => { const t = document.createElement('span'); t.className = 'jpNameT'; t.textContent = n.textContent.trim().replace(/^عصير\s+/, '').replace(/\s+juice$/i, ''); n.remove(); nm.appendChild(t); });
        if (tags[j] && tags[j].length) nm.insertAdjacentHTML('beforeend', `<span class="jpPrep">${tags[j].map(t => `<span>${svg(t,13)}${L(TAGS[t])}</span>`).join('')}</span>`);
      }
      const nm = row.querySelector('.jpName');
      nm.querySelector('.jpSub')?.remove();
      const miss = mine && mine.missing && mine.missing[j], sub = mine && mine.subs && mine.subs[j], other = mine && mine.other && mine.other[j];
      row.classList.toggle('jpIsMissing', !!miss && !sub);
      row.classList.toggle('jpIsSub', !!sub);
      if (sub) nm.insertAdjacentHTML('beforeend', `<span class="jpSub">${svg('swap',13)}${T('بديل: ','Swap: ')}${esc(L(sub.name))}</span>`);
      else if (miss) nm.insertAdjacentHTML('beforeend', `<span class="jpSub off">${svg('miss',13)}${other ? esc(other) : (mine.cover && mine.cover[j]) ? T('معوّض','Covered') : T('بدون تعويض','Left out')}</span>`);
      if (!b) return;
      if (!b.dataset.base) b.dataset.base = b.textContent;
      const a = parseAmt(b.dataset.base);
      if (!a) return;
      const own = mine && mine.amounts && mine.amounts[j] != null ? mine.amounts[j] : null;
      const shown = miss && !sub ? 0 : (own ?? a.n);
      b.innerHTML = `<span class="jpTop">${shown !== a.n ? `<s class="jpWas">${fmtN(a.n * guests)}</s>` : ''}${amtHTML(shown * guests, a.u, sub ? sub.slug : ic)}</span><span class="jpActs"><button type="button" class="jpActBtn jpMeasBtn">${svg('measure',13)}<span>${T('مكيال','Measure')}</span></button><button type="button" class="jpActBtn jpMissBtn${miss ? ' on' : ''}" data-miss="${j}">${svg('miss',13)}<span>${T('ما عندي','Missing')}</span></button><button type="button" class="jpActBtn jpBuyBtn${inShop(r, j) ? ' on' : ''}" data-buy="${j}" aria-pressed="${inShop(r, j)}">${svg(inShop(r, j) ? 'check' : 'cart',13)}<span>${inShop(r, j) ? T('بالتسوق','In list') : T('تسوق','Shop')}</span></button></span>`;
      b.classList.add('jpAmtCell');
    });
    current = r;
  }

  const inShop = (r, j) => !!(read(shopKey, { extra: {} }).extra || {})[r.id + ':' + j];
  document.addEventListener('click', e => {
    const bb = e.target.closest('.jpBuyBtn'); if (!bb || !current || document.documentElement.classList.contains('mjNotesOn')) return;
    e.preventDefault();
    const j = Number(bb.dataset.buy), st = swapState(current)[j]; if (!st) return;
    const shop = read(shopKey, { items: {}, done: {}, extra: {} }); shop.extra = shop.extra || {};
    const k = current.id + ':' + j;
    if (shop.extra[k]) delete shop.extra[k]; else shop.extra[k] = { name: st.name, n: st.n * guests, u: st.u, ar: st.name[0], from: current.title, buy: true };
    write(shopKey, shop); window.dispatchEvent(new Event('mj-shop-change')); enhanceIngredients(current);
  });
  /* «ما عندي»: a missing ingredient is covered by a same-family / same-role swap (labelled as a suggestion, never as the
     source), by raising one ingredient that is there, or by spreading its amount over all of them in the same ratio.
     The choice is saved in «نسختي» beside the original, and the missing item is added to the shopping list. */
  let current = null;
  const SUBS = {
    'lemon':[['lime','نفس الفصيلة · حمضيات حامضة','Same family · sour citrus']], 'lime':[['lemon','نفس الفصيلة · حمضيات حامضة','Same family · sour citrus']],
    'green-apple':[['red-apple','نفس الفاكهة · أحلى وأقل حموضة','Same fruit · sweeter, less tart']], 'red-apple':[['green-apple','نفس الفاكهة · أحمض','Same fruit · more tart']],
    'ginger':[['turmeric','نفس الفصيلة الزنجبيلية · أهدأ حرارة','Ginger family · milder heat']], 'turmeric':[['ginger','نفس الفصيلة الزنجبيلية · أقوى حرارة','Ginger family · more heat']],
    'spinach':[['kale','نفس الدور · ورقيات','Same role · leafy greens'],['beet-greens','نفس الدور · ورقيات','Same role · leafy greens']],
    'kale':[['spinach','نفس الدور · ورقيات أنعم','Same role · milder greens'],['cabbage','نفس الفصيلة الصليبية','Same brassica family']],
    'beet-greens':[['spinach','نفس الدور · ورقيات','Same role · leafy greens'],['kale','نفس الدور · ورقيات','Same role · leafy greens']],
    'beet':[['golden-beet','نفس النبتة · لون ذهبي','Same plant · golden colour']], 'golden-beet':[['beet','نفس النبتة · لون أحمر','Same plant · red colour']],
    'carrot':[['parsnip','نفس الفصيلة الخيمية · أحلى','Same family · sweeter']], 'parsnip':[['carrot','نفس الفصيلة الخيمية','Same family']],
    'cabbage':[['red-cabbage','نفس النبتة','Same plant'],['kale','نفس الفصيلة الصليبية','Same brassica family']], 'red-cabbage':[['cabbage','نفس النبتة · لون أفتح','Same plant · paler']],
    'kiwi':[['gold-kiwi','نفس الفاكهة · أحلى','Same fruit · sweeter']], 'gold-kiwi':[['kiwi','نفس الفاكهة · أحمض','Same fruit · more tart']],
    'melon':[['watermelon','نفس الفصيلة القرعية','Same gourd family']], 'watermelon':[['melon','نفس الفصيلة القرعية','Same gourd family']],
    'celery':[['cucumber','نفس الدور · خضار مائي خفيف','Same role · light watery green']], 'cucumber':[['celery','نفس الدور · خضار مائي خفيف','Same role · light watery green']],
    'parsley':[['celery','نفس الفصيلة الخيمية','Same family']]
  };
  const NAMES = { 'lime':['ليم','Lime'], 'lemon':['ليمون','Lemon'], 'green-apple':['تفاح أخضر','Green apple'], 'red-apple':['تفاح أحمر','Red apple'], 'ginger':['زنجبيل','Ginger'], 'turmeric':['كركم','Turmeric'], 'spinach':['سبانخ','Spinach'], 'kale':['كرنب أجعد','Kale'], 'beet-greens':['أوراق شمندر','Beet greens'], 'beet':['شمندر','Beet'], 'golden-beet':['شمندر ذهبي','Golden beet'], 'carrot':['جزر','Carrot'], 'parsnip':['جزر أبيض','Parsnip'], 'cabbage':['ملفوف','Cabbage'], 'red-cabbage':['ملفوف أحمر','Red cabbage'], 'kiwi':['كيوي','Kiwi'], 'gold-kiwi':['كيوي ذهبي','Gold kiwi'], 'melon':['شمام','Melon'], 'watermelon':['رقي','Watermelon'], 'celery':['كرفس','Celery'], 'cucumber':['خيار','Cucumber'] };
  const ROLE = s => ({ 'spirulina':'addon','salt':'addon','lemon':'sour','lime':'sour','ginger':'heat','turmeric':'heat','garlic':'heat','spinach':'green','kale':'green','beet-greens':'green','parsley':'green','celery':'green','cucumber':'green','mint':'green' })[s] || 'base';
  function swapState(r) {
    const rows = [...document.querySelectorAll('.iceIngredients .iceIngredientRow')];
    return rows.map((row, j) => { const b = row.querySelector('b'); const a = b && parseAmt(b.dataset.base || b.textContent); const nameAr = (r.ingredients[j] && r.ingredients[j][0][0]) || ''; return a ? { j, n: a.n, u: a.u, slug: iconFor(nameAr), name: r.ingredients[j] ? r.ingredients[j][0] : [nameAr, nameAr] } : null; });
  }
  function swapDrawer(r, j) {
    const st = swapState(r), me = st[j]; if (!me) return '';
    const saved = read(mineKey(r.id), { stars: 0, amounts: {}, note: '', date: '' });
    const live = st.filter(x => x && x.j !== j && x.u === me.u && !(saved.missing && saved.missing[x.j] && !(saved.subs && saved.subs[x.j])));
    const cur = x => saved.amounts && saved.amounts[x.j] != null ? saved.amounts[x.j] : x.n;
    const role = ROLE(me.slug);
    const target = live.filter(x => ROLE(x.slug) === role).sort((a, b) => cur(b) - cur(a))[0] || live.slice().sort((a, b) => cur(b) - cur(a))[0];
    const total = live.reduce((t, x) => t + cur(x), 0);
    const u = unitWord(me.u), opts = [];
    (SUBS[me.slug] || []).forEach(([to, ar, en]) => opts.push({ k:'sub', to, ic:'swap', t:T('بديل · اقتراح','Swap · suggestion'), v:`${L(NAMES[to])} ${fmtU(me.n)} ${u}`, w:T(ar + ' · بنفس الكمية', en + ' · same amount') }));
    if (role === 'addon') opts.push({ k:'skip', ic:'miss', t:T('شيلها بدون تعويض','Leave it out'), v:T('الكمية ما تتغير','Volume unchanged'), w:T('إضافة صغيرة للون والتغذية، غيابها ما يأثر على كمية العصير','A small add-in for colour and nutrition; leaving it out does not change the volume') });
    if (target && role !== 'addon') opts.push({ k:'inc', to: target.j, ic:'up', t:T('زيادة مكوّن موجود','Raise one you have'), v:`${L(target.name)} ${fmtU(cur(target))} ← ${fmtU(cur(target) + me.n)} ${u}`, w:T(ROLE(target.slug) === role ? 'نفس دوره في الوصفة · الكمية تبقى كما هي' : 'أكبر مكوّن بالوصفة · الكمية تبقى كما هي', ROLE(target.slug) === role ? 'Same role · total unchanged' : 'Largest ingredient · total unchanged') });
    if (live.length > 1 && role !== 'addon') opts.push({ k:'spread', ic:'spread', t:T('توزيع على الكل بنفس النسبة','Spread over all, same ratio'), v:`+${fmtU(me.n)} ${u} ${T('موزّعة','spread')}`, w:T('الطعم يبقى متوازن بدون ما يطغى مكوّن','Keeps the balance; nothing dominates') });
    const isSet = saved.missing && saved.missing[j];
    const roleWord = { addon:['إضافة لون وتغذية','colour & nutrition add-in'], sour:['الحموضة','acidity'], heat:['الحرارة','heat'], green:['خضار وورقيات','greens'], base:['أساس العصير وحلاوته','body & sweetness'] }[role];
    return `<div class="jpMeas jpSwap" data-for="${j}"><div class="jpSwapHead">${svg('miss',16)}<b>${T('ما عندي','Missing')} «${esc(L(me.name))}» · ${fmtU(me.n)} ${u}</b></div>
      <p class="jpSwapWhy">${T('السبب: دوره في الوصفة','Reason: its role is')} <b>${L(roleWord)}</b>. ${T('اختر طريقة التعويض:','Pick how to cover it:')}</p>
      <div class="jpSwapList">${opts.map((o, i) => `<button type="button" class="jpSwapOpt${i === 0 ? ' first' : ''}" data-sw="${o.k}" data-to="${o.to ?? ''}"><span class="ic">${svg(o.ic,18)}</span><small>${o.t}</small><b>${o.v}</b><em>${o.w}</em></button>`).join('')}
      <div class="jpSwapOpt other"><span class="ic">${svg('edit',18)}</span><small>${T('حل آخر','Other')}</small><input type="text" data-other placeholder="${T('اكتب حلك هنا','Write your own')}" value="${esc((saved.other && saved.other[j]) || '')}"><button type="button" data-sw="other">${T('حفظ','Save')}</button></div></div>
      ${isSet ? `<button type="button" class="jpSwapUndo" data-sw="undo">${svg('prev',15)}${T('عندي · رجّع الأصلي','I have it · restore')}</button>` : ''}
      <p class="jpMeasNote">${svg('info',14)} ${T('البدائل اقتراح من نفس الفصيلة أو الدور، مو من مصدر الوصفة. ينحفظ اختيارك في «نسختي» والأصلية ما تتغير، والناقص ينضاف لقائمة التسوق.','Swaps are suggestions by family or role, not from the source. Saved in My version; the original stays; the missing item goes to the shopping list.')}</p></div>`;
  }
  function applySwap(r, j, kind, to, text) {
    const st = swapState(r), me = st[j];
    const saved = read(mineKey(r.id), { stars: 0, amounts: {}, note: '', date: '' });
    saved.amounts = saved.amounts || {}; saved.missing = saved.missing || {}; saved.subs = saved.subs || {}; saved.other = saved.other || {}; saved.cover = saved.cover || {};
    /* undo any earlier cover for this ingredient first */
    const prev = saved.cover[j];
    if (prev) Object.entries(prev).forEach(([k, add]) => { if (saved.amounts[k] != null) { saved.amounts[k] = Math.round((saved.amounts[k] - add) * 10) / 10; if (st[k] && Math.abs(saved.amounts[k] - st[k].n) < .05) delete saved.amounts[k]; } });
    delete saved.cover[j]; delete saved.subs[j]; delete saved.missing[j];
    const shop = read(shopKey, { items: {}, done: {}, extra: {} }); shop.extra = shop.extra || {};
    const exKey = r.id + ':' + j;
    if (kind === 'undo') { delete saved.other[j]; delete shop.extra[exKey]; }
    else {
      saved.missing[j] = true;
      shop.extra[exKey] = { name: me.name, n: me.n, u: me.u, ar: me.name[0], from: r.title };
      const cur = x => saved.amounts[x.j] != null ? saved.amounts[x.j] : x.n;
      const cover = {};
      if (kind === 'sub') saved.subs[j] = { slug: to, name: NAMES[to] };
      if (kind === 'inc') { const t = st[Number(to)]; cover[t.j] = me.n; }
      if (kind === 'spread') { const live = st.filter(x => x && x.j !== j && x.u === me.u && !saved.missing[x.j]); const tot = live.reduce((s, x) => s + cur(x), 0); live.forEach(x => { cover[x.j] = Math.round(cur(x) / tot * me.n * 10) / 10; }); }
      if (kind === 'other') saved.other[j] = text;
      Object.entries(cover).forEach(([k, add]) => { saved.amounts[k] = Math.round((cur(st[k]) + add) * 10) / 10; });
      if (Object.keys(cover).length) saved.cover[j] = cover;
    }
    saved.date = new Date().toLocaleDateString(isAr() ? 'ar-KW-u-nu-latn' : 'en-GB');
    write(mineKey(r.id), saved); write(shopKey, shop); window.dispatchEvent(new Event('mj-shop-change'));
    enhanceIngredients(r);
  }
  document.addEventListener('click', e => {
    if (document.documentElement.classList.contains('mjNotesOn') || !current) return;
    const mb = e.target.closest('.jpMissBtn');
    if (mb) {
      e.preventDefault(); const row = mb.closest('.iceIngredientRow'); const j = Number(mb.dataset.miss);
      const open = row.nextElementSibling && row.nextElementSibling.matches('.jpSwap');
      document.querySelectorAll('.jpMeas').forEach(x => x.remove());
      if (!open) row.insertAdjacentHTML('afterend', swapDrawer(current, j));
      return;
    }
    const sw = e.target.closest('[data-sw]');
    if (sw) {
      const box = sw.closest('.jpSwap'); const j = Number(box.dataset.for);
      const text = box.querySelector('[data-other]')?.value.trim();
      if (sw.dataset.sw === 'other' && !text) { box.querySelector('[data-other]').focus(); return; }
      applySwap(current, j, sw.dataset.sw, sw.dataset.to, text);
    }
  });

  const recipeItems = r => r.ingredients.map(i => ({ slug: iconFor(i[0][0]), name: L(i[0]).replace(/^عصير\s+/, '').replace(/\s*juice$/i, '') })).filter(x => x.slug && !['salt','spirulina'].includes(x.slug));
  function recipeLayer(r) {
    const box = document.querySelector('.iceIngredients'); if (!box || document.querySelector('.jpLayer')) return;
    box.insertAdjacentHTML('afterend', layerBlock(recipeItems(r)));
  }
  /* Method as a checklist. Source steps are kept word for word, except clauses that set a loading order
     (hopper / start with hard pieces / alternate / between pieces): those are replaced by the machine card's order. */
  const LOADRX = /القادوس|ابدأ بالأجزاء|بين قطع|بالتناوب|hopper|alternat|hard pieces|between the/i;
  const PHASES = { prep:['تجهيز','Prep','peel'], load:['تعبئة','Load','layers'], juice:['عصر','Juice','drop'], serve:['تقديم','Serve','glass'] };
  function methodSteps(r) {
    const src = (r.steps || []).map(s => L(s));
    const by = [[], [], [], []]; recipeItems(r).forEach(x => { const l = LAYER_OF[x.slug]; if (l) by[l - 1].push(x); });
    const layers = by.map((xs, i) => xs.length ? { kind:'load', i, items: xs } : null).filter(Boolean);
    layers.forEach((l, k) => { l.pos = layers.length === 1 ? 'one' : k === 0 ? 'first' : k === layers.length - 1 ? 'last' : 'mid'; });
    const out = []; let done = false;
    const ins = () => { if (!done) { layers.forEach(l => out.push(l)); done = true; } };
    src.forEach(t => {
      const parts = t.split(/(?<=[.،؛])\s+/);
      const keep = parts.filter(x => !LOADRX.test(x));
      const had = keep.length !== parts.length;
      if (had || /^اعصر|^juice/i.test(t.trim())) ins();
      const rest = keep.join(' ').trim().replace(/^و/, '').replace(/^ثم\s+/, '').replace(/[،,]\s*$/, '.');
      if (rest) out.push({ kind:'src', text: rest, phase: !done ? 'prep' : /قدّ?م|بارد|serve|chill/i.test(rest) ? 'serve' : 'juice' });
    });
    ins();
    return out;
  }
  const doneKey = id => 'mj-juice-done-' + id;
  function stepHTML(st, k, on) {
    const ph = PHASES[st.kind === 'load' ? 'load' : st.phase];
    const body = st.kind === 'load'
      ? `<b>${(n => T({ one:`حط ${n}`, first:`ابدأ ب${n}`, mid:`بعدها ${n}`, last:`آخر شي ${n}` }[st.pos], { one:'Load the ', first:'Start with the ', mid:'Then the ', last:'Finish with the ' }[st.pos] + LAYERS[st.i][1].toLowerCase()))(['الورقيات','الطري','النص قاسي','القاسي'][st.i])}<span class="jpLay">${T('طبقة','Layer')} 0${st.i + 1}</span></b><span class="jpChips">${st.items.map(x => `<span><span class="jpIcon sm"><span style="background-image:url(${ROOT}${x.slug}.webp)"></span></span>${esc(x.name)}</span>`).join('')}</span>`
      : `<p>${esc(st.text)}</p>`;
    return `<li class="jpChk${on ? ' done' : ''}"><button type="button" class="jpTick" data-step="${k}" aria-pressed="${on}" aria-label="${T('تم','Done')}">${svg('check',15)}</button><div><span class="jpPh">${svg(ph[2],13)}${T(ph[0], ph[1])}</span>${body}</div></li>`;
  }
  function method(r) {
    const sec = document.querySelector('.iceMethod'); if (!sec || sec.querySelector('.jpMethod')) return;
    const steps = methodSteps(r);
    const ol = sec.querySelector('ol'); if (ol) ol.hidden = true;
    const h = sec.querySelector('h2');
    if (h && !sec.querySelector('.jpMethodHead')) { const w = document.createElement('div'); w.className = 'jpMethodHead'; h.replaceWith(w); w.appendChild(h); w.insertAdjacentHTML('beforeend', `<button type="button" class="jpLayerCard" data-guide><img src="${GUIDE}" alt="" width="24" height="32" loading="lazy"><span>${T('دليل الماكينة','Guide')}</span></button>`); }
    const box = document.createElement('div'); box.className = 'jpMethod';
    (ol || h).insertAdjacentElement('afterend', box);
    const draw = () => {
      const d = read(doneKey(r.id), {}); const n = steps.filter((_, k) => d[k]).length;
      box.innerHTML = steps.length ? `<div class="jpProg"><span><i style="width:${Math.round(n / steps.length * 100)}%"></i></span><small>${T(`${n} من ${steps.length}`, `${n} of ${steps.length}`)}</small>${n ? `<button type="button" data-reset>${svg('prev',13)}${T('من جديد','Reset')}</button>` : ''}</div><ol class="jpChecks">${steps.map((st, k) => stepHTML(st, k, d[k])).join('')}</ol>` +
        (!(r.steps || []).length ? `<p class="jpMeasNote">${svg('info',13)} ${esc(L(r.methodNote || ['المصدر ما نشر خطوات تحضير، فالخطوات هنا ترتيب التعبئة بس.','The source publishes no method; only the loading order is shown.']))}</p>` : '') +
        `<p class="jpMeasNote">${svg('info',13)} ${T('خطوات المصدر كما هي، وترتيب التعبئة من دليل الماكينة. لا تتعدّى خط التعبئة.','Source steps as written; loading order from the machine card. Stay below the fill line.')}</p>` : '';
      box.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { const d2 = read(doneKey(r.id), {}); const k = b.dataset.step; d2[k] ? delete d2[k] : d2[k] = 1; write(doneKey(r.id), d2); draw(); });
      const rs = box.querySelector('[data-reset]'); if (rs) rs.onclick = () => { write(doneKey(r.id), {}); draw(); };
    };
    draw();
    box.redraw = draw;
  }
  function toolbar(r) {
    const h1 = document.querySelector('.iceDetailMain h1') || document.querySelector('.iceDetail h1');
    if (!h1 || document.querySelector('.jpTools')) return;
    const items = [['prep','play',T('تحضير','Prep')],['mine','edit',T('نسختي','Mine')]];
    /* the page's own Save / Copy / Print join the same row, same style; the originals stay in the page, hidden, and do the work */
    const base = [['juiceSave','heart',T('حفظ','Save')],['iceCopy','copy',T('نسخ','Copy')],['icePrint','print',T('طباعة','Print')]].filter(([id]) => document.getElementById(id));
    h1.insertAdjacentHTML('afterend', `<div class="jpTools" role="group" aria-label="${T('أدوات الوصفة','Recipe tools')}" style="--n:${items.length + base.length}">${items.map(([k,i,t]) => `<button type="button" data-jp="${k}">${svg(i,21)}<span>${t}</span></button>`).join('')}${base.map(([id,i,t]) => `<button type="button" data-proxy="${id}">${svg(i,21)}<span>${t}</span></button>`).join('')}</div><div class="jpPanel" id="jpPanel" hidden></div>`);
    document.querySelectorAll('[data-jp]').forEach(btn => btn.onclick = () => open(btn.dataset.jp, r, btn));
    const acts = document.querySelector('.iceRecipeActions'); if (acts) acts.classList.add('jpMoved');
    const sync = () => { const sv = document.getElementById('juiceSave'), pb = document.querySelector('[data-proxy="juiceSave"]'); if (sv && pb) { const on = /♥|محفوظ|saved/i.test(sv.textContent); pb.classList.toggle('on', on); pb.querySelector('span').textContent = on ? T('محفوظ','Saved') : T('حفظ','Save'); } };
    document.querySelectorAll('[data-proxy]').forEach(b => b.onclick = () => { const o = document.getElementById(b.dataset.proxy); if (!o) return; o.click(); setTimeout(sync, 60); if (b.dataset.proxy === 'iceCopy') { const l = b.querySelector('span'); l.textContent = T('تم النسخ','Copied'); setTimeout(() => l.textContent = T('نسخ','Copy'), 1500); } });
    sync();
    guestsBar(r);
  }

  /* Glasses: a stepper on the ingredients header; every amount changes in place */
  function guestsBar(r) {
    const head = document.querySelector('.iceIngredientsHead'); if (!head || head.querySelector('.jpGuests')) return;
    head.insertAdjacentHTML('beforeend', `<div class="jpGuests" role="group" aria-label="${T('عدد الأكواب','Glasses')}"><button type="button" data-g="-1" aria-label="${T('أقل','Fewer')}">${svg('minus',16)}</button><output><b>${guests}</b><small>${T('كوب','glass')}</small></output><button type="button" data-g="1" aria-label="${T('أكثر','More')}">${svg('plus',16)}</button></div>`);
    head.querySelectorAll('.jpGuests [data-g]').forEach(b => b.onclick = () => { guests = Math.min(12, Math.max(1, guests + Number(b.dataset.g))); head.querySelector('.jpGuests b').textContent = guests; head.querySelector('.jpGuests small').textContent = guests === 1 ? T('كوب','glass') : guests <= 10 ? T('أكواب','glasses') : T('كوب','glasses'); enhanceIngredients(r); });
  }
  function panel(html, btn) {
    const p = document.getElementById('jpPanel');
    document.querySelectorAll('[data-jp]').forEach(b => b.classList.toggle('on', b === btn && p.hidden !== false || b === btn));
    p.innerHTML = html; p.hidden = false;
    p.querySelector('[data-jp-close]')?.addEventListener('click', () => { p.hidden = true; document.querySelectorAll('[data-jp]').forEach(b => b.classList.remove('on')); releaseWake(); });
    p.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return p;
  }
  const head = (title, sub) => `<div class="jpHead"><div><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div><button type="button" class="jpClose" data-jp-close aria-label="${T('إغلاق','Close')}">${svg('x',18)}</button></div>`;

  /* Prep mode: one source step at a time, large type, screen kept awake where the browser allows. */
  let wake = null;
  const holdWake = async () => { try { wake = await navigator.wakeLock?.request('screen') } catch {} };
  const releaseWake = () => { try { wake?.release() } catch {} wake = null; };
  function prep(r, btn) {
    const steps = methodSteps(r);
    if (!steps.length) {
      panel(head(T('وضع التحضير','Prep mode')) + `<p class="jpEmpty">${esc(L(r.methodNote || ['المصدر ما نشر خطوات تحضير لهذي الوصفة، فما نضيف خطوات من عندنا.','The source publishes no method for this recipe, so none is added.']))}</p>`, btn);
      return;
    }
    let i = 0; holdWake();
    const draw = () => {
      const st = steps[i];
      const p = panel(head(T('وضع التحضير','Prep mode'), `${svg('sun',14)} ${wake ? T('الشاشة تبقى مفتوحة','Screen stays on') : T('خطوة خطوة','Step by step')}`) +
        `<div class="jpBar">${steps.map((_, k) => `<span class="${k <= i ? 'on' : ''}"></span>`).join('')}</div><ol class="jpChecks big">${stepHTML(st, i, false).replace('<li class="jpChk', `<li data-n="${i + 1}" class="jpChk`)}</ol><small class="jpOf">${T(`الخطوة ${i + 1} من ${steps.length}`,`Step ${i + 1} of ${steps.length}`)}</small><div class="jpNav"><button type="button" data-k="-1" ${i === 0 ? 'disabled' : ''}>${svg('prev',17)}${T('السابقة','Previous')}</button><button type="button" class="pri" data-k="1">${i === steps.length - 1 ? T('تم','Done') : T('التالية','Next')}${svg('next',17)}</button></div>`, btn);
      const mark = () => { const d = read(doneKey(r.id), {}); d[i] = 1; write(doneKey(r.id), d); const m = document.querySelector('.jpMethod'); if (m && m.redraw) m.redraw(); };
      p.querySelectorAll('.jpTick').forEach(b => b.onclick = () => { mark(); if (i < steps.length - 1) { i++; draw(); } });
      p.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = Number(b.dataset.k); if (k > 0) mark(); if (i + k >= steps.length) { p.hidden = true; releaseWake(); btn.classList.remove('on'); return; } i = Math.max(0, i + k); draw(); });
    };
    draw();
  }

  /* Shopping list: chosen recipes × glasses, same ingredient summed in its unit. */
  const shopKey = 'mj-juice-shop';
  function baseAmounts(r) {
    const rows = [...document.querySelectorAll('.iceIngredients .iceIngredientRow > b')];
    return r.ingredients.map((ing, j) => {
      if (ing[1] != null) return { n: Number(ing[1]), u: /ml|مل/.test(ing[2]) ? 'ml' : 'g' };
      const b = rows[j]; const a = b && parseAmt(b.dataset.base || b.textContent); return a ? { n: a.n, u: a.u } : null;
    });
  }
  const amtKey = 'mj-juice-amounts';
  const cache = read(amtKey, {});
  function juiceTotals() {
    const list = read(shopKey, { items: {}, done: {}, extra: {} }), am = Object.assign(read(amtKey, {}), cache), totals = new Map();
    Object.entries(list.items).forEach(([id, cups]) => {
      const rec = D.recipes.find(x => x.id === id); const a0 = am[id]; if (!rec || !a0) return;
      rec.ingredients.forEach((ing, j) => { const a = a0[j]; if (!a) return; const name = L(ing[0]).replace(/^عصير\s+/, '').replace(/\s*juice$/i,''); const key = name + '|' + a.u; const t = totals.get(key) || { name, u: a.u, n: 0, ar: ing[0][0], from: [] }; t.n += a.n * cups; if (!t.from.includes(L(rec.title))) t.from.push(L(rec.title)); totals.set(key, t); });
    });
    Object.entries(list.extra || {}).forEach(([xk, x]) => { const name = L(x.name).replace(/^عصير\s+/, ''); const key = name + '|' + x.u; const t = totals.get(key); const fr = x.from ? L(x.from) : ''; const inList = list.items[xk.split(':')[0]]; if (t) { if (!x.buy) t.missing = true; if (!inList) t.n += x.n; if (fr && !t.from.includes(fr)) t.from.push(fr); } else totals.set(key, { name, u: x.u, n: x.n, ar: x.ar, missing: !x.buy, from: fr ? [fr] : [] }); });
    return [...totals.values()].map(t => Object.assign(t, { slug: iconFor(t.ar), key: t.name + t.u, done: !!(list.done || {})[t.name + t.u] }));
  }
  window.MJ_SHOP_SOURCES = Object.assign(window.MJ_SHOP_SOURCES || {}, { juice: { ar: 'المعصرة', en: 'Juice Press', items: juiceTotals, icon: ROOT } });
  function shop(r, btn) {
    cache[r.id] = baseAmounts(r); write(amtKey, Object.assign(read(amtKey, {}), { [r.id]: cache[r.id] })); window.dispatchEvent(new Event('mj-shop-change'));
    const list = read(shopKey, { items: {}, done: {} });
    if (!list.items[r.id]) list.items[r.id] = guests; write(shopKey, list);
    const draw = () => {
      const totals = new Map();
      Object.entries(list.items).forEach(([id, cups]) => {
        const rec = D.recipes.find(x => x.id === id); const am = cache[id]; if (!rec || !am) return;
        rec.ingredients.forEach((ing, j) => { const a = am[j]; if (!a) return; const name = L(ing[0]).replace(/^عصير\s+/, '').replace(/\s*juice$/i,''); const key = name + '|' + a.u; const t = totals.get(key) || { name, u: a.u, n: 0, ar: ing[0][0] }; t.n += a.n * cups; totals.set(key, t); });
      });
      Object.values(list.extra || {}).forEach(x => { const name = L(x.name).replace(/^عصير\s+/, ''); const key = name + '|' + x.u; const t = totals.get(key); if (t) t.missing = true; else totals.set(key, { name, u: x.u, n: x.n, ar: x.ar, missing: true }); });
      const recs = Object.entries(list.items).map(([id, c]) => { const rec = D.recipes.find(x => x.id === id); return rec ? `<span class="jpChip">${esc(L(rec.title))} × ${c}<button type="button" data-rm="${id}" aria-label="${T('إزالة','Remove')}">${svg('x',12)}</button></span>` : ''; }).join('');
      const rows = [...totals.values()].map(t => { const ic = iconFor(t.ar), k = t.name + t.u; return `<label class="jpShopRow"><input type="checkbox" data-done="${esc(k)}" ${list.done[k] ? 'checked' : ''}>${ic ? `<span class="jpIcon sm"><span style="background-image:url(${ROOT}${ic}.webp)"></span></span>` : ''}<span class="nm">${esc(t.name)}${t.missing ? `<em class="jpShopMiss">${T('ناقص عندي','Missing')}</em>` : ''}</span>${amtHTML(t.n, t.u, ic)}</label>`; }).join('');
      const p = panel(head(T('قائمة التسوق','Shopping list'), T('اختر الوصفات وعدد الأكواب','Pick recipes and glasses')) +
        `<div class="jpChips">${recs}</div><div class="jpShop">${rows || `<p class="jpEmpty">${T('ما فيه مقادير منشورة لهذي الوصفات.','No published amounts for these recipes.')}</p>`}</div><button type="button" class="jpOpenShop" data-hub>${svg('store',16)}<span>${T('الأماكن والأسعار والطلب في التسوق الشامل','Stores, prices and ordering in Shopping')}</span></button><div class="jpNav"><button type="button" data-clear>${T('مسح القائمة','Clear list')}</button><button type="button" class="pri" data-copy>${svg('copy',16)}${T('نسخ القائمة','Copy list')}</button></div>`, btn);
      const hub = p.querySelector('[data-hub]'); if (hub) hub.onclick = () => window.MJ_SHOP && window.MJ_SHOP.open();
      p.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { delete list.items[b.dataset.rm]; write(shopKey, list); window.dispatchEvent(new Event('mj-shop-change')); draw(); });
      p.querySelectorAll('[data-done]').forEach(c => c.onchange = () => { list.done[c.dataset.done] = c.checked; write(shopKey, list); });
      p.querySelector('[data-clear]').onclick = () => { list.items = {}; list.done = {}; list.extra = {}; write(shopKey, list); window.dispatchEvent(new Event('mj-shop-change')); draw(); };
      p.querySelector('[data-copy]').onclick = async e => { const txt = [...totals.values()].map(t => { const h = t.u === 'g' ? hint(iconFor(t.ar), t.n, t.u) : ''; return `${t.name}: ${fmtU(t.n)} ${unitWord(t.u)}${h ? ` (${h})` : ''}`; }).join('\n'); try { await navigator.clipboard.writeText(txt); e.currentTarget.lastChild.textContent = T('تم النسخ','Copied'); } catch {} };
    };
    draw();
  }

  /* Guests: scales every amount on the page; the source amount stays the reference. */
  function guestsPanel(r, btn) {
    const draw = () => {
      const p = panel(head(T('عدد الأكواب','Glasses'), T('كل المقادير تتغير بنفس النسبة','Every amount scales by the same factor')) +
        `<div class="jpStepper"><button type="button" data-g="-1" aria-label="${T('أقل','Fewer')}">${svg('minus',18)}</button><output>${guests}</output><button type="button" data-g="1" aria-label="${T('أكثر','More')}">${svg('plus',18)}</button></div><p class="jpHint">${T('الأصل = كوب واحد كما في المصدر.','Base = one glass as published.')}</p>`, btn);
      p.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { guests = Math.min(12, Math.max(1, guests + Number(b.dataset.g))); enhanceIngredients(r); draw(); });
    };
    draw();
  }

  /* My version: rating, own amounts edited in place, note — saved beside the original, never replacing it. */
  function mine(r, btn) {
    const base = baseAmounts(r); const saved = read(mineKey(r.id), { stars: 0, amounts: {}, note: '', date: '' });
    const draw = () => {
      const p = panel(head(T('نسختي','My version'), saved.date ? T('آخر تجربة: ','Last tried: ') + saved.date : T('بعد ما تجرب الوصفة','After you try the recipe')) +
        `<div class="jpStars" role="radiogroup" aria-label="${T('تقييمك','Your rating')}">${[1,2,3,4,5].map(n => `<button type="button" data-s="${n}" class="${n <= saved.stars ? 'on' : ''}" aria-label="${n}">${svg('star',26)}</button>`).join('')}</div>` +
        `<div class="jpMine">${r.ingredients.map((ing, j) => { const a = base[j]; if (!a) return ''; const v = saved.amounts[j] ?? a.n; return `<label class="jpMineRow"><span class="nm">${esc(L(ing[0]))}</span><s>${fmtN(a.n)}</s><input type="number" inputmode="decimal" min="0" step="any" value="${fmtN(v)}" data-a="${j}"><small>${unitWord(a.u)}</small></label>`; }).join('')}</div>` +
        `<textarea id="jpNote-${r.id}" rows="2" placeholder="${T('ملاحظتك على الطعم','Your tasting note')}">${esc(saved.note)}</textarea><div class="jpNav"><button type="button" data-reset>${T('الرجوع للأصلية','Back to original')}</button><button type="button" class="pri" data-save>${T('حفظ نسختي','Save my version')}</button></div>`, btn);
      p.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { saved.stars = Number(b.dataset.s); draw(); });
      p.querySelector('[data-save]').onclick = () => {
        p.querySelectorAll('[data-a]').forEach(inp => { const j = Number(inp.dataset.a), v = parseFloat(inp.value); if (!isNaN(v) && base[j] && v !== base[j].n) saved.amounts[j] = v; else delete saved.amounts[j]; });
        saved.note = p.querySelector('textarea').value.trim(); saved.date = new Date().toLocaleDateString(isAr() ? 'ar-KW-u-nu-latn' : 'en-GB');
        write(mineKey(r.id), saved); enhanceIngredients(r); draw();
      };
      p.querySelector('[data-reset]').onclick = () => { try { localStorage.removeItem(mineKey(r.id)) } catch {} saved.stars = 0; saved.amounts = {}; saved.note = ''; saved.date = ''; enhanceIngredients(r); draw(); };
    };
    draw();
  }

  function open(k, r, btn) { ({ prep, shop, guests: guestsPanel, mine })[k](r, btn); }

  /* Blend builder · more ingredients. A compact picker by category, multi-select, beside the eight built-in chips.
     The builder's own rule is kept: fixed accents per 500 ml, the rest weighted by taste and goal. Each added item
     borrows the weights of its closest built-in ingredient (stated under the result). */
  const XCATS = [
    ['fruit','فواكه','Fruit',[['strawberry','فراولة','Strawberry','pomegranate'],['red-apple','تفاح أحمر','Red apple','greenApple'],['pineapple','أناناس','Pineapple','orange'],['watermelon','رقي','Watermelon','orange'],['melon','شمام','Melon','orange'],['kiwi','كيوي','Kiwi','greenApple'],['gold-kiwi','كيوي ذهبي','Gold kiwi','orange']]],
    ['citrus','حمضيات','Citrus',[['lime','ليم','Lime','=lemon']]],
    ['roots','جذور','Roots',[['golden-beet','شمندر ذهبي','Golden beet','beet'],['parsnip','جزر أبيض','Parsnip','carrot'],['daikon','فجل أبيض','Daikon','beet']]],
    ['greens','ورقيات وخضار','Greens',[['cucumber','خيار','Cucumber','~green'],['celery','كرفس','Celery','~green'],['spinach','سبانخ','Spinach','~green'],['kale','كرنب أجعد','Kale','~green'],['beet-greens','أوراق شمندر','Beet greens','~green'],['cabbage','ملفوف','Cabbage','~green'],['red-cabbage','ملفوف أحمر','Red cabbage','~green'],['tomato','طماطم','Tomato','carrot']]],
    ['herbs','أعشاب ونكهات','Herbs',[['mint','نعناع','Mint','=herb'],['parsley','بقدونس','Parsley','=herb'],['garlic','ثوم','Garlic','=garlic']]],
    ['other','شي ثاني','Other',[]]
  ];
  const XALL = Object.fromEntries(XCATS.flatMap(c => c[3].map(x => [x[0], { slug:x[0], ar:x[1], en:x[2], like:x[3], cat:c[0] }])));
  const BUILT = { orange:['برتقال','Orange'], ginger:['زنجبيل','Ginger'], beet:['شمندر','Beetroot'], turmeric:['كركم','Turmeric'], carrot:['جزر','Carrot'], greenApple:['تفاح أخضر','Green apple'], lemon:['ليمون','Lemon'], pomegranate:['رمان','Pomegranate'] };
  /* the builder's published-in-code rule, copied verbatim so added items follow it exactly */
  const XT = { sweet:{orange:115,greenApple:100,carrot:80,pomegranate:80,beet:45,lemon:15,ginger:8,turmeric:3}, tart:{greenApple:125,orange:90,lemon:45,pomegranate:65,carrot:35,beet:35,ginger:12,turmeric:3}, spicy:{orange:115,greenApple:85,carrot:60,beet:35,pomegranate:40,lemon:20,ginger:22,turmeric:8}, earthy:{beet:120,carrot:100,pomegranate:85,orange:65,greenApple:50,lemon:20,ginger:12,turmeric:8} };
  const XG = { meal:{carrot:2,greenApple:1.4,lemon:.3,ginger:.3}, citrus:{orange:1.35,lemon:1.45,pomegranate:1.15,greenApple:1.05}, carrot:{carrot:1.55,orange:1.15,turmeric:1.05}, refresh:{greenApple:1.3,lemon:1.25,orange:1.15,ginger:.9}, variety:{} };
  const xKey = 'mj-mix-extra';
  let xOpen = false, xCat = 'fruit';
  const xSel = () => read(xKey, []);
  const BIC = { orange:'orange', ginger:'ginger', beet:'beet', turmeric:'turmeric', carrot:'carrot', greenApple:'green-apple', lemon:'lemon', pomegranate:'pomegranate' };
  const cKey = 'mj-mix-custom';
  const getX = k => XALL[k] || (String(k).startsWith('c:') ? (c => c ? { slug: k, ar: c.ar, en: c.ar, like: c.like, custom: true } : null)(read(cKey, {})[k]) : null);
  const xIcon = x => x.custom ? `<span class="jpIcon sm jpIconC">${svg('leafx',16)}</span>` : `<span class="jpIcon sm"><span style="background-image:url(${ROOT}${x.slug}.webp)"></span></span>`;
  const norm = t => bare(t).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^ال/,'').replace(/\s+/g,' ').trim();
  const ROLES = [['~sweet','أساس حلو','Sweet base'],['=lemon','حامض','Sour'],['=ginger','حار','Hot'],['~green','خضار','Greens']];
  let xq = '';
  function xItems(sel) {
    const q0 = norm(xq), q = q0.replace(/ه$/, '');
    const hit = x => { const n = norm(x.ar); return n.includes(q) || n.split(' ').some(w => w.startsWith(q)) || x.en.toLowerCase().includes(q0); };
    const builtHits = q ? Object.entries(BUILT).filter(([k, n]) => hit({ ar: n[0], en: n[1] })) : [];
    const builtHTML = builtHits.map(([k, n]) => { const on = !!document.querySelector(`[data-mix-ingredient][value="${k}"]:checked`); return `<button type="button" class="jpXItem${on ? ' on' : ''}" data-x-built="${k}" aria-pressed="${on}"><span class="jpIcon sm"><span style="background-image:url(${ROOT}${BIC[k]}.webp)"></span></span><span>${T(n[0], n[1])}</span><i>${svg('plus',12)}</i></button>`; }).join('');
    const list = q ? Object.values(XALL).filter(hit)
      .concat(Object.keys(read(cKey, {})).map(getX).filter(x => x && hit(x)))
      : XCATS.find(c => c[0] === xCat)[3].map(x => XALL[x[0]]).concat(xCat === 'other' ? Object.keys(read(cKey, {})).map(getX).filter(Boolean) : []);
    let html = builtHTML + list.map(x => `<button type="button" class="jpXItem${sel.includes(x.slug) ? ' on' : ''}" data-x-item="${esc(x.slug)}" aria-pressed="${sel.includes(x.slug)}">${xIcon(x)}<span>${esc(T(x.ar, x.en))}</span><i>${svg('plus',12)}</i></button>`).join('');
    const exact = q && (list.some(x => norm(x.ar).replace(/ه$/, '') === q) || builtHits.some(([k, n]) => norm(n[0]).replace(/ه$/, '') === q));
    if (q && !exact) html += `<div class="jpXNew"><b>${svg('plus',14)} ${T('أضف','Add')} «${esc(xq.trim())}» ${T('كـ','as')}</b><div>${ROLES.map(([r, a, e]) => `<button type="button" data-x-new="${r}">${T(a, e)}</button>`).join('')}</div><small>${T('الدور يحدد كيف ينحسب بالخلطة','The role sets how it is measured')}</small></div>`;
    if (!html) html = `<p class="jpXEmpty">${T('اكتب اسم المكوّن بالبحث وأضفه','Type a name in search to add it')}</p>`;
    return html;
  }
  const GROUPS = [['citrus',['orange','lemon']],['fruit',['greenApple','pomegranate']],['roots',['carrot','beet']],['greens',[]],['herbs',['ginger','turmeric']],['other',[]]];
  const ROLE_CAT = { '~sweet':'fruit', '=lemon':'citrus', '=ginger':'herbs', '~green':'greens' };
  const catOf = k => { if (BUILT[k]) return GROUPS.find(g => g[1].includes(k))[0]; const x = getX(k); return x ? (x.custom ? (ROLE_CAT[x.like] || 'other') : x.cat) : 'other'; };
  const catName = c => { const x = XCATS.find(z => z[0] === c); return x ? T(x[1], x[2]) : ''; };
  function mixer() {
    const field = document.querySelector('.juiceMixIngredientsStep'); if (!field || field.querySelector('.jpX')) return;
    const grid = field.querySelector('.juiceMixIngredients');
    grid.insertAdjacentHTML('beforebegin', `<div class="jpXGroups">${GROUPS.map(([g]) => `<section class="jpXGrp" data-grp="${g}"><small>${catName(g)}</small><div class="juiceMixIngredients jpXGrpGrid"></div></section>`).join('')}</div>`);
    GROUPS.forEach(([g, keys]) => keys.forEach(k => { const inp = grid.querySelector(`[data-mix-ingredient][value="${k}"]`); if (inp) field.querySelector(`[data-grp="${g}"] .jpXGrpGrid`).appendChild(inp.closest('label')); }));
    [...grid.querySelectorAll('label')].forEach(l => field.querySelector('[data-grp="other"] .jpXGrpGrid').appendChild(l));
    grid.hidden = true;
    field.querySelectorAll('.jpXGrpGrid label.juiceMixItem').forEach(l => {
      const inp = l.querySelector('input'), sp = l.querySelector('span'); if (!sp || sp.querySelector('.jpIcon')) return;
      const t = [...sp.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
      if (t) { const em = document.createElement('em'); em.className = 'jpMixT'; em.textContent = t.textContent.trim(); t.replaceWith(em); }
      sp.insertAdjacentHTML('afterbegin', `<span class="jpIcon sm" aria-hidden="true"><span style="background-image:url(${ROOT}${BIC[inp.value]}.webp)"></span></span>`);
    });
    grid.insertAdjacentHTML('afterend', '<div class="jpXActions"><span class="jpXAddWrap"></span></div><div class="jpX"></div>');
    const sug = field.querySelector('#mjSuggest');
    if (sug) { sug.removeAttribute('style'); sug.className = 'jpXAct jpXSuggest'; sug.innerHTML = `${svg('spark',16)}<span>${T('اقترح مكونات','Suggest ingredients')}</span>`; field.querySelector('.jpXActions').appendChild(sug); }
    drawX();
    const mx = document.querySelector('.juiceMixer');
    ['change','input','click'].forEach(ev => mx.addEventListener(ev, e => { if (e.target.closest('.jpX')) return; setTimeout(xMix, 0); }));
    const out = mx.querySelector('#juiceMixResult');
    if (out) new MutationObserver(() => { if (!out.querySelector('.jpXRes') && totalSel() >= 2) xMix(); }).observe(out, { childList: true });
    setTimeout(xMix, 0);
  }
  const totalSel = () => document.querySelectorAll('[data-mix-ingredient]:checked').length + xSel().filter(k => getX(k)).length;
  function drawGroups() {
    document.querySelectorAll('.jpXTile').forEach(t => t.remove());
    xSel().map(getX).filter(Boolean).forEach(x => {
      const host = document.querySelector(`[data-grp="${catOf(x.slug)}"] .jpXGrpGrid`); if (!host) return;
      host.insertAdjacentHTML('beforeend', `<button type="button" class="juiceMixItem jpXTile" data-x-rm="${esc(x.slug)}" aria-label="${T('إزالة','Remove')} ${esc(T(x.ar, x.en))}"><span>${xIcon(x)}<em class="jpMixT">${esc(T(x.ar, x.en))}</em><b>${svg('x',12)}</b></span></button>`);
    });
    document.querySelectorAll('.jpXGrp').forEach(g => { g.hidden = !g.querySelector('.juiceMixItem'); });
  }
  function drawX() {
    const host = document.querySelector('.jpX'); if (!host) return;
    const sel = xSel();
    const chips = sel.map(getX).filter(Boolean).map(x => `<span class="jpXChip">${xIcon(x)}${esc(T(x.ar, x.en))}<button type="button" data-x-rm="${esc(x.slug)}" aria-label="${T('إزالة','Remove')}">${svg('x',12)}</button></span>`).join('');
    const wrap = document.querySelector('.jpXAddWrap');
    if (wrap) wrap.innerHTML = `<button type="button" class="jpXAct jpXAdd${xOpen ? ' on' : ''}" data-x-toggle aria-expanded="${xOpen}">${svg(xOpen ? 'x' : 'plus',16)}<span>${T('مكونات أخرى','More ingredients')}</span>${sel.length ? `<em>${sel.length}</em>` : ''}</button>`;
    drawGroups();
    host.innerHTML = '' +
      (xOpen ? `<div class="jpXPanel"><label class="jpXSearch">${svg('search',16)}<input type="search" data-x-q placeholder="${T('ابحث أو اكتب مكوّن غير موجود','Search or type a new ingredient')}" value="${esc(xq)}" enterkeyhint="search"></label><div class="jpXTabs${xq.trim() ? ' dim' : ''}" role="tablist">${XCATS.map(c => { const n = c[0] === 'other' ? sel.filter(k => String(k).startsWith('c:')).length : c[3].filter(x => sel.includes(x[0])).length; return `<button type="button" role="tab" aria-selected="${c[0] === xCat}" data-x-cat="${c[0]}">${T(c[1], c[2])}${n ? `<em>${n}</em>` : ''}</button>`; }).join('')}</div>` +
      `<div class="jpXGrid">${xItems(sel)}</div>` +
      `<div class="jpXFoot"><small>${svg('info',13)} ${T('تختار أكثر من مكوّن، ويدخلون الحسبة مباشرة','Pick several; they join the blend at once')}</small><button type="button" data-x-toggle class="jpXDone">${T('تم','Done')}</button></div></div>` : '');
  }
  document.addEventListener('click', e => {
    const x = e.target.closest('.jpX, .jpXAddWrap, .jpXTile'); if (!x || document.documentElement.classList.contains('mjNotesOn')) return;
    const bt = e.target.closest('[data-x-built]');
    if (bt) { e.preventDefault(); const inp = document.querySelector(`[data-mix-ingredient][value="${bt.dataset.xBuilt}"]`); if (inp) { inp.checked = !inp.checked; inp.dispatchEvent(new Event('change', { bubbles: true })); } const g = document.querySelector('.jpXGrid'); if (g) g.innerHTML = xItems(xSel()); return; }
    const t = e.target.closest('[data-x-toggle],[data-x-cat],[data-x-item],[data-x-rm],[data-x-new]'); if (!t) return;
    e.preventDefault();
    let sel = xSel();
    if (t.dataset.xToggle !== undefined) xOpen = !xOpen;
    if (t.dataset.xCat) { xCat = t.dataset.xCat; xq = ''; }
    if (t.dataset.xNew) { const name = xq.trim().slice(0, 40); if (name) { const c = read(cKey, {}); const k = 'c:' + name; c[k] = { ar: name, like: t.dataset.xNew }; write(cKey, c); if (!sel.includes(k)) sel = sel.concat(k); write(xKey, sel); xq = ''; xCat = 'other'; } }
    if (t.dataset.xItem) { const k = t.dataset.xItem; sel = sel.includes(k) ? sel.filter(v => v !== k) : sel.concat(k); write(xKey, sel); }
    if (t.dataset.xRm) { sel = sel.filter(v => v !== t.dataset.xRm); write(xKey, sel); }
    drawX(); xMix();
  });
  document.addEventListener('input', e => {
    const q = e.target.closest && e.target.closest('[data-x-q]'); if (!q) return;
    xq = q.value; const g = document.querySelector('.jpXGrid'); if (g) g.innerHTML = xItems(xSel());
    document.querySelector('.jpXTabs')?.classList.toggle('dim', !!xq.trim());
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-x-q]')) e.preventDefault(); });
  const xRow = (n, v, k) => { const x = k && (BUILT[k] ? { slug: BIC[k] } : getX(k)); return '<span style="display:flex;align-items:center;gap:7px;padding:8px 0;border-bottom:1px solid #493b27;font-size:14px;color:#fff2dc"><input type="checkbox" style="accent-color:#cfab65">' + (x ? xIcon(x) : '') + esc(n) + '<strong style="margin-inline-start:auto;color:#f2ca81;white-space:nowrap">' + esc(v) + '</strong></span>' };
  function xMix() {
    const mx = document.querySelector('.juiceMixer'); if (!mx) return;
    const extra = xSel().filter(k => getX(k));
    const built = [...mx.querySelectorAll('[data-mix-ingredient]:checked')].map(i => i.value);
    const cnt = mx.querySelector('#juiceMixSelectedCount'); const total = built.length + extra.length;
    if (cnt) cnt.textContent = total ? T(`${total} مكونات محددة`, `${total} selected`) : T('اختر مكوّنين أو أكثر', 'Choose 2 or more');
    const out = mx.querySelector('#juiceMixResult'), requested = Number(mx.querySelector('#juiceMixMl').value);
    if (total < 2 || !Number.isInteger(requested) || requested < 150 || requested > 1000) return;
    const goal = (mx.querySelector('[name=juiceGoal]:checked') || {}).value || 'refresh';
    const tastes = [...mx.querySelectorAll('[data-juice-taste]:checked')].map(i => i.value);
    const items = built.map(k => ({ k, name: BUILT[k], like: k })).concat(extra.map(k => ({ k, name: [getX(k).ar, getX(k).en], like: getX(k).like })));
    const fixed = { ginger: tastes.includes('spicy') ? 10 : goal === 'meal' ? 1 : 4, turmeric: 2, '=lemon': tastes.includes('tart') ? 40 : goal === 'meal' ? 5 : 15, lemon: tastes.includes('tart') ? 40 : goal === 'meal' ? 5 : 15, '=herb': 2, '=garlic': 1, '=ginger': tastes.includes('spicy') ? 10 : goal === 'meal' ? 1 : 4 };
    const q = {}; let left = requested;
    items.forEach(it => { const f = ['ginger','turmeric','lemon'].includes(it.k) ? fixed[it.k] : String(it.like).startsWith('=') ? fixed[it.like] : undefined; if (f !== undefined) { q[it.k] = Math.max(1, Math.round(f * requested / 500)); left -= q[it.k]; } });
    const base = items.filter(it => q[it.k] === undefined);
    if (!base.length) return;
    const w = base.map(it => { const like = it.like === '~green' ? 'carrot' : it.like === '~sweet' ? 'greenApple' : it.like; const sc = it.like === '~green' ? .35 : 1; return tastes.reduce((n, v) => n + ((XT[v] || {})[like] || 30), 0) * ((XG[goal] || {})[like] || 1) * sc; });
    const sw = w.reduce((a, b) => a + b, 0); let rem = left;
    base.forEach((it, i) => { q[it.k] = i === base.length - 1 ? rem : Math.round(left * w[i] / sw); rem -= q[it.k]; });
    const main = base.slice().sort((a, b) => q[b.k] - q[a.k])[0];
    const RN = { '=lemon':['قاعدة الليمون','lemon rule'], '=ginger':['قاعدة الزنجبيل','ginger rule'], '=herb':['لمسة ثابتة','fixed touch'], '=garlic':['لمسة ثابتة','fixed touch'], '~green':['وزن خفيف للخضار','light greens weight'], '~sweet':['وزن التفاح الأخضر','green-apple weight'] };
    const borrowed = extra.map(getX).map(x => `${T(x.ar, x.en)} ← ${RN[x.like] ? L(RN[x.like]) : L(BUILT[x.like])}`).join(' · ');
    const has = k => items.some(it => it.k === k);
    const hint = [...new Set([goal === 'citrus' && !has('orange') && !has('lemon') ? 'orange' : null, goal === 'carrot' && !has('carrot') ? 'carrot' : null, tastes.includes('spicy') && !has('ginger') ? 'ginger' : null, tastes.includes('tart') && !has('lemon') ? 'lemon' : null].filter(Boolean))];
    out.innerHTML = '<span class="jpXRes" hidden></span><b>' + T('اقتراح منزلي · بعد العصر', 'House suggestion · after pressing') + ' · ' + requested + T(' مل', ' ml') + '</b><p>' + T('النكهة الغالبة ', 'Dominant flavour ') + L(main.name) + '</p>' +
      GROUPS.map(([g]) => { const its = items.filter(it => catOf(it.k) === g); return its.length ? `<small class="jpXResG">${catName(g)}</small>` + its.map(it => xRow(L(it.name), q[it.k] + T(' مل', ' ml'), it.k)).join('') : ''; }).join('') +
      (hint.length ? '<p>' + T('لذوقك جرّب إضافة ', 'Try adding ') + hint.map(k => L(BUILT[k])).join(' + ') + '</p>' : '') +
      (extra.length ? `<p class="jpXNote">${svg('info',13)} ${T('المضاف محسوب بنفس قاعدة الخلاط بوزن أقرب مكوّن له: ', 'Added items use the builder rule with the weight of: ')}${esc(borrowed)}</p>` : '') +
      layerBlock(items.map(it => BUILT[it.k] ? { slug: BIC[it.k], name: L(it.name) } : (x => ({ slug: x.custom ? null : x.slug, like: x.like, custom: x.custom, name: L(it.name) }))(getX(it.k)))) +
      '<ol style="line-height:2;padding-inline-start:22px"><li>' + T('جهّز عصير كل مكوّن بروحه. خلّ أي إضافات جافة أو فوّارة للنهاية.', 'Prepare juices separately. Add powders, salt or sparkling water last.') + '</li><li>' + T('قِس كل عصير بكوب مدرّج، والكميات الصغيرة بسرنجة قياس.', 'Measure each juice in a jug, small amounts by measuring syringe.') + '</li><li>' + T('اخلط المقادير وقدّمها باردة.', 'Mix and serve chilled.') + '</li></ol>' +
      '<p style="color:#eac786;font-size:14px"><a href="https://kuvings-europe.com/products/auto10s" target="_blank" rel="noopener" style="color:inherit">AUTO10S ↗</a> · ' + T('حاوية المكونات 3 لتر. لا تتعدّى علامة التعبئة، وقسّم الكمية إذا زادت.', '3 L hopper. Stay below the fill mark and split larger batches.') + '</p>';
  }

  window.MJ_JUICE = {
    ...BASE,
    render(context, id) {
      BASE.render(context, id);
      guests = 1; releaseWake();
      const r = D.recipes.find(x => x.id === id);
      if (r) { toolbar(r); enhanceIngredients(r); method(r); }
      if (document.querySelector('.juiceMixer')) mixer();
    }
  };
})();
