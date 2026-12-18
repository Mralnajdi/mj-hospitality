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
    ['خيار','cucumber'],['بقدونس','parsley'],['سبانخ','spinach'],['شمام','melon'],['طماطم','tomato'],['ملفوف','cabbage'],['تفاح','red-apple']
  ];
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
    store:'<path d="M4 9l1.5-5h13L20 9M5 9v11h14V9M4 9h16"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>'
  };
  const svg = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[n]}</svg>`;

  /* Amounts exactly as the base page prints them, parsed into number + unit so they can be scaled. */
  const parseAmt = t => { const m = String(t).replace(/,/g,'.').match(/([\d.]+)\s*(غ|g|مل|ml)?/); return m ? { n: parseFloat(m[1]), u: /مل|ml/.test(m[2]||'') ? 'ml' : 'g', raw: t } : null; };
  const fmtN = n => (Math.round(n * 10) / 10).toString();
  const unitWord = u => u === 'ml' ? T('مل','ml') : T('غرام','g');
  /* Exact equivalents only — same dimension, fixed definitions. Grams never become millilitres here: that needs each ingredient's density. */
  const OZ = 28.349523125;
  function units(n, u) {
    if (u === 'g') return [[n, T('غرام','g')], [n / OZ, T('أونصة','oz')]];
    const out = [[n, T('مل','ml')]];
    if (n < 15) out.push([n / 5, T('ملعقة صغيرة','tsp')]);
    else if (n <= 90) out.push([n / 15, T('ملعقة كبيرة','tbsp')]);
    else out.push([n / 250, T('كوب قياس','cup')]);
    return out;
  }
  const fmtU = v => { const r = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; return String(r); };
  const amtHTML = (n, u) => { const list = units(n, u); return `<span class="jpAmt" data-n="${n}" data-u="${u}" role="button" tabindex="0" title="${T('اضغط لتبديل الوحدة','Tap to switch unit')}"><b>${fmtU(list[0][0])}</b><small>${list[0][1]}</small>${list.slice(1).map(([v, w]) => `<i>${fmtU(v)} ${w}</i>`).join('')}</span>`; };
  document.addEventListener('click', e => { const a = e.target.closest('.jpAmt'); if (!a || document.documentElement.classList.contains('mjNotesOn')) return; const list = units(Number(a.dataset.n), a.dataset.u); const k = ((Number(a.dataset.k) || 0) + 1) % list.length; a.dataset.k = k; const order = list.slice(k).concat(list.slice(0, k)); a.innerHTML = `<b>${fmtU(order[0][0])}</b><small>${order[0][1]}</small>${order.slice(1).map(([v, w]) => `<i>${fmtU(v)} ${w}</i>`).join('')}`; });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('jpAmt')) { e.preventDefault(); e.target.click(); } });

  let guests = 1;
  const mineKey = id => 'mj-juice-mine-' + id;

  function enhanceIngredients(r) {
    const rows = [...document.querySelectorAll('.iceIngredients .iceIngredientRow')];
    const mine = read(mineKey(r.id), null);
    rows.forEach((row, j) => {
      const label = row.querySelector('label'), b = row.querySelector('b');
      const nameAr = (r.ingredients[j] && r.ingredients[j][0][0]) || label.textContent;
      const ic = iconFor(nameAr);
      if (ic && !row.querySelector('.jpIcon')) label.insertAdjacentHTML('afterbegin', `<span class="jpIcon" aria-hidden="true"><span style="background-image:url(${ROOT}${ic}.webp)"></span></span>`);
      if (!b) return;
      if (!b.dataset.base) b.dataset.base = b.textContent;
      const a = parseAmt(b.dataset.base);
      if (!a) return;
      const own = mine && mine.amounts && mine.amounts[j] != null ? mine.amounts[j] : null;
      b.innerHTML = (own != null && own !== a.n ? `<s class="jpWas">${fmtN(a.n * guests)}</s>` : '') + amtHTML((own ?? a.n) * guests, a.u);
      b.classList.add('jpAmtCell');
    });
  }

  function toolbar(r) {
    const h1 = document.querySelector('.iceDetailMain h1') || document.querySelector('.iceDetail h1');
    if (!h1 || document.querySelector('.jpTools')) return;
    const items = [['prep','play',T('تحضير','Prep')],['shop','cart',T('تسوق','Shop')],['guests','users',T('ضيوف','Guests')],['mine','edit',T('نسختي','Mine')]];
    h1.insertAdjacentHTML('afterend', `<div class="jpTools" role="group" aria-label="${T('أدوات الوصفة','Recipe tools')}">${items.map(([k,i,t]) => `<button type="button" data-jp="${k}">${svg(i,21)}<span>${t}</span></button>`).join('')}</div><div class="jpPanel" id="jpPanel" hidden></div>`);
    document.querySelectorAll('[data-jp]').forEach(btn => btn.onclick = () => open(btn.dataset.jp, r, btn));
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
    const steps = (r.steps || []).map(s => L(s));
    if (!steps.length) {
      panel(head(T('وضع التحضير','Prep mode')) + `<p class="jpEmpty">${esc(L(r.methodNote || ['المصدر ما نشر خطوات تحضير لهذي الوصفة، فما نضيف خطوات من عندنا.','The source publishes no method for this recipe, so none is added.']))}</p>`, btn);
      return;
    }
    let i = 0; holdWake();
    const draw = () => {
      const p = panel(head(T('وضع التحضير','Prep mode'), `${svg('sun',14)} ${wake ? T('الشاشة تبقى مفتوحة','Screen stays on') : T('خطوات المصدر حرفياً','Source steps, verbatim')}`) +
        `<div class="jpBar">${steps.map((_, k) => `<span class="${k <= i ? 'on' : ''}"></span>`).join('')}</div><div class="jpStep"><em>${i + 1}</em><small>${T(`الخطوة ${i + 1} من ${steps.length}`,`Step ${i + 1} of ${steps.length}`)}</small><p>${esc(steps[i])}</p></div><div class="jpNav"><button type="button" data-k="-1" ${i === 0 ? 'disabled' : ''}>${svg('prev',17)}${T('السابقة','Previous')}</button><button type="button" class="pri" data-k="1">${i === steps.length - 1 ? T('تم','Done') : T('التالية','Next')}${svg('next',17)}</button></div>`, btn);
      p.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = Number(b.dataset.k); if (i + k >= steps.length) { p.hidden = true; releaseWake(); btn.classList.remove('on'); return; } i = Math.max(0, i + k); draw(); });
    };
    draw();
  }

  /* Shopping list: chosen recipes × glasses, same ingredient summed in its unit. */
  const shopKey = 'mj-juice-shop';
  function baseAmounts(r) {
    const rows = [...document.querySelectorAll('.iceIngredients .iceIngredientRow b')];
    return r.ingredients.map((ing, j) => {
      if (ing[1] != null) return { n: Number(ing[1]), u: /ml|مل/.test(ing[2]) ? 'ml' : 'g' };
      const b = rows[j]; const a = b && parseAmt(b.dataset.base || b.textContent); return a ? { n: a.n, u: a.u } : null;
    });
  }
  const cache = {};
  function shop(r, btn) {
    cache[r.id] = baseAmounts(r);
    const list = read(shopKey, { items: {}, done: {} });
    if (!list.items[r.id]) list.items[r.id] = guests; write(shopKey, list);
    const draw = () => {
      const totals = new Map();
      Object.entries(list.items).forEach(([id, cups]) => {
        const rec = D.recipes.find(x => x.id === id); const am = cache[id]; if (!rec || !am) return;
        rec.ingredients.forEach((ing, j) => { const a = am[j]; if (!a) return; const name = L(ing[0]).replace(/^عصير\s+/, '').replace(/\s*juice$/i,''); const key = name + '|' + a.u; const t = totals.get(key) || { name, u: a.u, n: 0, ar: ing[0][0] }; t.n += a.n * cups; totals.set(key, t); });
      });
      const recs = Object.entries(list.items).map(([id, c]) => { const rec = D.recipes.find(x => x.id === id); return rec ? `<span class="jpChip">${esc(L(rec.title))} × ${c}<button type="button" data-rm="${id}" aria-label="${T('إزالة','Remove')}">${svg('x',12)}</button></span>` : ''; }).join('');
      const rows = [...totals.values()].map(t => { const ic = iconFor(t.ar), k = t.name + t.u; return `<label class="jpShopRow"><input type="checkbox" data-done="${esc(k)}" ${list.done[k] ? 'checked' : ''}>${ic ? `<span class="jpIcon sm"><span style="background-image:url(${ROOT}${ic}.webp)"></span></span>` : ''}<span class="nm">${esc(t.name)}</span>${amtHTML(t.n, t.u)}</label>`; }).join('');
      const p = panel(head(T('قائمة التسوق','Shopping list'), T('اختر الوصفات وعدد الأكواب','Pick recipes and glasses')) +
        `<div class="jpChips">${recs}</div><div class="jpShop">${rows || `<p class="jpEmpty">${T('ما فيه مقادير منشورة لهذي الوصفات.','No published amounts for these recipes.')}</p>`}</div><p class="jpHint">${svg('store',15)} ${T('الأساسيات من الجمعية · النادرة من مركز سلطان','Staples at the co-op · rarer items at Sultan Center')}</p><div class="jpNav"><button type="button" data-clear>${T('مسح القائمة','Clear list')}</button><button type="button" class="pri" data-copy>${svg('copy',16)}${T('نسخ القائمة','Copy list')}</button></div>`, btn);
      p.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { delete list.items[b.dataset.rm]; write(shopKey, list); draw(); });
      p.querySelectorAll('[data-done]').forEach(c => c.onchange = () => { list.done[c.dataset.done] = c.checked; write(shopKey, list); });
      p.querySelector('[data-clear]').onclick = () => { list.items = {}; list.done = {}; write(shopKey, list); draw(); };
      p.querySelector('[data-copy]').onclick = async e => { const txt = [...totals.values()].map(t => `${t.name}: ${fmtU(t.n)} ${unitWord(t.u)}`).join('\n'); try { await navigator.clipboard.writeText(txt); e.currentTarget.lastChild.textContent = T('تم النسخ','Copied'); } catch {} };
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

  window.MJ_JUICE = {
    ...BASE,
    render(context, id) {
      BASE.render(context, id);
      guests = 1; releaseWake();
      const r = D.recipes.find(x => x.id === id);
      if (r) { toolbar(r); enhanceIngredients(r); }
    }
  };
})();
