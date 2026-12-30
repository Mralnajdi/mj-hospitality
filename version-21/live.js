/* Suggested recipes in every banner, and the site's motion. */
(()=>{
const ar=()=>document.documentElement.lang!=='en',T=(a,e)=>ar()?a:e,L=v=>Array.isArray(v)?v[ar()?0:1]:v;
const calm=()=>!!window.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const KEY='mj.suggest.v1',state=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}},put=(id,v)=>{const s=state();s[id]=v;try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}};
const mj=['اقتراح MJ للتجربة','An MJ suggestion to try'];
const S=[
{id:'saffron-dawn',at:'arabic',name:['فجر الزعفران','Saffron Dawn'],line:['شقرا بالهيل، والزعفران آخر شي','Blonde roast with cardamom, saffron at the very end'],img:'version-21/assets/hd-kenya.webp',by:mj,
 items:[['قهوة شقرا','Blonde coffee','30 غ','30 g'],['ماي','Water','900 مل','900 ml'],['هيل مطحون خشن','Coarse cardamom','5 غ','5 g'],['زعفران','Saffron','0.2 غ','0.2 g']],
 steps:[['انقع الزعفران بملعقتين ماي حار 10 دقايق.','Bloom the saffron in two spoons of hot water for 10 minutes.'],['اغلِ الماي وحط القهوة، وخلها على نار هادية 10 دقايق.','Boil the water, add the coffee and simmer gently for 10 minutes.'],['شيلها من النار، حط الهيل، وغطها 5 دقايق.','Off the heat, add the cardamom and cover for 5 minutes.'],['صفّها بالدلة، وزيد الزعفران بمايه.','Strain into the dallah and add the saffron with its water.']]},
{id:'world-champion-2026',at:'specialty',name:['بطل العالم','World Champion'],line:['وصفة الفائز ببطولة العالم للتقطير 2026','The winning World Brewers Cup recipe, 2026'],img:'version-20/assets/serving-laplata.webp',by:['ناس جعفر · ماليزيا · بطولة العالم للتقطير 2026','Nas Jaafar · Malaysia · World Brewers Cup 2026'],link:'https://pourist.app/en/recipes/nas-jaafar-wbrc-2026-winning-recipe',
 items:[['قهوة مختصة فاكهية','Fruity specialty coffee','15 غ','15 g'],['ماي · 92°','Water · 92°C','200 مل','200 ml'],['طحنة','Grind','متوسطة لخشنة','medium-coarse']],
 steps:[['صب 100 مل دائري والتصفية مفتوحة، تخلص قبل الدقيقة.','Pour 100 ml in circles with the valve open; it drains within a minute.'],['عند الدقيقة سكّر الصمام وصب الـ100 الثانية.','At 1:00 close the valve and pour the second 100 ml.'],['خلها تنقع لين الدقيقة 2:00، وافتح الصمام.','Steep until 2:00, then open the valve.'],['تخلص عند 2:10. قمعك بدون صمام؟ صبها على دفعتين، والنتيجة تكون أخف من الأصل.','Done at 2:10. No valve? Pour in two halves; expect a lighter cup than the original.']]},
{id:'jasmine-night',at:'tea',name:['ليل الياسمين','Jasmine Night'],line:['لفائف ياسمين باردة، لايم ونعناع','Iced jasmine pearls, lime and mint'],img:'version-21/assets/tea-pearls.png',by:mj,
 items:[['لفائف الياسمين الملكي','Royal jasmine pearls','6 غ','6 g'],['ماي · 80°','Water · 80°C','200 مل','200 ml'],['ثلج','Ice','150 غ','150 g'],['عصير لايم','Lime juice','5 مل','5 ml'],['نعناع','Mint','4 ورقات','4 leaves']],
 steps:[['انقع اللفائف 3 دقايق بماي 80°.','Steep the pearls for 3 minutes at 80°C.'],['صفّها مباشرة على الثلج.','Strain straight over the ice.'],['زيد اللايم، وافرك النعناع بيدك وحطه فوق.','Add the lime, clap the mint and lay it on top.']]},
{id:'hibiscus-ruby',at:'sparkling',name:['ياقوت','Ruby'],line:['كركديه فوّار، خيار ولايم','Sparkling hibiscus, cucumber and lime'],img:'assets/products-v2/32-hibiscus-v2.webp',by:mj,
 items:[['كركديه ناشف','Dried hibiscus','5 غ','5 g'],['ماي مغلي','Boiling water','100 مل','100 ml'],['شراب سكر','Sugar syrup','15 مل','15 ml'],['عصير لايم','Lime juice','10 مل','10 ml'],['ماي فوّار بارد','Cold sparkling water','150 مل','150 ml'],['شريحة خيار طويلة','Cucumber ribbon','1','1']],
 steps:[['انقع الكركديه 8 دقايق، صفّه وبرّده.','Steep the hibiscus 8 minutes, strain and chill.'],['لف الخيار داخل الكاس وعبّه ثلج.','Line the glass with cucumber and fill with ice.'],['صب الكركديه والشراب واللايم وحرّك.','Add hibiscus, syrup and lime, and stir.'],['زيد الفوّار بهدوء على ظهر الملعقة.','Top gently with sparkling water over the back of a spoon.']]},
{id:'date-treasure',at:'icecream',name:['كنز النخيل','Palm Treasure'],line:['تمر وهيل، ونهاية طحينة','Dates and cardamom with a tahini finish'],img:'version-21/assets/ice-dates.webp',by:mj,
 items:[['حليب كامل الدسم','Whole milk','300 مل','300 ml'],['كريمة خفق','Whipping cream','100 مل','100 ml'],['تمر بدون نوى','Pitted dates','90 غ','90 g'],['طحينة','Tahini','20 غ','20 g'],['هيل ناعم','Fine cardamom','1 غ','1 g'],['ملح','Salt','رشة','a pinch']],
 steps:[['سخّن الحليب وانقع التمر فيه 10 دقايق.','Warm the milk and soak the dates for 10 minutes.'],['اخلط الكل لين ينعم، وصفّه بالعلبة.','Blend everything smooth and strain into the tub.'],['جمّده 24 ساعة على سطح مستوي.','Freeze level for 24 hours.'],['شغّل برنامج الآيس كريم، ولو طلع مفتت أعد الخلط مرة.','Run the ice cream program; re-spin once if crumbly.']]},
{id:'mj-green-lemongrass',at:'juice',name:['MJ الأخضر','MJ Green'],line:['أناناس وتفاح، وعشبة الليمون بالمقدمة','Pineapple and apple, lemongrass up front'],img:'version-21/assets/juice-recipe-mj-green-iced.webp',by:['معدّلة بعد تذوّقك','Revised after your tasting'],mine:true}];
const here=()=>{const h=location.hash.slice(1);return h==='/juice'?'juice':h==='/icecream'?'icecream':/^\/collection\/(arabic|specialty|tea|sparkling)$/.exec(h)?.[1]};
const el=(h)=>{const d=document.createElement('template');d.innerHTML=h.trim();return d.content.firstChild};
function openMine(id){const b=[...document.querySelectorAll('#sigbar button')].find(x=>/وصفاتي|My recipes/.test(x.textContent));if(!b)return;if(b.getAttribute('aria-expanded')!=='true')b.click();let n=0;const t=setInterval(()=>{const c=document.querySelector('.sigSaved[data-family="'+id+'"]');if(c||++n>30){clearInterval(t);if(c){c.open=true;c.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'})}}},100)}
function sheet(s){
 if(s.mine)return openMine(s.id);
 const d=el('<dialog class="mjTry" aria-label="'+L(s.name)+'"><button class="mjTryX" type="button" aria-label="'+T('إغلاق','Close')+'">×</button><div class="mjTryPic"><img src="'+s.img+'" alt=""></div><div class="mjTryBody"><h2>'+L(s.name)+'</h2><p>'+L(s.line)+'</p><small>'+(s.link?'<a href="'+s.link+'" target="_blank" rel="noopener">'+L(s.by)+'</a>':L(s.by))+'</small><ul>'+s.items.map(i=>'<li><span>'+T(i[0],i[1])+'</span><b>'+T(i[2],i[3])+'</b></li>').join('')+'</ul><ol>'+s.steps.map(x=>'<li>'+L(x)+'</li>').join('')+'</ol></div><footer><button type="button" data-v="ok">'+T('اعتمدها','Approve')+'</button><button type="button" data-v="no">'+T('تجاهلها','Dismiss')+'</button></footer></dialog>');
 document.body.append(d);d.dir=ar()?'rtl':'ltr';d.onclose=()=>d.remove();d.onclick=e=>{const b=e.target.closest('button');if(e.target===d||b?.className==='mjTryX')return d.close();if(b?.dataset.v){put(s.id,b.dataset.v);d.classList.add('done');b.textContent=b.dataset.v==='ok'?T('✓ انضافت لقسمك','✓ Added'):T('تم','Done');setTimeout(()=>{d.close();paint(true)},calm()?0:650)}};
 if(state()[s.id]==='ok')d.querySelector('[data-v=ok]').textContent=T('✓ معتمدة','✓ Approved');d.showModal()
}
let timer=0;
function paint(force){
 const k=here(),hero=document.querySelector('#main .hero');if(!k||!hero){return}
 const st=state(),list=S.filter(s=>s.at===k);
 if(force){hero.querySelector('.mjSug')?.remove();hero.querySelector('.mjDots')?.remove();hero.classList.remove('onSug');document.querySelector('.mjTryBar')?.remove();document.querySelector('.mjKept')?.remove();delete hero.dataset.sug}
 if(hero.dataset.sug)return;hero.dataset.sug='1';clearInterval(timer);
 const kept=list.filter(s=>st[s.id]==='ok'&&!s.mine),bar=document.querySelector('#main .categorySwitcher');
 if(kept.length&&bar){const n=el('<div class="mjKept">'+kept.map(s=>'<button type="button" data-id="'+s.id+'"><img src="'+s.img+'" alt=""><span><small>'+T('معتمدة','Approved')+'</small>'+L(s.name)+'</span></button>').join('')+'</div>');n.onclick=e=>{const b=e.target.closest('button');if(b)sheet(S.find(s=>s.id===b.dataset.id))};bar.after(n)}
 const s=list.find(x=>!st[x.id]);if(!s)return;
 const slide=el('<div class="mjSug" aria-hidden="true"><img src="'+s.img+'" alt=""></div>');
 const strip=el('<button type="button" class="mjTryBar"><span><small>'+T('وصفة مقترحة','Suggested recipe')+'</small><b>'+L(s.name)+'</b></span><i>'+T('جرّبها','Try it')+'</i></button>');strip.onclick=()=>{clearInterval(timer);sheet(s)};hero.after(strip);
 const dots=el('<div class="mjDots"><button type="button" aria-label="'+T('الصورة الرئيسية','Main picture')+'"></button><button type="button" aria-label="'+T('الوصفة المقترحة','Suggested recipe')+'"></button></div>');hero.append(slide,dots);
 let on=false;const show=v=>{on=v;hero.classList.toggle('onSug',v);[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(v===!!i)))};show(false);
 [...dots.children].forEach((b,i)=>b.onclick=e=>{e.stopPropagation();clearInterval(timer);show(!!i)});
 slide.onclick=()=>{if(on){clearInterval(timer);sheet(s)}};
 let x0=null;hero.addEventListener('pointerdown',e=>x0=e.clientX,{passive:true});hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(x0!=null&&Math.abs(d)>50){clearInterval(timer);show(!on)}x0=null},{passive:true});
 if(!calm())timer=setInterval(()=>{if(!hero.isConnected)return clearInterval(timer);if(!document.hidden&&hero.getBoundingClientRect().bottom>80&&!document.querySelector('dialog[open]'))show(!on)},6000)
}
/* motion: things arrive as they enter the screen; nothing is ever left hidden */
const seen=new WeakSet;let io;
const WHAT='.productTile,#iceGrid .iceCard,.mjSavedCard,.mjPour,.mjTuned,.mjInfusion,.iceIngredientRow,.homeCategory,.iceSectionHead,.categoryCard,.mjKept button';
function arrive(){if(calm()||!('IntersectionObserver' in window))return;io??=new IntersectionObserver(r=>{let n=0;for(const e of r)if(e.isIntersecting){io.unobserve(e.target);e.target.style.setProperty('--d',Math.min(n++,6)*55+'ms');e.target.classList.add('mjIn');e.target.addEventListener('animationend',v=>{if(v.target===e.target)e.target.classList.remove('mjIn')})}},{rootMargin:'0px 0px -4% 0px'});
 for(const n of document.querySelectorAll('#main :is('+WHAT+')'))if(!seen.has(n)){seen.add(n);io.observe(n)}}
let q=0;const run=()=>{q=0;paint();arrive()};
const main=document.querySelector('#main');if(main){new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(main,{childList:true,subtree:true});run()}
/* Coffee and tea open their two branches at once, from any bar */
const TWO={'/coffee':[['arabic','القهوة العربية','Arabic coffee','assets/home-v3/arabic-mj-natural.webp'],['specialty','القهوة المختصة','Specialty coffee','assets/home-v2/specialty-mj.webp']],'/tea':[['tea','الشاي المختص','Specialty tea','assets/home-v2/tea-mj.webp'],['tea-daily','الشاي العادي','Everyday tea','']]};
let fan;const shut=()=>{fan?.remove();fan=null};
addEventListener('click',e=>{const b=e.target.closest?.('[data-go],a[href^="#/"]');
 if(fan&&!e.target.closest('.mjFan')){const same=b&&fan.dataset.k===(b.dataset.go||b.getAttribute('href').slice(1));shut();if(same||!b){e.preventDefault();e.stopPropagation();return}}
 const k=b&&(b.dataset.go||b.getAttribute('href').slice(1));if(!TWO[k])return;e.preventDefault();e.stopPropagation();
 fan=el('<div class="mjFan" role="menu">'+TWO[k].map(x=>'<button type="button" role="menuitem" data-b="'+x[0]+'">'+(x[3]?'<img src="'+x[3]+'" alt="">':b.closest('.bottomNav,.categorySwitcher')?.querySelector('[data-go="/tea"] svg,[href="#/tea"] svg')?.outerHTML||'')+'<b>'+T(x[1],x[2])+'</b></button>').join('')+'</div>');fan.dataset.k=k;fan.dir=ar()?'rtl':'ltr';
 fan.onclick=v=>{const c=v.target.closest('[data-b]');if(c){shut();location.hash='#/collection/'+c.dataset.b}};document.querySelector('#app').append(fan);fan.querySelector('button').focus({preventScroll:true})},true);
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});addEventListener('hashchange',shut);
window.MJ_LIVE={S,state,put,paint,sheet}
})();
