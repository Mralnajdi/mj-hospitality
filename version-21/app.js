(async () => {
  const M = window.MJ_MENU,
    E = window.MJ_EXTRA || { products: {} },
    S = window.MJ_SOURCES || { products: {}, xbloom: {} };
  if (!M) return;
  const app = document.getElementById("app"),
    main = document.getElementById("main");
  const back = document.getElementById("backBtn"),
    langBtn = document.getElementById("langBtn"),
    searchBtn = document.getElementById("searchBtn");
  const C = M.cats,
    P = M.products,
    order = ["arabic", "specialty", "tea", "sparkling"];
  const A = {
    home: "assets/heroes-v4/home-natural-qahwa.webp",
    categories: {
      arabic: "assets/heroes-v4/arabic-natural-qahwa.webp",
      specialty: "assets/heroes-v2/specialty.webp",
      tea: "assets/heroes-v2/tea.webp",
      sparkling: "assets/heroes-v5/sparkling-grounded-carafe.webp",
    },
  };
  let lang = localStorage.getItem("mj_lang") || "ar",
    modalProduct = null,
    modalFromHistory = false,
    lastFocus = null,
    lockedScroll = 0;
  const routePositions = new Map(); let renderedRoute = null;
  if ("scrollRestoration" in history) history.scrollRestoration="manual";
  const clean = (s) => String(s ?? "").replace(/\s{2,}/g," ").trim();
  const ar = () => lang === "ar",
    t = (en, a) => clean(ar() ? a : en);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[m],
    );
  const slug = (s) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[–—&]/g, "-")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const productAssets = [
    "01-zill-shagra",
    "02-zill-original",
    "03-zill-ghamjah",
    "04-air-ricardo",
    "05-tres-dragones",
    "06-pink-bourbon-punch",
    "07-bourbon-sidra-sakura",
    "08-ea-decaf-v2",
    "09-ethiopia-finara",
    "10-sencha-sleepless",
    "11-moroccan-mint",
    "12-japanese-cherry-v2",
    "13-le-touareg",
    "14-marani",
    "15-jasmine-rolls",
    "16-white-lemon-vanilla",
    "17-white-jasmine",
    "18-gourmet-herbal",
    "19-mate-green",
    "20-ginger-turmeric",
    "21-one-for-all",
    "22-chamomile",
    "23-peach-melba-v2",
    "24-cherry-banana-v2",
    "25-berry-heaven-v2",
    "26-strawberry-moringa-v2",
    "27-passion-fruit-v2",
    "28-woodland-berries-v2",
    "29-seleco-cola",
    "30-seleco-raspberry-lemon-v2",
    "31-rosemary-cucumber",
    "32-hibiscus-v2",
    "33-raspberry-blackcurrant-v2",
    "34-cucumber-mint-v2",
    "35-fairview-premium",
    "36-fairview-kaldi",
    "37-java-house-kenya-aa",
    "38-barista-gourmet",
  ];
  const arabicProductAssets = [
    "assets/products-v3/arabic-shagra-mj.webp",
    "assets/products-v4/arabic-original-natural.webp",
    "assets/products-v3/arabic-ghamjah-mj.webp",
  ];
  const brandedProductAssets = {
    3:"assets/products-v5/04-air-ricardo-mj.webp",4:"assets/products-v5/05-tres-dragones-mj.webp",5:"assets/products-v5/06-pink-bourbon-punch-mj.webp",6:"assets/products-v5/07-bourbon-sidra-sakura-mj.webp",8:"assets/products-v5/09-ethiopia-finara-mj.webp",9:"assets/products-v5/10-sencha-sleepless-mj.webp",10:"assets/products-v5/11-moroccan-mint-mj.webp",12:"assets/products-v5/13-le-touareg-mj.webp",13:"assets/products-v5/14-marani-mj.webp",14:"assets/products-v5/15-jasmine-rolls-mj.webp",15:"assets/products-v5/16-white-lemon-vanilla-mj.webp",16:"assets/products-v5/17-white-jasmine-mj.webp",17:"assets/products-v5/18-gourmet-herbal-mj.webp",18:"assets/products-v5/19-mate-green-mj.webp",19:"assets/products-v5/20-ginger-turmeric-mj.webp",20:"assets/products-v5/21-one-for-all-mj.webp",21:"assets/products-v5/22-chamomile-mj.webp",28:"assets/products-v5/29-cola-mj.webp",30:"assets/products-v5/31-rosemary-cucumber-mj.webp",34:"assets/products-v5/35-fairview-premium-mj.webp",35:"assets/products-v5/36-fairview-kaldi-mj.webp",36:"assets/products-v5/37-java-house-kenya-aa-mj.webp",37:"assets/products-v5/38-barista-gourmet-mj.webp"
  };
  const presentationMedia={"Zill Shagra": "assets/products-v3/arabic-shagra-mj.webp", "Zill Original": "assets/products-v4/arabic-original-natural.webp", "Zill Ghamjah": "assets/products-v3/arabic-ghamjah-mj.webp", "Air Roastery – Ricardo": "assets/products-v5/04-air-ricardo-mj.webp", "CGLE Tres Dragones": "assets/products-v5/05-tres-dragones-mj.webp", "Pink Bourbon Punch": "assets/products-v5/06-pink-bourbon-punch-mj.webp", "Bourbon Sidra Sakura": "assets/products-v5/07-bourbon-sidra-sakura-mj.webp", "EA Decaf De Cana": "assets/products-v2/08-ea-decaf-v2.webp", "Entire Goods – Ethiopia Finara": "assets/products-v5/09-ethiopia-finara-mj.webp", "Sencha Sleepless Organic": "assets/products-v5/10-sencha-sleepless-mj.webp", "Moroccan Mint Organic": "assets/products-v5/11-moroccan-mint-mj.webp", "Japanese Cherry": "assets/products-v2/12-japanese-cherry-v2.webp", "Le Touareg Organic": "assets/products-v5/13-le-touareg-mj.webp", "Marani": "assets/products-v5/14-marani-mj.webp", "Chinese Royal Jasmine Rolls": "assets/products-v5/15-jasmine-rolls-mj.webp", "White Tea Lemon & Vanilla": "assets/products-v5/16-white-lemon-vanilla-mj.webp", "White Tea Jasmine Blossoms": "assets/products-v5/17-white-jasmine-mj.webp", "Gourmet Herbal Tea": "assets/products-v5/18-gourmet-herbal-mj.webp", "Mate Green Organic": "assets/products-v5/19-mate-green-mj.webp", "Ginger–Turmeric": "assets/products-v5/20-ginger-turmeric-mj.webp", "One for All": "assets/products-v5/21-one-for-all-mj.webp", "Chamomile": "assets/products-v5/22-chamomile-mj.webp", "Peach Melba": "assets/products-v2/23-peach-melba-v2.webp", "Cherry Banana Flip": "assets/products-v2/24-cherry-banana-v2.webp", "Berry Heaven": "assets/products-v2/25-berry-heaven-v2.webp", "Strawberry–Moringa": "assets/products-v2/26-strawberry-moringa-v2.webp", "Passion Fruit": "assets/products-v2/27-passion-fruit-v2.webp", "Woodland Berries": "assets/products-v2/28-woodland-berries-v2.webp", "Cola": "assets/products-v5/29-cola-mj.webp", "Raspberry Lemon": "assets/products-v2/30-seleco-raspberry-lemon-v2.webp", "Rosemary Cucumber": "assets/products-v5/31-rosemary-cucumber-mj.webp", "Hibiscus": "assets/products-v2/32-hibiscus-v2.webp", "Raspberry & Blackcurrant": "assets/products-v2/33-raspberry-blackcurrant-v2.webp", "Cucumber & Mint": "assets/products-v2/34-cucumber-mint-v2.webp", "Fairview Estate — Premium Kenyan Arabica": "assets/products-v5/35-fairview-premium-mj.webp", "Fairview Estate — Kaldi City Roast": "assets/products-v5/36-fairview-kaldi-mj.webp", "Java House — Kenya AA": "assets/products-v5/37-java-house-kenya-aa-mj.webp", "Barista & Co. — Gourmet": "assets/products-v5/38-barista-gourmet-mj.webp", "Methods Roastery – Honey Double Fermentation": "assets/products-v5/06-pink-bourbon-punch-mj.webp"};
  P.forEach((p, i) => {
    const s = S.products?.[p.nameEn];
    if (s) {
      for (const k of ["profileEn", "profileAr", "descEn", "descAr"])
        if (s[k]) p[k] = s[k];
    }
    p._source = s || null;
    p._id = slug(p.nameEn);
    p._index = i;
    p._sprite = [i % 6, Math.floor(i / 6)];
    p._visual = p.presentationImage || (p.edition14 ? p.image : presentationMedia[p.nameEn]) || A.categories[p.cat];
  });
  const aliases = {
    "CGLE Tres Dragones": "Methods – CGLE Tres Dragones",
    "Pink Bourbon Punch": "Methods – Pink Bourbon Punch",
    "Bourbon Sidra Sakura": "Methods – Bourbon Sidra Sakura",
    "EA Decaf De Cana": "Methods – EA Decaf De Cana",
  };
  const extra = (p) =>
    E.products?.[p.nameEn] || E.products?.[aliases[p.nameEn]] || { facts: [] };
  const facts = (p) => extra(p).facts || [];
  const route = () => {
    let h = location.hash.slice(1) || "/";
    return h.startsWith("/") ? h : "/" + h;
  };
  const go = (path) => {
    closeModal(false);
    route() === path ? render() : (location.hash = path);
  };
  const imageFor = (p) => p._visual || p.image || A.categories[p.cat] || A.home;
  const visualFor = (p, modal = false) =>
    `<img src="${imageFor(p)}" alt="${esc(t(p.labelEn || p.nameEn, p.labelAr || p.nameAr))}" loading="${modal ? "eager" : "lazy"}" decoding="async">`;
  const tagMeta = {
    morning: { icon: "sun", en: "Morning", ar: "الصباح" },
    evening: { icon: "moon", en: "Evening", ar: "المساء" },
    caffeine: { icon: "bean", en: "Caffeine", ar: "كافيين" },
    decaf: { icon: "decaf", en: "Decaf", ar: "ديكاف" },
    caffeinefree: { icon: "free", en: "Caffeine-Free", ar: "بدون كافيين" },
    iced: { icon: "ice", en: "Iced", ar: "بارد" },
  };
  const icon = (n) =>
    ({
      sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>',
      moon: '<svg viewBox="0 0 24 24"><path d="M19 15.5A8 8 0 0 1 8.5 5 8 8 0 1 0 19 15.5Z"/></svg>',
      bean: '<svg viewBox="0 0 24 24"><path d="M18.4 4.8c3.1 3.1 1.4 9.8-2.4 13.6S5.5 23.9 2.4 20.8 1 11 4.8 7.2 15.3 1.7 18.4 4.8Z"/><path d="M4.8 19c4.2-1.8 5.2-7.5 12.4-12.4"/></svg>',
      decaf:
        '<svg viewBox="0 0 24 24"><path d="M5 8h12v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M4 4l16 16"/></svg>',
      free: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m6 18 12-12"/></svg>',
      ice: '<svg viewBox="0 0 24 24"><path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5l-15.6 11M8 4l4 3 4-3M8 20l4-3 4 3"/></svg>',
    })[n] || "";
  function productTags(p) {
    const out = [],
      time = (p.timeEn + " " + p.timeAr).toLowerCase(),
      serve = (p.serveEn + " " + p.serveAr).toLowerCase();
    if (/morning|الصباح/.test(time)) out.push("morning");
    if (/evening|المساء/.test(time)) out.push("evening");
    if (/iced|cold|بارد|ثلج/.test(serve)) out.push("iced");
    const cf = facts(p).find((f) => String(f[0]).toLowerCase() === "caffeine");
    if (cf) {
      const v = String(cf[1]).toLowerCase();
      if (v.trim() === "0 mg") out.push("caffeinefree");
      else if (v.includes("decaf")) out.push("decaf");
      else if (v.includes("present")) out.push("caffeine");
    }
    if (!out.some(k=>["caffeine","decaf","caffeinefree"].includes(k)) && ["arabic","specialty"].includes(p.cat)) out.push("caffeine");
    if(p.nameEn==="Nabta – Hibiscus") out.push("caffeinefree");
    return out;
  }
  function tagButton(k, filter = false) {
    const m = tagMeta[k];
    return `<button class="moodTag ${filter ? "filterTag" : ""}" type="button" data-tag="${k}" aria-label="${esc(t(m.en, m.ar))}" title="${esc(t(m.en, m.ar))}"><span aria-hidden="true">${icon(m.icon)}</span><b>${esc(t(m.en, m.ar))}</b></button>`;
  }
  /* Five sections. Coffee and tea each hold two branches. */
  const FAMILY={coffee:{def:"arabic",all:[["arabic","Arabic","عربية"],["specialty","Specialty","مختصة"]]},tea:{def:"tea",all:[["tea","Specialty","مختص"],["tea-daily","Everyday","عادي"]]}};
  const familyOf=(k)=>Object.keys(FAMILY).find((f)=>FAMILY[f].all.some((b)=>b[0]===k))||k;
  function categorySwitcher(active) {
    const on=familyOf(active),items=[["coffee","/coffee",t("Coffee","قهوة")],["tea","/tea",t("Tea","شاي")],["sparkling","/collection/sparkling",t("Sparkling","غازية")],["icecream","/icecream",t("Ice Cream","آيسكريم")],["juice","/juice",t("Juice","المعصرة")]];
    const branch=FAMILY[on]?`<div class="mjBranch" role="group" aria-label="${esc(t("Branches","الفروع"))}">${FAMILY[on].all.map(([k,e,a])=>`<button type="button" data-go="/collection/${k}" aria-pressed="${k===active}">${esc(t(e,a))}</button>`).join("")}</div>`:"";
    return `<nav class="categorySwitcher" aria-label="${esc(t("Collections", "الأقسام"))}">${items.map(([k,go,label])=>`<button type="button" class="${k===on?"active":""}" ${k===on?'aria-current="page" ':""}data-go="${go}"><span>${esc(label)}</span></button>`).join("")}</nav>${branch}`;
  }
  function setText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar() ? "rtl" : "ltr";
    app.dir = ar() ? "rtl" : "ltr";
    langBtn.textContent = ar() ? "EN" : "عربي";
    document.querySelector(".brandCopy").innerHTML = ar()
      ? 'مجموعة<br><b>الضيافة الخاصة</b><small class="mjRelease" dir="ltr" aria-label="Version 21.11.1">v21.11.1</small>'
      : 'PRIVATE<br><b>HOSPITALITY COLLECTION</b><small class="mjRelease" dir="ltr" aria-label="Version 21.11.1">v21.11.1</small>';
    const homeLabel = t("Home", "الرئيسية"),
      brandBtn = document.getElementById("brandBtn");
    brandBtn.setAttribute("aria-label", homeLabel);
    brandBtn.title = homeLabel;
    const map = {
      home: ["Home", "الرئيسية"],
      coffee: ["Coffee", "قهوة"],
      tea: ["Tea", "شاي"],
      spark: ["Sparkling", "غازية"],
      ice: ["Ice Cream", "آيسكريم"],
      juice: ["Juice", "المعصرة"],
    };
    document
      .querySelectorAll("[data-nav-label]")
      .forEach((x) => (x.textContent = t(...map[x.dataset.navLabel])));
  }
  function hero(k, title, desc, home = false) {
    const img = home ? `version-21/assets/home-banner-${ar()?"ar":"en"}.webp` : A.categories[k];
    return `<section class="hero interactiveHero" data-depth><img src="${img}" alt="${esc(title)}"><div class="shade"></div><div class="heroCopy"><div class="eyebrow">MJ · ${esc(t("Private Hospitality", "الضيافة الخاصة"))}</div><h1>${esc(title)}</h1><p class="lead">${esc(desc)}</p></div><button class="heroExplore" type="button" data-scroll-catalog>${esc(t("Explore the collection", "استكشف المجموعة"))}<span>↓</span></button></section>`;
  }
  function home() {
    const homeCategoryImages = {
      arabic: "assets/home-v3/arabic-mj-natural.webp",
      specialty: "assets/home-v2/specialty-mj.webp",
      tea: "assets/home-v2/tea-mj.webp",
      sparkling: "assets/home-v2/sparkling-mj-v2.webp",
    };
    /* One shelf per section, built from the catalogue: new kinds add tiles, never page length. */
    const tile=(go,img,name,sub="",big=false,extra="")=>`<button type="button" class="mjTile${big?" big":""}" data-go="${go}" ${extra}>${img?`<img src="${img}" alt="" loading="lazy" decoding="async">`:`<span class="mjTileIcon">${document.querySelector('.bottomNav [data-go="/tea"] svg')?.outerHTML||""}</span>`}<b>${esc(name)}</b>${sub?`<small>${esc(sub)}</small>`:""}</button>`;
    const kinds=(k)=>groupProducts(P.filter((p)=>p.cat===k)).sort((a,b)=>b.items.length-a.items.length).map((g)=>tile("/collection/"+k+"/"+slug(g.en),imageFor(g.items[0]),t(g.en,g.ar),t(g.items.length+" kinds",g.items.length===1?"نوع واحد":g.items.length===2?"نوعين":g.items.length+(g.items.length<11?" أنواع":" نوع"))));
    const pic=(r)=>r.image==="mango-slush-review"?"assets/mango-slush-review.webp":"version-21/assets/ice-"+r.image+".webp";
    const ices=(window.MJ_ICE_DATA?.recipes||[]).filter((r)=>r.image&&r.devices?.length),presses=window.MJ_JUICE_DATA?.recipes||[];
    const shelf=(name,tiles)=>`<section class="mjShelf"><h3>${esc(name)}</h3><div>${tiles.join("")}</div></section>`;
    const shelves=[
      shelf(t("Coffee","القهوة"),[tile("/collection/arabic","version-21/assets/mj-zill-set.webp",t("Arabic","عربية"),"",true),tile("/collection/specialty","version-21/assets/mj-corner-dark.webp",t("Specialty","مختصة"),"",true),...kinds("specialty")]),
      shelf(t("Tea","الشاي"),[tile("/collection/tea",homeCategoryImages.tea,t("Specialty","مختص"),"",true),tile("/collection/tea-daily","version-21/assets/mj-marahib-only.webp",t("Everyday","عادي"),"",true),...kinds("tea")]),
      shelf(t("Sparkling","الغازية"),[tile("/collection/sparkling",homeCategoryImages.sparkling,t("All sparkling","كل الغازية"),"",true),...kinds("sparkling")]),
      shelf(t("Ice Cream","الآيسكريم"),[tile("/icecream","assets/ice-category-approved.webp",t("All recipes","كل الوصفات"),"",true),...ices.slice(0,10).map((r)=>tile("/icecream/"+r.id,pic(r),t(r.title[1],r.title[0])))]),
      shelf(t("The Press","المعصرة"),[tile("/juice","version-21/assets/juice-banner-press-v4.webp",t("All recipes","كل الوصفات"),"",true),tile("/juice","version-21/assets/juice-recipe-mj-green-iced.webp",t("My recipes","وصفاتي"),"",true,"data-mine"),...presses.map((r)=>tile("/juice/"+r.id,"version-21/assets/"+r.imageAsset,t(r.title[1],r.title[0])))]),
    ].join("");
    const moods = ["morning", "evening", "caffeine", "caffeinefree", "iced"]
      .map((k) => {
        const m = tagMeta[k];
        return `<button class="moodTag homeMoodChoice" type="button" data-go="/discover/${k}"><span aria-hidden="true">${icon(m.icon)}</span><b>${esc(t(m.en, m.ar))}</b></button>`;
      })
      .join("");
    main.innerHTML =
      hero(
        "arabic",
        t("The art of hosting.", "فن الضيافة."),
        t(
          "To your taste. In every detail.",
          "على ذوقك. بكل تفاصيلها.",
        ),
        true,
      ) +
      `<section class="homeMoodBar" aria-label="${esc(t("Discover by mood", "اكتشف حسب المزاج"))}"><div class="eyebrow">${esc(t("Discover by mood", "اكتشف حسب المزاج"))}</div><div class="homeMoodChoices">${moods}</div></section><section class="section" id="catalog"><div class="sectionHead"><div><div class="eyebrow">${esc(t("The collection", "المجموعة"))}</div><h2 class="title">${esc(t("Choose your experience", "اختر تجربتك"))}</h2></div></div><div class="mjShelves">${shelves}</div></section>`;
    bindCommon();
  }
  function groupProducts(items) {
    const groups = [];
    for (const p of items) {
      let g = groups.find((x) => x.en === p.subEn);
      if (!g) {
        g = { en: p.subEn, ar: p.subAr, items: [] };
        groups.push(g);
      }
      g.items.push(p);
    }
    return groups;
  }
  function catalogPhotoBadges(p){
    const s=p.cuppingScore;
    const score=s?`<span class="mjCuppingBadge" aria-label="${esc(t('Published cupping score: ','تقييم التذوق المنشور: ')+s.value+' / 100')}"><strong>${esc(s.value)}</strong><span class="mjScoreCaption"><small>${esc(s.system||t('SCORE','التقييم'))}</small><span class="mjScoreScale">/100</span></span></span>`:'';
    const newest=p.isLatestAddition?`<span class="mjNewBadge">${esc(t('New','جديد'))}</span>`:'';
    return score+newest;
  }
  function productCard(p) {
    const tags = productTags(p)
      .map((k) => tagButton(k))
      .join("");
    return `<article class="productTile tiltCard" tabindex="0" role="button" data-product="${p._id}" data-tags="${productTags(p).join(" ")}"><div class="productImage">${visualFor(p)}${catalogPhotoBadges(p)}<span class="quickView">${esc(t("Quick view", "عرض سريع"))}</span></div><div class="productBody"><div class="productTitleRow"><h3>${esc(t(p.labelEn || p.nameEn, p.labelAr || p.nameAr))}</h3></div><div class="tagRail productTags">${tags}</div><p class="profile">${esc(t(p.profileEn, p.profileAr))}</p><p class="micro">${esc(t(p.serveEn, p.serveAr))} · ${esc(t(p.timeEn, p.timeAr))}</p></div></article>`;
  }
  const catalogSelections = new Map();
  const F = window.MJ_FILTERS;
  function filterRow(key,en,a,options,selected){
    if(!options.length)return '';
    return `<div class="mjFilterRow"><h4>${esc(t(en,a))}</h4><div class="mjFilterChoices" role="group" aria-label="${esc(t(en,a))}">${options.map(o=>`<button type="button" data-facet="${key}" data-value="${esc(o.value)}" aria-pressed="${selected[key]?.includes(o.value)||false}" class="mjFilterChip ${selected[key]?.includes(o.value)?'active':''}">${esc(t(o.en,o.ar))}<small>${o.count}</small></button>`).join('')}</div></div>`;
  }
  function filterBar(k) {
    const items=P.filter(p=>!k||p.cat===k), selected=catalogSelections.get(route())||{};
    const values=p=>F.beverage(p,productTags(p));
    const row=(key,en,a,ordered)=>{
      const represented=key==='stock'?['available','out','unset']:[...new Set(items.flatMap(p=>values(p)[key]||[]))];
      const keys=ordered?ordered.filter(v=>represented.includes(v)):represented;
      if(!keys.length)return '';
      const opts=keys.map(value=>{
        const item=items.find(p=>(values(p)[key]||[]).includes(value));
        const label=key==='brand'?[F.brand(item).ar,F.brand(item).en]:key==='category'?[C[value].ar,C[value].en]:key==='kind'?[item.subAr,item.subEn]:F.labels[value]||[value,value];
        return {value,ar:label[0],en:label[1],count:items.filter(p=>(values(p)[key]||[]).includes(value)).length};
      });
      if(opts.length===1&&key!=='newness')return `<div class="hfConstant"><small>${esc(t(en,a))}</small><span>${esc(t(opts[0].en,opts[0].ar))}</span></div>`;
      const count=selected[key]?.length||0;
      return `<details class="hfFacet" data-hf-facet="${key}"><summary><span>${esc(t(en,a))}</span><b data-hf-value>${count?esc(opts.filter(o=>selected[key]?.includes(o.value)).map(o=>t(o.en,o.ar)).join('، ')):esc(t('All','الكل'))}</b><i>⌄</i></summary><div class="hfPopover">${filterRow(key,en,a,opts,selected)}</div></details>`;
    };
    const families=k?F.familyOrder[k]:[...new Set(Object.values(F.familyOrder).flat())];
    const maker=row('brand',k==='specialty'?'Roaster':'Company',k==='specialty'?'المحمصة':'الشركة');
    const type=k==='arabic'?'':row('kind',k==='specialty'?'Origin':'Type',k==='specialty'?'المنشأ':'النوع');
    const sensory=row('sensory','Flavour',k==='arabic'?'البهارات':'النكهة',families);
    const process=k==='specialty'?row('process','Processing','المعالجة',['washed','natural','honey','anaerobic','infused','cofermented','semiwashed','dq','processUnknown']):'';
    const roast=k==='specialty'?row('roast','Roast degree','درجة التحميص',['light','medium','mediumdark','dark','city','level3of5','roastUnknown']):k==='arabic'?row('arabicRoast','Roast degree','درجة التحميص'):'';
    const extra=process+(k==='arabic'?'':roast)+sensory+(['specialty','tea'].includes(k)?row('temperature','Serving','التقديم',['hot','iced'])+row('caffeine','Caffeine','الكافيين',['caffeine','decaf','caffeinefree']):'')+(k==='specialty'?row('preparation','Preparation','طريقة التحضير'):'' )+row('stock','Availability','التوفر',['available','out','unset']);
    return `<section class="filterDock mjFilters hfDock" aria-label="${esc(t('Product filters','فلاتر المنتجات'))}"><div class="hfMain">${maker}${k==='arabic'?roast:type}<details class="hfMore"><summary>${esc(t('More filters','المزيد'))} +</summary><div class="hfExtra">${extra}<button type="button" class="hfDone" data-hf-done>${esc(t('Done','تم'))}</button></div></details>${items.some(p=>p.isLatestAddition)?`<button type="button" class="hfNewest" data-facet="newness" data-value="latest" aria-pressed="${selected.newness?.includes('latest')||false}">${esc(t('New','الجديد'))}</button>`:''}</div><div class="hfBottom"><b id="resultCount" role="status" aria-live="polite"></b><button class="clearFilters" type="button" data-clear-filters>${esc(t('Clear','مسح'))}</button></div><div class="hfSelected" data-hf-selected></div></section>`;
  }

  function collection(k, preFilter) {
    if (k === "tea-daily") {
      main.innerHTML = hero("tea", t("Everyday tea", "الشاي العادي"), t("Marahib hospitality", "ضيافة مراحب")) + categorySwitcher(k) + `<img class="mjSoonPic" src="version-21/assets/mj-marahib-only.webp" alt=""><p class="mjSoon">${esc(t("Marahib teas will appear here.", "أنواع شاي ضيافة مراحب تنضاف هني."))}</p>`;
      return bindCommon();
    }
    const c = C[k];
    if (!c) return home();
    const items = P.filter((p) => p.cat === k),
      groups = groupProducts(items);
    const body =
      k === "arabic"
        ? `<section class="directProducts"><div class="groupHeader static"><div><span class="eyebrow">${esc(t("Arabic collection", "مجموعة القهوة العربية"))}</span><h2>${esc(t("Arabic coffee", "القهوة العربية"))}</h2></div><span class="groupCount">${items.length}</span></div><div class="productGrid">${items.map(productCard).join("")}</div></section>`
        : groups
            .map(
              (g, i) =>
                `<details class="collectionGroup" open data-group><summary><div><span class="eyebrow">${i + 1}</span><h2>${esc(t(g.en, g.ar))}</h2></div><div class="summaryMeta"><span class="groupCount">${g.items.length}</span><span class="accordionIcon">⌄</span></div></summary><div class="productGrid">${g.items.map(productCard).join("")}</div></details>`,
            )
            .join("");
    main.innerHTML =
      hero(k, t(c.en, c.ar), t(c.subEn, c.subAr)) +
      categorySwitcher(k) +
      `<section class="section catalogSection" id="catalog">${filterBar(k)}<div class="catalogTools"><div><div class="eyebrow">${esc(t("All products", "كل المنتجات"))}</div><h2 class="title">${esc(t("Explore without leaving the page", "اكتشف من دون مغادرة الصفحة"))}</h2></div>${k === "arabic" ? "" : `<button class="btn" type="button" data-toggle-groups>${esc(t("Close all", "إغلاق الكل"))}</button>`}</div><div class="groupsWrap">${body}</div><p class="emptyState" hidden>${esc(t("No products match these filters.", "لا توجد منتجات تطابق هذه الفلاتر."))}</p></section>`;
    bindCommon();
    bindCatalog(preFilter);
  }
  function all(preFilter) {
    main.innerHTML = `<section class="searchHero"><div class="eyebrow">${esc(t("Full collection", "المجموعة الكاملة"))}</div><h1 class="title">${esc(t("Find your next experience", "ابحث عن تجربتك القادمة"))}</h1><label class="searchBox"><span>⌕</span><input id="q" type="search" autocomplete="off" placeholder="${esc(t("Search by product, origin or flavour…", "ابحث بالمنتج أو المنشأ أو النكهة…"))}"></label></section><section class="section catalogSection" id="catalog">${filterBar()}<div class="groupsWrap">${order
      .map(
        (k) =>
          `<details class="collectionGroup" open data-group><summary><div><span class="eyebrow">MJ</span><h2>${esc(t(C[k].en, C[k].ar))}</h2></div><div class="summaryMeta"><span class="groupCount">${P.filter((p) => p.cat === k).length}</span><span class="accordionIcon">⌄</span></div></summary><div class="productGrid">${P.filter(
            (p) => p.cat === k,
          )
            .map(productCard)
            .join("")}</div></details>`,
      )
      .join(
        "",
      )}</div><p class="emptyState" hidden>${esc(t("No matching products.", "لا توجد منتجات مطابقة."))}</p></section>`;
    bindCommon();
    bindCatalog(preFilter, true);
  }
  function hotspotLabels(p) {
    return t(p.profileEn, p.profileAr)
      .split("·")
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 3);
  }
  function recipeMarkup(p) {
    const s = p._source,
      b = s?.brew,
      badge = s?.verified
        ? t("Official source verified", "موثق من المصدر الرسمي")
        : t("Needs package verification", "يحتاج تحقق من العبوة");
    const source = s?.source
      ? `<a class="sourceLink" href="${esc(s.source)}" target="_blank" rel="noopener">${esc(t("View official source", "عرض المصدر الرسمي"))}</a>`
      : "";
    if (!b) {
      const device = p.cat === "specialty" ? "xBloom Studio + Omni Dripper 2" : p.cat === "tea" ? "xBloom Studio + Omni Tea Brewer" : p.cat === "sparkling" ? t("Manual bar + MJ soda siphon", "تحضير يدوي + سيفون MJ") : t("Arabic coffee brewer / dallah", "جهاز القهوة العربية / الدلة");
      return `<section class="recipeCard pendingRecipe"><div class="recipeHead"><div><span class="eyebrow">${esc(t("Recipe & device", "الوصفة والجهاز"))}</span><h3>${esc(device)}</h3></div><span class="sourceBadge pending">${esc(badge)}</span></div><p><b>${esc(t("Workflow:", "آلية العمل:"))}</b> ${esc(t("Prepare on the named device after validating the product-specific dose, water, temperature and timing from the package or saved device recipe.", "يُحضّر على الجهاز الموضح بعد اعتماد جرعة المنتج والماء والحرارة والوقت من العبوة أو وصفة الجهاز المحفوظة."))}</p><p>${esc(t("Exact device settings are not published in an official source yet. No values have been guessed. Add the photographed package or a saved xBloom recipe to validate this profile.", "إعدادات الجهاز الدقيقة غير منشورة في مصدر رسمي حتى الآن، ولم نضع أي أرقام بالتخمين. أضف صورة العبوة أو وصفة xBloom المحفوظة لاعتماد هذا الملف."))}</p>${source}</section>`;
    }
    const volumes = [120, 240, 360]
      .map((v) => {
        const grams = ((b.gpl * v) / 1000)
          .toFixed(2)
          .replace(/0$/, "")
          .replace(/\.0$/, "");
        const steeps = v / 120;
        return `<button class="volumeProfile" type="button" data-recipe-volume="${v}" data-dose="${grams}" data-temp="${b.temp}" data-time="${esc(b.time)}"><b>${v} ml</b><span>${grams} g</span><span>${b.temp}°C</span><span>${esc(b.time)}</span><small>${steeps} ${esc(t(steeps === 1 ? "steep" : "steeps", steeps === 1 ? "نقعة" : "نقعات"))}</small></button>`;
      })
      .join("");
    return `<section class="recipeCard"><div class="recipeHead"><div><span class="eyebrow">${esc(t("Recipe & device", "الوصفة والجهاز"))}</span><h3>${esc(b.device)}</h3></div><span class="sourceBadge">${esc(badge)}</span></div><p class="recipeNote">${esc(t("Amounts are scaled directly from the manufacturer’s official grams-per-litre preparation. Omni Tea Brewer capacity is 160 ml; 240/360 ml are presented as two/three 120 ml steeps.", "الكميات محسوبة مباشرة من معيار الغرام لكل لتر المنشور رسميًا من الشركة. سعة Omni Tea Brewer هي 160 مل؛ ويعرض 240/360 مل كنقعتين/ثلاث نقعات بحجم 120 مل."))}</p><div class="volumeProfiles">${volumes}</div><div class="recipeActions"><button class="recipeCopy" type="button" data-copy-recipe>${esc(t("Copy selected settings", "نسخ الإعدادات المختارة"))}</button><a class="recipeOpen" href="${esc(S.xbloom.app)}" target="_blank" rel="noopener">${esc(t("Open xBloom app", "فتح تطبيق xBloom"))}</a></div><p class="deviceDisclosure">${esc(t(S.xbloom.noteEn, S.xbloom.noteAr))}</p>${source}</section>`;
  }
  function modalMarkup(p) {
    const fs = facts(p),
      labels = hotspotLabels(p),
      tags = productTags(p)
        .map((k) => tagButton(k))
        .join("");
    const dots = labels
      .map(
        (x, i) =>
          `<button class="hotspot hs${i + 1}" type="button" aria-label="${esc(x)}"><i></i><span>${esc(x)}</span></button>`,
      )
      .join("");
    let fhtml = fs.length
      ? fs
          .map(
            (f) =>
              `<div class="fact"><div class="factKey">${esc(t(f[0], f[2]))}</div><div class="factVal">${esc(t(f[1], f[3]))}</div></div>`,
          )
          .join("")
      : `<div class="fact"><div class="factKey">${esc(t("Reference", "المرجع"))}</div><div class="factVal">${esc(t("Documented collection profile", "ملف المجموعة الموثق"))}</div></div>`;
    fhtml += `</div><div class="facts">`;
    return `<div class="modalBackdrop" data-close-modal></div><section class="productModal" data-product-id="${p._id}" role="dialog" aria-modal="true" aria-label="${esc(t(p.labelEn || p.nameEn, p.labelAr || p.nameAr))}"><nav class="detailPager productPager" aria-label="${esc(t("Browse products","التنقل بين المنتجات"))}"><button type="button" data-modal-prev>‹ ${esc(t("Previous","السابق"))}</button><span>${esc(t("Current results","النتائج الحالية"))}</span><button type="button" data-modal-next>${esc(t("Next","التالي"))} ›</button></nav><div class="dragHandle" aria-hidden="true"></div><button class="modalClose" type="button" data-close-modal aria-label="${esc(t("Close", "إغلاق"))}">×</button><div class="modalVisual" data-modal-visual>${visualFor(p, true)}${dots}<div class="visualHint">${esc(t("Touch the flavour points", "المس نقاط النكهة"))}</div></div><div class="modalContent"><div class="eyebrow">${esc(t(C[p.cat].en, C[p.cat].ar))} · ${esc(t(p.subEn, p.subAr))}</div><div class="modalTitleRow"><h2>${esc(t(p.labelEn || p.nameEn, p.labelAr || p.nameAr))}</h2></div><div class="tagRail modalTags">${tags}</div><p class="profile">${esc(t(p.profileEn, p.profileAr))}</p><p class="story">${esc(t(p.descEn, p.descAr))}</p><div class="experience"><div class="xp"><small>${esc(t("Best serve", "أفضل تقديم"))}</small><div>${esc(t(p.serveEn, p.serveAr))}</div></div><div class="xp"><small>${esc(t("Best time", "أفضل وقت"))}</small><div>${esc(t(p.timeEn, p.timeAr))}</div></div></div><div class="facts">${fhtml}</div><div class="modalNav"><button type="button" data-modal-prev>← ${esc(t("Previous", "السابق"))}</button><button type="button" data-modal-next>${esc(t("Next", "التالي"))} →</button></div></div></section>`;
  }
  function openModal(id, push = true) {
    const p = P.find((x) => x._id === id);
    if (!p) return;
    window.MJ_LOADING?.start();
    if (!modalProduct) lastFocus = document.activeElement;
    modalProduct = p;
    if (push) modalFromHistory = true;
    let root = document.getElementById("modalRoot");
    if (!root) {
      root = document.createElement("div");
      root.id = "modalRoot";
      document.body.appendChild(root);
    }
    root.innerHTML = modalMarkup(p);
    root.className = "modalRoot open";
    if (!document.body.classList.contains("modalOpen")) {
      lockedScroll = scrollY;
      document.body.style.top = `-${lockedScroll}px`;
      document.body.classList.add("modalOpen");
    }
    if (push) history.pushState({ mjModal: id }, "");
    bindModal();
    const ordered=window.MJ_NAV?.visible()||[], at=ordered.indexOf(p._id);
    root.querySelector(".productPager span").textContent=(at+1)+" / "+ordered.length;
    root.querySelectorAll(".productPager button").forEach(b=>b.disabled=ordered.length<2);
    const panel=root.querySelector(".productModal"); panel.scrollTop=0;
    root.querySelector(".modalClose")?.focus({preventScroll:true});
    window.MJ_LOADING?.ready(root);
  }
  function closeModal(useHistory = true) {
    const root = document.getElementById("modalRoot");
    if (!root?.classList.contains("open")) return;
    window.MJ_LOADING?.start();
    root.classList.remove("open");
    document.body.classList.remove("modalOpen");
    document.body.style.top = "";
    scrollTo(0, lockedScroll);
    modalProduct = null;
    window.MJ_LOADING?.ready(main);
    setTimeout(() => {
      if (!root.classList.contains("open")) { root.innerHTML = ""; lastFocus?.focus?.({preventScroll:true}); }
    }, 280);
    if (useHistory && modalFromHistory) {
      modalFromHistory = false;
      history.back();
    }
  }
  window.MJ_NAV={open:id=>openModal(id,false),close:()=>closeModal(),visible:()=>[...document.querySelectorAll(".productTile:not([hidden])")].map(e=>e.dataset.product),current:()=>modalProduct?._id};
  function moveModal(dir) {
    if (!modalProduct) return;
    const visible = [...document.querySelectorAll(".productTile:not([hidden])")]
      .map((x) => P.find((p) => p._id === x.dataset.product))
      .filter(Boolean);
    let i = visible.findIndex((p) => p._id === modalProduct._id);
    if (i < 0) return;
    openModal(visible[(i + dir + visible.length) % visible.length]._id, false);
  }
  function bindModal() {
    const root = document.getElementById("modalRoot");
    root
      .querySelectorAll("[data-close-modal]")
      .forEach((x) => (x.onclick = () => closeModal()));
    root.querySelectorAll("[data-modal-prev]").forEach(b=>b.onclick=()=>moveModal(-1));
    root.querySelectorAll("[data-modal-next]").forEach(b=>b.onclick=()=>moveModal(1));
    root.querySelectorAll(".hotspot").forEach(
      (x) =>
        (x.onclick = () => {
          root
            .querySelectorAll(".hotspot")
            .forEach((y) => y.classList.toggle("active", x === y));
        }),
    );
    const volumes = [...root.querySelectorAll("[data-recipe-volume]")];
    if (volumes.length) {
      volumes[0].classList.add("active");
      volumes.forEach(
        (x) =>
          (x.onclick = () =>
            volumes.forEach((y) => y.classList.toggle("active", x === y))),
      );
    }
    root.querySelector("[data-copy-recipe]")?.addEventListener("click", async (e) => {
      const x = root.querySelector("[data-recipe-volume].active") || volumes[0],
        p = modalProduct,
        b = p?._source?.brew;
      if (!x || !b) return;
      const recipe = `${t(p.labelEn || p.nameEn, p.labelAr || p.nameAr)}\n${b.device}\n${x.dataset.recipeVolume} ml · ${x.dataset.dose} g · ${x.dataset.temp}°C · ${x.dataset.time}\n${t("Open xBloom app, connect by Bluetooth, then tap Start.", "افتح تطبيق xBloom، اتصل عبر Bluetooth، ثم اضغط Start.")}`;
      try {
        await navigator.clipboard.writeText(recipe);
        e.currentTarget.textContent = t("Copied", "تم النسخ");
      } catch {
        e.currentTarget.textContent = t("Copy failed", "تعذر النسخ");
      }
    });
    const sheet = root.querySelector(".productModal");
    let start = 0,
      drag = false;
    sheet.addEventListener("pointerdown", (e) => {
      if (innerWidth > 699 || e.target.closest("button")) return;
      start = e.clientY;
      drag = true;
      sheet.setPointerCapture(e.pointerId);
    });
    sheet.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const d = Math.max(0, e.clientY - start);
      sheet.style.transform = `translateY(${d}px)`;
    });
    sheet.addEventListener("pointerup", (e) => {
      if (!drag) return;
      const d = e.clientY - start;
      drag = false;
      sheet.style.transform = "";
      if (d > 100) closeModal();
    });
  }
  function bindCatalog(preFilter, withSearch = false) {
    const active = new Set(preFilter ? [preFilter] : []), tiles=[...document.querySelectorAll('.productTile')];
    const key=route(),selected=catalogSelections.get(key)||{};
    catalogSelections.set(key,selected);
    if(preFilter){const dimension=['caffeine','decaf','caffeinefree'].includes(preFilter)?'caffeine':preFilter==='iced'?'temperature':'time';selected[dimension]=[preFilter];}
    if(withSearch)document.getElementById('q').value=selected.query||'';
    function run(){
      const q=withSearch?(document.getElementById('q').value||'').trim().toLowerCase():'';
      selected.query=q;
      const facets=Object.fromEntries(Object.entries(selected).filter(([k])=>k!=='query'));
      let visible=0;
      tiles.forEach(tile=>{
        const p=P.find(p=>p._id===tile.dataset.product),values=F.beverage(p,productTags(p));
        const searchOk=!q||[p.nameEn,p.nameAr,p.labelEn,p.labelAr,p.subEn,p.subAr,p.profileEn,p.profileAr,p.descEn,p.descAr].join(' ').toLowerCase().includes(q);
        tile.hidden=!(F.matches(values,facets)&&searchOk);if(!tile.hidden)visible++;
      });
      document.querySelectorAll('[data-group]').forEach(g=>g.hidden=![...g.querySelectorAll('.productTile')].some(x=>!x.hidden));
      document.getElementById('resultCount').textContent=t(`${visible} of ${tiles.length} products`,`${visible} من ${tiles.length} منتج`);
      document.querySelector('.emptyState').hidden=visible>0;
      document.querySelectorAll('[data-hf-facet]').forEach(detail=>{
        const key=detail.dataset.hfFacet,on=selected[key]||[];
        const buttons=[...detail.querySelectorAll('[data-facet]')].filter(b=>on.includes(b.dataset.value));
        detail.querySelector('[data-hf-value]').textContent=buttons.length?buttons.map(b=>b.childNodes[0].textContent).join('، '):t('All','الكل');
        detail.classList.toggle('hfHasSelection',buttons.length>0);
      });
      const activeRoot=document.querySelector('[data-hf-selected]');
      if(activeRoot){activeRoot.innerHTML=Object.entries(selected).filter(([k,v])=>k!=='query'&&v.length).flatMap(([key,vs])=>vs.map(value=>{
        const source=[...document.querySelectorAll('[data-facet]')].find(b=>b.dataset.facet===key&&b.dataset.value===value);
        const name=source?.childNodes[0]?.textContent||value;
        return `<button type="button" data-hf-remove="${esc(key)}" data-hf-remove-value="${esc(value)}">${esc(name)} ×</button>`;
      })).join('');activeRoot.querySelectorAll('[data-hf-remove]').forEach(b=>b.onclick=()=>{selected[b.dataset.hfRemove]=(selected[b.dataset.hfRemove]||[]).filter(v=>v!==b.dataset.hfRemoveValue);run()});}
      document.querySelectorAll('[data-facet]').forEach(button=>{
        const on=selected[button.dataset.facet]?.includes(button.dataset.value)||false;
        button.classList.toggle('active',on);button.setAttribute('aria-pressed',on);
      });
    }
    document.querySelectorAll('[data-facet]').forEach(button=>button.onclick=()=>{
      const {facet,value}=button.dataset,current=selected[facet]||[];
      selected[facet]=current.includes(value)?current.filter(x=>x!==value):[...current,value];run();
    });
    // Existing product badges operate the corresponding new filter row.
    document.querySelectorAll('.productTile .moodTag').forEach(button=>button.onclick=e=>{
      e.stopPropagation();const value=button.dataset.tag,facet=['caffeine','decaf','caffeinefree'].includes(value)?'caffeine':value==='iced'?'temperature':'time';
      const target=[...document.querySelectorAll('[data-facet]')].find(b=>b.dataset.facet===facet&&b.dataset.value===value);target?.click();
    });
    document.querySelector('[data-clear-filters]').onclick=()=>{Object.keys(selected).forEach(k=>delete selected[k]);active.clear();if(withSearch)document.getElementById('q').value='';run();};
    if(withSearch)document.getElementById('q').addEventListener('input',run);
    document
      .querySelector("[data-toggle-groups]")
      ?.addEventListener("click", (e) => {
        const gs = [...document.querySelectorAll("[data-group]")],
          open = gs.some((g) => g.open);
        gs.forEach((g) => (g.open = !open));
        e.currentTarget.textContent = open
          ? t("Open all", "فتح الكل")
          : t("Close all", "إغلاق الكل");
      });
    document.querySelectorAll("[data-group]").forEach((g) => {
      const key = `mj_group_${route()}_${g.querySelector("h2")?.textContent}`;
      const saved = sessionStorage.getItem(key);
      if (saved !== null) g.open = saved === "1";
      g.addEventListener("toggle", () =>
        sessionStorage.setItem(key, g.open ? "1" : "0"),
      );
    });
    document.querySelectorAll('.hfFacet').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.hfFacet').forEach(other=>{if(other!==d)other.open=false})}));
    window.hfStockAbort?.abort();window.hfStockAbort=new AbortController();document.addEventListener('mj-stock-change',run,{signal:window.hfStockAbort.signal});
    run();
  }
  function bindCommon() {
    document.querySelectorAll("[data-go]").forEach((x) => {
      x.onclick = () => go(x.dataset.go);
      x.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go(x.dataset.go);
        }
      };
    });
    document.querySelectorAll("[data-product]").forEach((x) => {
      x.onclick = (e) => {
        if (!e.target.closest(".moodTag")) openModal(x.dataset.product);
      };
      x.onkeydown = (e) => {
        if (
          (e.key === "Enter" || e.key === " ") &&
          !e.target.closest(".moodTag")
        ) {
          e.preventDefault();
          openModal(x.dataset.product);
        }
      };
    });
    document.querySelectorAll(".productTile .moodTag").forEach(
      (x) =>
        (x.onclick = (e) => {
          e.stopPropagation();
          const dock = document.querySelector(
            `.filterTag[data-tag="${x.dataset.tag}"]`,
          );
          dock?.click();
          dock?.scrollIntoView({ behavior: "smooth", block: "center" });
        }),
    );
    document
      .querySelector("[data-scroll-catalog]")
      ?.addEventListener("click", () =>
        document
          .getElementById("catalog")
          ?.scrollIntoView({ behavior: "smooth" }),
      );
    document.querySelectorAll(".tiltCard").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (matchMedia("(pointer:coarse)").matches) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty(
          "--rx",
          `${((e.clientY - r.top) / r.height - 0.5) * -4}deg`,
        );
        card.style.setProperty(
          "--ry",
          `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`,
        );
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
    document.querySelectorAll(".categoryCard").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${(x - 0.5) * -14}px`);
        card.style.setProperty("--my", `${(y - 0.5) * -12}px`);
        card.style.setProperty("--gx", `${x * 100}%`);
        card.style.setProperty("--gy", `${y * 100}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--mx", "0px");
        card.style.setProperty("--my", "0px");
      });
      card.addEventListener("pointerdown", () => card.classList.add("pressed"));
      card.addEventListener("pointerup", () =>
        card.classList.remove("pressed"),
      );
      card.addEventListener("pointercancel", () =>
        card.classList.remove("pressed"),
      );
    });
    const reveals = document.querySelectorAll(".revealCard");
    if (reveals.length) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.16 },
      );
      reveals.forEach((x, i) => {
        x.style.setProperty("--delay", `${i * 80}ms`);
        observer.observe(x);
      });
    }
    const ih = document.querySelector(".interactiveHero");
    ih?.addEventListener("pointermove", (e) => {
      if (matchMedia("(pointer:coarse)").matches) return;
      const r = ih.getBoundingClientRect();
      ih.style.setProperty(
        "--hx",
        `${((e.clientX - r.left) / r.width - 0.5) * -9}px`,
      );
      ih.style.setProperty(
        "--hy",
        `${((e.clientY - r.top) / r.height - 0.5) * -7}px`,
      );
    });
    ih?.addEventListener("pointerleave", () => {
      ih.style.setProperty("--hx", "0px");
      ih.style.setProperty("--hy", "0px");
    });
  }
  function render() {
    if(renderedRoute!==null && renderedRoute!==route()) window.MJ_LOADING?.start();
    window.hfStockAbort?.abort();
    if(renderedRoute)routePositions.set(renderedRoute,scrollY);
    setText();
    const r = route(),
      a = r.split("/").filter(Boolean);
    back.hidden = r === "/";
    document.querySelectorAll(".bottomNav button").forEach((b) => {
      const x = b.dataset.active;
      b.classList.toggle("active", x === "/" ? r === "/" : FAMILY[x.slice(1)] ? r === x || FAMILY[x.slice(1)].all.some((f) => r === "/collection/" + f[0] || r.startsWith("/collection/" + f[0] + "/")) : r.startsWith(x));
    });
    document.documentElement.classList.remove("iceRoute","juiceRoute");
    if (a[0] === "juice") window.MJ_JUICE.render({lang,main,go,categorySwitcher},a[1]);
    else if (a[0] === "icecream") window.MJ_ICE.render({lang,main,go,categorySwitcher},a[1]);
    else if (r === "/") home();
    else if (FAMILY[a[0]] && !a[1]) collection(FAMILY[a[0]].def);
    else if (a[0] === "collection" && a[1]) { collection(a[1]); if (a[2]) setTimeout(() => { const g=groupProducts(P.filter((p)=>p.cat===a[1])).find((x)=>slug(x.en)===a[2]),d=g&&[...main.querySelectorAll("[data-group]")].find((x)=>x.querySelector("h2")?.textContent===t(g.en,g.ar)); if(d){d.open=true;scrollTo({top:d.getBoundingClientRect().top+scrollY-90,behavior:"smooth"});} }, 260); }
    else if (a[0] === "discover" && a[1]) all(a[1]);
    else if (a[0] === "all") all();
    else home();
    const y=routePositions.get(r)||0; renderedRoute=r;
    scrollTo({top:y,behavior:"instant"});
    requestAnimationFrame(()=>scrollTo({top:y,behavior:"instant"}));
    window.MJ_LOADING?.ready(main);
  }
  back.onclick = () => (history.length > 1 ? history.back() : go("/"));
  document.getElementById("brandBtn").onclick = () => go("/");
  searchBtn.onclick = () => { if(route().startsWith("/icecream")){go("/icecream");document.getElementById("iceQuery")?.focus();}else go("/all"); };
  langBtn.onclick = () => {
    lang = ar() ? "en" : "ar";
    localStorage.setItem("mj_lang", lang);
    const currentModal=modalProduct?._id, modalY=document.querySelector(".productModal")?.scrollTop||0;
    if(currentModal){setText();openModal(currentModal,false);document.querySelector(".productModal").scrollTop=modalY;}else render();
  };
  document
    .querySelectorAll(".bottomNav [data-go]")
    .forEach((b) => (b.onclick = () => go(b.dataset.go)));
  addEventListener("hashchange", () => document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches ? document.startViewTransition(render) : render());
  addEventListener("popstate", () => {
    if (modalProduct) closeModal(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalProduct) closeModal();
    if (!e.target.closest("input,textarea,select,[contenteditable]") && !document.querySelector("dialog[open]") && e.key === "ArrowLeft" && modalProduct) moveModal(-1);
    if (!e.target.closest("input,textarea,select,[contenteditable]") && !document.querySelector("dialog[open]") && e.key === "ArrowRight" && modalProduct) moveModal(1);
  });

  render();
})();

