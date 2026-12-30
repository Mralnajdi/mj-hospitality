(() => {
 const D=window.MJ_JUICE_DATA,ROOT='version-21/assets/';let ctx;
 const S={serve:'all',event:'all',flavour:'all',ingredient:'all',benefit:'all',collection:'all',query:'',saved:false};
 const checked=new Map();let browseOrder=[],activeFilterCategory='collection';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ar=()=>ctx.lang==='ar',T=(a,e)=>ar()?a:e,L=a=>a?.[ar()?0:1]||'';
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}};
 const favourites=()=>read('mj-juice-favourites',[]);
 const image=r=>ROOT+'juice-sheet-v2.webp?rev=21.3.7';
 const cropStyle=r=>{if(r.imageAsset)return `background-image:url(\"${ROOT}${r.imageAsset}\");background-size:cover;background-position:center`;const i=Math.max(0,D.recipes.indexOf(r));return `--juice-x:${[0,33.333333,66.666667,100][i%4]}%;--juice-y:${[0,50,100][Math.floor(i/4)]}%`;};
 const isSaved=id=>favourites().includes(id);
 const tabs=()=>ctx.categorySwitcher('juice').replace(/<button type="button"/g,'<a').replace(/data-go="([^"]+)"/g,'href="#$1"').replace(/<\/button>/g,'</a>');
 const fmt=([,q,u])=>q==null?T('غير محددة في المصدر','Not specified by source'):q+' '+(u==='ml'?T('مل','ml'):T('غ','g'));
function searchHit(r,query){
 const q=query.trim().toLowerCase().replace(/[إأآ]/g,'ا');
 if(/فا[ئي]ز|جوا[ئي]ز|جا[ئي]ز|winner|award/.test(q))return r.isAwardWinner===true;
 if(/بطول|مسابق|championship|competition/.test(q))return ['wjc2019','texas2022'].includes(r.event);
 if(/^(mj|ام جي|خلطات(ي| mj)?)$/.test(q))return r.event==='house';
 const text=[...r.title,...r.desc,...r.winner,...r.award,...D.events[r.event],...r.ingredients.flatMap(x=>x[0])].join(' ').toLowerCase().replace(/[إأآ]/g,'ا');
 return text.includes(q.replace(/لايم/g,'ليم اخضر').replace(/^كيل$/,'كرنب اجعد'))
}
 const INGREDIENTS={orange:['برتقال','orange'],ginger:['زنجبيل','ginger'],beet:['شمندر','beet'],turmeric:['كركم','turmeric'],carrot:['جزر','carrot'],greenApple:['تفاح أخضر','green apple'],lemon:['ليمون','lemon'],pomegranate:['رمان','pomegranate']};const BENEFITS=D.benefits||{};const hasIngredient=(r,k)=>{const terms=INGREDIENTS[k]||[];return r.ingredients.some(i=>terms.some(t=>i[0].some(n=>n.toLowerCase().includes(t.toLowerCase()))))};function filtered(){return D.recipes.filter(r=>(S.collection==='all'||(S.collection==='winners'&&r.isAwardWinner===true)||(S.collection==='kuvings'&&r.event==='kuvings')||(S.collection==='house'&&r.event==='house'))&&(S.serve==='all'||r.serve===S.serve)&&(S.event==='all'||r.event===S.event)&&(S.flavour==='all'||r.tags.includes(S.flavour))&&(S.ingredient==='all'||hasIngredient(r,S.ingredient))&&(S.benefit==='all'||(r.benefits||[]).includes(S.benefit))&&(!S.saved||isSaved(r.id))&&(!S.query||searchHit(r,S.query)))}
 const MIXER={orange:{ar:'برتقال',en:'Orange'},ginger:{ar:'زنجبيل',en:'Ginger'},beet:{ar:'شمندر',en:'Beetroot'},turmeric:{ar:'كركم',en:'Turmeric'},carrot:{ar:'جزر',en:'Carrot'},greenApple:{ar:'تفاح أخضر',en:'Green apple'},lemon:{ar:'ليمون',en:'Lemon'},pomegranate:{ar:'رمان',en:'Pomegranate'}};
const groups=[
['🍍 فواكه','🍍 Fruit','تفاح أخضر|Green apple|greenApple,رمان|Pomegranate|pomegranate,أناناس|Pineapple|orange,تفاح أحمر|Red apple|orange,كمثرى|Pear|orange,رقي|Watermelon|greenApple,شمام|Melon|orange,كيوي|Kiwi|greenApple,عنب أخضر|Green grapes|greenApple,عنب أحمر|Red grapes|pomegranate,فراولة|Strawberry|pomegranate,توت أزرق|Blueberry|pomegranate,خوخ|Peach|orange,برقوق|Plum|pomegranate'],
['🥒 خضروات','🥒 Vegetables','خيار|Cucumber|greenApple,كرفس|Celery|vegetable,طماطم|Tomato|vegetable,فلفل رومي أحمر|Red bell pepper|vegetable,فلفل رومي أصفر|Yellow bell pepper|vegetable,كوسا|Zucchini|vegetable,شمر|Fennel|vegetable,بروكلي|Broccoli|vegetable'],
['🥬 ورقيات','🥬 Greens','سبانخ|Spinach|leaf,خس روماني|Romaine|leaf,خس آيسبرغ|Iceberg|leaf,جرجير|Rocket|leaf,كرنب أجعد|Kale|leaf,ملفوف أحمر|Red cabbage|leaf,ملفوف أبيض|White cabbage|leaf,سلق|Chard|leaf,أوراق شمندر|Beet greens|leaf'],
['🍊 حمضيات','🍊 Citrus','برتقال|Orange|orange,ليمون|Lemon|lemon,ليم أخضر|Lime|lemon,يوسفي|Mandarin|orange,برتقال دموي|Blood orange|orange,بوملي|Pomelo|greenApple'],
['🥕 جذور','🥕 Roots','جزر|Carrot|carrot,شمندر|Beetroot|beet,زنجبيل|Ginger|ginger,كركم|Turmeric|turmeric,شمندر ذهبي|Golden beet|beet,جزر أبيض|Parsnip|carrot,فجل أبيض طويل|Daikon|herb,فجل أحمر|Radish|herb'],
['🌿 أعشاب','🌿 Herbs','نعناع|Mint|herb,ريحان|Basil|herb,بقدونس|Parsley|herb,كزبرة|Coriander|herb,شبت|Dill|herb'],['بهارات','Spices','فلفل كايين مطحون|Ground cayenne|cayenne,فلفل حار|Chili pepper|chili']];
const catalog=groups.flatMap((g,i)=>g[2].split(',').map(v=>{const [name,en,kind]=v.split('|');return {name,en,kind,i,key:Object.keys(MIXER).find(k=>MIXER[k].ar===name)}}));
const normalize=v=>v.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\sـً-ْ]/g,'');
// Local natural-language recipe brief. No external requests or embedded API keys.
function briefRecipe(raw,pantry=[],current=500){
 const clean=s=>String(s).toLowerCase().replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[ً-ْـ]/g,'').replace(/٫/g,'.');
 const s=clean(raw), names=catalog;
 const alt={'ليم أخضر':['لايم','ليم','lime'],'أناناس':['اناناس','pineapple'],'رقي':['بطيخ','جح','watermelon'],'فراولة':['فريز','strawberries'],'شمندر':['بنجر','beet'],'فلفل كايين مطحون':['كاين','كايين','كاين مطحون','cayenne'],'فلفل حار':['تشيلي','chili','chilli'],'تفاح أخضر':['تفاح','apple'],'برتقال':['orange'],'نعناع':['mint'],'زنجبيل':['جنجر','ginger']};
 const all=names.flatMap(x=>[x.name,x.en,...(alt[x.name]||[])].map(v=>({x,term:clean(v)}))).sort((a,b)=>b.term.length-a.term.length), used=[],matched=[],excluded=new Set(),fixed={};
 for(const {x,term} of all){
  const pattern=new RegExp('(^|[^\\p{L}\\p{N}])(?:و|ال|وال)?('+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^\\p{L}\\p{N}])','gu');
  for(const m of s.matchAll(pattern)){
   const a=m.index+m[1].length,b=m.index+m[0].length;if(used.some(([l,r])=>a<r&&b>l))continue;used.push([a,b]);
   const before=s.slice(Math.max(0,a-38),a),after=s.slice(b,b+34);
   if(/(?:بدون|بلا|استبعد|ما ابي|لا تضيف|without|no|exclude)\s*(?:اي\s*)?$/.test(before)){excluded.add(x.name);continue}
   if(!matched.includes(x))matched.push(x);
   const n=before.match(/(\d+(?:\.\d+)?)\s*(?:غرام|جرام|قرام|غ|جم|g|grams?)\s*(?:من\s*)?$/)||after.match(/^\s*(?:[:=]\s*)?(\d+(?:\.\d+)?)\s*(?:غرام|جرام|قرام|غ|جم|g|grams?)(?![\p{L}])/u);
   if(n&&+n[1]>0&&+n[1]<=5000)fixed[x.name]=+n[1];
  }
 }
 const tastes=[];if(/حلو|حلاوه|sweet|سويت/.test(s))tastes.push('sweet');if(/حامض|حموضه|ساور|sour|tart/.test(s))tastes.push('tart');if(/سبايسي|spicy|حراره|حر[قك]|لسعه|زنجبيل قوي|ginger kick/.test(s))tastes.push('spicy');if(/ترابي|earthy/.test(s))tastes.push('earthy');if(!tastes.length)tastes.push('sweet','tart');
 const mild=/خفيف|ناعم|mild|gentle/.test(s),strong=/قوي|طعم قوي|bold|strong/.test(s);
 const goal=/بعد الاكل|after meal/.test(s)?'meal':/فيتامين c|vitamin c/.test(s)?'citrus':'refresh';
 const litres=s.match(/(\d+(?:\.\d+)?)\s*(?:لتر|liters?|litres?|l)(?![\p{L}])/u), litersWord=/(?:لتر كامل|واحد لتر|لتر واحد|ابي لتر|ابغى لتر|اريد لتر|one liter|one litre)/.test(s);
 const ml=[...s.matchAll(/(\d+)\s*(?:مل(?:م|ليلتر)?|ملي|ml)(?![\p{L}])/gu)].filter(m=>!/(?:ماي|ماء|water)\s*$/.test(s.slice(Math.max(0,m.index-12),m.index))&&!/^\s*(?:ماي|ماء|water)/.test(s.slice(m.index+m[0].length)));
 const volume=litres?Math.round(+litres[1]*1000):litersWord?1000:ml.length?+ml[0][1]:current;
 const noWater=/(?:بدون|بلا|ما ابي|without|no)\s*(?:ماي|ماء|water)|صافي|pure juice/.test(s);
 const fluid=noWater?0:/غازي|فوار|sparkling/.test(s)?52:/ماي|ماء|water/.test(s)?57:0;
 const waterMatch=s.match(/(?:ماي|ماء|water)(?:\s*(?:بارد|غازي|فوار|cold|sparkling))?\s*(\d+)\s*(?:مل|ml)/)||s.match(/(\d+)\s*(?:مل|ml)\s*(?:ماي|ماء|water)/);
 const water=fluid?(waterMatch?+waterMatch[1]:Math.round(volume*.1)):0;
 const base=x=>!['ginger','turmeric','lemon','leaf','herb','cayenne','chili'].includes(x.kind);
 const byName=n=>names.find(x=>x.name===n);
 const chosen=matched.filter(x=>!excluded.has(x.name));
 const only=/فقط|بس من|only|nothing else/.test(s);
 function add(n){const x=byName(n);if(x&&!excluded.has(n)&&!chosen.includes(x))chosen.push(x)}
 if(!chosen.length){const pool=pantry.filter(n=>base(byName(n)||{}));for(const n of pool.slice(0,2))add(n)}
 if(!only){if(!chosen.some(base))for(const n of /استوائي|tropical/.test(s)?['أناناس','برتقال']:['تفاح أخضر','برتقال','خيار']){add(n);if(chosen.some(base))break}
 if(chosen.filter(base).length===1&&chosen.filter(base).every(x=>fixed[x.name])&&chosen.filter(base).reduce((sum,x)=>sum+fixed[x.name],0)<(volume-water)*1.35)for(const n of ['برتقال','تفاح أخضر','خيار']){add(n);if(chosen.filter(base).length>1)break}
 if(chosen.length<2)for(const n of ['برتقال','تفاح أخضر','خيار','جزر']){add(n);if(chosen.length>=2)break}
 if(tastes.includes('tart')&&!chosen.some(x=>x.kind==='lemon'))add('ليم أخضر');
 if(tastes.includes('spicy')&&!chosen.some(x=>['ginger','cayenne','chili'].includes(x.kind)))add('زنجبيل');
 }
 return {chosen,excluded:[...excluded],fixed,tastes,goal,volume,fluid,water,noWater,ginger:strong?25:mild?8:18,explicit:matched.map(x=>x.name),unsupported:!chosen.length||!chosen.some(base)||chosen.length<2||volume<150||volume>1000||water>=volume};
}
function installBrief(mix,{getPantry,apply}){
 const btn=document.createElement('button');btn.type='button';btn.className='mjBriefButton';btn.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3zM20 2v6M17 5h6"/></svg><span>'+T('وصف خلطتك','Describe your blend')+'</span>';
 mix.querySelector('.mjAuto').before(btn);
 const dlg=document.createElement('dialog');dlg.className='mjBriefDialog';dlg.setAttribute('aria-label',T('ألف خلطتك','Create your blend'));
 dlg.innerHTML=`<style>
 .mjBriefButton{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin:8px 5px 0 0;padding:8px 14px;border:1px solid #b3945c;border-radius:9px;background:#e9c68a;color:#21170d;font:inherit;font-weight:700;cursor:pointer}
 .mjBriefDialog{width:min(500px,94vw);max-height:86dvh;box-sizing:border-box;overflow:auto;margin:auto;padding:20px;border:1px solid #8b7046;border-radius:18px;background:#15120e;color:#fff0dc;box-shadow:0 20px 85px #0009;direction:inherit;text-align:start}
 .mjBriefDialog::backdrop{background:#000b;backdrop-filter:blur(4px)}.mjBriefDialog header{display:flex;align-items:center;justify-content:space-between;gap:10px}.mjBriefDialog h2{font-size:23px;margin:0}.mjBriefDialog textarea{display:block;width:100%;min-height:110px;resize:vertical;box-sizing:border-box;margin:15px 0 8px;padding:13px;background:#0e0c09;color:#fff0dc;border:1px solid #78603d;border-radius:10px;font:inherit;font-size:16px}.mjBriefDialog button{background:#1d170f;border:1px solid #725937;color:#f4d49b;padding:10px;border-radius:9px;font:inherit;cursor:pointer;min-height:44px}.mjBriefDialog button[data-generate],.mjBriefDialog button[data-apply]{background:#e9c68a;color:#201408;font-weight:700;width:100%}.mjBriefDialog small{color:#bea989;display:block;line-height:1.5}.mjBriefDialog [hidden]{display:none!important}.mjBriefTiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:6px;margin:12px 0}.mjBriefTiles div{background:#20190f;border:1px solid #4e3e29;border-radius:8px;display:grid;justify-items:center;padding:8px;text-align:center;font-size:12px}.mjBriefTiles .mjFruit{width:42px;height:42px}.mjBriefDialog [data-result]{border-top:1px solid #6c5432;margin-top:16px;padding-top:12px}.mjBriefDialog [data-example]{font-size:12px;margin-bottom:9px;min-height:36px}.mjBriefDialog p{margin:8px 0;font-size:14px}
 </style><header><h2>${T('وصف خلطتك','Describe your blend')}</h2><button type="button" data-close aria-label="${T('إغلاق','Close')}">×</button></header><textarea maxlength="800" aria-label="${T('وصف الخلطة','Blend description')}" placeholder="${T('مثلاً: أبي لتر أناناس حلو وحامض، زنجبيل واضح ولمسة نعناع، بدون ماي…','e.g. One litre of sweet and sour pineapple, ginger and mint, no water…')}"></textarea><button type="button" data-example>${T('جرّب مثال','Try an example')}</button><small>${T('اقتراح محلي من مكتبة المكونات: المكونات والطعم والكمية والسائل. ليس ChatGPT متصلاً.','Local suggestions: ingredients, taste, yield and liquid. Not connected to ChatGPT.')}</small><button type="button" data-generate>${T('✦ اقترح لي خلطة','✦ Suggest a blend')}</button><p role="status"></p><section data-result hidden></section>`;
 mix.append(dlg);const field=dlg.querySelector('textarea'),status=dlg.querySelector('[role=status]'),result=dlg.querySelector('[data-result]');
 btn.onclick=()=>{dlg.showModal();field.focus()};dlg.querySelector('[data-close]').onclick=()=>dlg.close();dlg.querySelector('[data-example]').onclick=()=>{field.value=T('أبي لتر أناناس حلو وحامض مع لايم ونعناع و20 غرام زنجبيل، بدون ماي','1 litre pineapple sweet and sour with lime, mint and 20 g ginger, no water');field.focus();result.hidden=true};
 field.oninput=()=>{result.hidden=true;status.textContent=''};
 dlg.querySelector('[data-generate]').onclick=()=>{if(!field.value.trim()){status.textContent=T('اكتب وصف الخلطة أولاً.','Describe the blend first.');return}const proposal=briefRecipe(field.value,getPantry(),Number(mix.querySelector('#juiceMixMl').value));if(proposal.unsupported){status.textContent=T('راجع المكونات والكمية: اختر أساساً للعصير ومكوّنين على الأقل، من 150 إلى 1000 مل.','Set a juice base, at least two ingredients, and a yield of 150–1000 ml.');result.hidden=true;return}status.textContent='';result.hidden=false;result.innerHTML='<b>'+T('الخلطة المقترحة','Suggested blend')+' · '+proposal.volume+T(' مل',' ml')+'</b><p>'+esc(proposal.tastes.map(k=>TASTES[k][ar()?'ar':'en']).join(' · '))+' · '+(proposal.water?proposal.water+T(' مل سائل بعد العصر',' ml liquid after pressing'):T('بدون ماي','No water'))+'</p><div class="mjBriefTiles">'+proposal.chosen.map(x=>'<div>'+fruit(x.name)+'<span>'+esc(title(x))+'</span>'+(proposal.fixed[x.name]?'<b>'+proposal.fixed[x.name]+T(' غ',' g')+'</b>':'')+'</div>').join('')+'</div><small>'+T('راجع المكونات المقترحة؛ الأوزان والناتج تقديريان.','Review the suggested ingredients; quantities and yield are estimated.')+'</small><button type="button" data-apply>'+T('اعتمد المقترح وشوف المقادير','Apply and see quantities')+'</button>';result.querySelector('[data-apply]').onclick=()=>{apply(proposal);dlg.close();mix.querySelector('#juiceMixResult').scrollIntoView({block:'start',behavior:'smooth'})}};
}

function fruit(n){
 const i=prepIndex(n);
 if(i===50)return fruit(T('تفاح أخضر','Green apple'));if(i===56)return fruit(T('كيوي','Kiwi'));if(i===55)return fruit(T('ملفوف أبيض','White cabbage'));if(i===58||i===59)return '<b aria-hidden="true" class="mjFruit mjSpiceIcon" style="background-image:url('+ROOT+'juice-spice-icons.webp);background-size:200% 100%!important;background-position:'+(i===58?'0':'100%')+' center"></b>';
 if(i===60)return '<b aria-hidden="true" class="mjFruit" style="background-image:url('+ROOT+'juice-lemongrass.webp);background-size:100% 100%!important;background-position:center"></b>';
 if([51,52,54,57].includes(i))return '<b aria-hidden="true" class="mjFruit mjExtraSymbol">'+({51:'🥄',52:'💧',54:'🧂',57:'💧'}[i])+'</b>';
 const idx=catalog.findIndex(x=>x.name===n||x.en===n||(i>=0&&prepNames[i]?.includes(x.name)));
 if(idx<0)return '';
 const j=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,15,16,17,18,19,41,20,21,22,23,42,43,44,45,24,46,47,48,49][idx];
 if(j===undefined)return '';return '<b aria-hidden="true" class="mjFruit mjPic'+Math.floor(j/25)+'" style="background-position:'+j%5*25+'% '+Math.floor(j%25/5)*25+'%"></b>';
}
const lookup=n=>catalog.find(x=>[x.name,x.en].some(v=>normalize(v)===normalize(n)));
const title=x=>ar()?x.name:x.en;
 const TASTES={sweet:{ar:'حلو',en:'Sweet',icon:'🍯',profile:{orange:115,greenApple:100,carrot:80,pomegranate:80,beet:45,lemon:15,ginger:8,turmeric:3}},tart:{ar:'حامض',en:'Tart',icon:'🍋',profile:{greenApple:125,orange:90,lemon:45,pomegranate:65,carrot:35,beet:35,ginger:12,turmeric:3}},spicy:{ar:'سبايسي',en:'Spicy',icon:'🌶️',profile:{orange:115,greenApple:85,carrot:60,beet:35,pomegranate:40,lemon:20,ginger:22,turmeric:8}},earthy:{ar:'ترابي',en:'Earthy',icon:'🥕',profile:{beet:120,carrot:100,pomegranate:85,orange:65,greenApple:50,lemon:20,ginger:12,turmeric:8}}};
 const GOALS={meal:{ar:'خفيف بعد الأكل',en:'Mild after meals',icon:'🍽️',weights:{carrot:2,greenApple:1.4,lemon:.3,ginger:.3}},citrus:{ar:'فيتامين C',en:'Citrus · vitamin C',icon:'🍊',weights:{orange:1.35,lemon:1.45,pomegranate:1.15,greenApple:1.05}},carrot:{ar:'جزر · بيتا كاروتين',en:'Carrot · beta-carotene',icon:'🥕',weights:{carrot:1.55,orange:1.15,turmeric:1.05}},refresh:{ar:'انتعاش خفيف',en:'Light refreshment',icon:'✨',weights:{greenApple:1.3,lemon:1.25,orange:1.15,ginger:.9}}}; GOALS.variety={ar:'تنويع',en:'Variety',icon:'🌿',weights:{}};









 function chip(attr,key,text,active,count){return `<button type="button" ${attr}="${esc(key)}" aria-pressed="${active}" class="${active?'active':''}">${esc(text)}${count!==undefined?` <small>${count}</small>`:''}</button>`}
 function mixBuilder(){const unit=ar()?'مل':'ml',goals=Object.entries(GOALS).map(([key,g],i)=>`<label class="juiceMixTaste"><input type="radio" name="juiceGoal" value="${key}" ${key==="refresh"?'checked':''}><span><i>${g.icon}</i> ${ar()?g.ar:g.en}</span></label>`).join(''),items=Object.entries(MIXER).map(([key,n])=>`<label class="juiceMixItem"><input type="checkbox" value="${key}" data-mix-ingredient><span>${fruit(n.ar)}${ar()?n.ar:n.en}<i aria-hidden="true"></i></span></label>`).join(''),presets=[['sweet',['orange','greenApple','carrot'],'sweet'],['ruby',['beet','pomegranate','orange'],'earthy'],['tart',['greenApple','lemon','pomegranate'],'tart'],['ginger',['orange','ginger','carrot'],'spicy']];return `<section class="juiceMixer" aria-labelledby="juiceMixerTitle"><header class="juiceMixerHead"><span class="iceKicker">MJ · THE PRESS BLENDER</span><h2 id="juiceMixerTitle">${T('حضّر وصفتك من الصفر','Build your own blend')}</h2></header><div class="juiceMixSteps"><fieldset class="juiceMixField juiceMixGoalStep"><legend><b>01</b><span>${T('شنو هدفك؟','What’s your goal?')}</span></legend><div class="juiceMixTasteGrid juiceMixGoalGrid">${goals}</div></fieldset><fieldset class="juiceMixField juiceMixTasteStep"><legend><b>02</b><span>${T('اختَر نكهة أو اخلط أكثر','Choose one or mix flavors')}</span></legend><div class="juiceMixTasteGrid">${Object.entries(TASTES).map(([key,v],i)=>`<label class="juiceMixTaste"><input type="checkbox" data-juice-taste value="${key}" ${i===0?'checked':''}><span><i>${v.icon}</i> ${ar()?v.ar:v.en}</span></label>`).join('')}</div></fieldset><fieldset class="juiceMixField juiceMixIngredientsStep"><legend><b>03</b><span>${T('شنو المكونات اللي عندك؟','What ingredients do you have?')}</span><small id="juiceMixSelectedCount">${T('اختر مكوّنين أو أكثر','Choose 2 or more')}</small></legend><div hidden style="display:none!important">${items}<div id="mjExtras"></div></div><div id="mjNew"><style>#mjNew{min-width:0}#mjNew button{font:inherit;color:#f2dfbb;background:#14110d;border:1px solid #503f29;border-radius:8px;padding:9px;cursor:pointer}#mjNew button[aria-pressed=true]{background:#483318;color:#ffe09c;border-color:#d9ac59}#mjCats{display:flex;gap:6px;overflow:auto;white-space:nowrap;padding:10px 0}#mjCats button{flex:none}#mjChoices{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(115px,100%),1fr));gap:6px;max-height:235px;overflow:auto}#mjNew input{width:100%;box-sizing:border-box;background:#0e0c09;color:white;border:1px solid #58462e;border-radius:8px;padding:10px;margin-top:10px;font:inherit}#mjNew #mjChoices{display:block;max-height:380px!important;overscroll-behavior:contain;scrollbar-color:#866834 transparent}#mjNew .mjTiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(103px,46%),1fr));gap:6px;margin-bottom:10px}#mjNew .mjTiles button{height:105px;position:relative;font-size:13px;line-height:1.2;padding:5px 2px;overflow-wrap:anywhere}#mjNew .mjTiles button[aria-pressed=true]:before{content:'✓';position:absolute;top:4px;inset-inline-end:6px;color:#ffda8c}#mjNew .mjTiles .mjFruit{width:49px;height:49px}#mjNew h4{font-size:14px;color:#f5d89b;margin:8px 0}#mjCats{scrollbar-width:thin}#mjNew input{font-size:16px}#mjNew input::-webkit-search-cancel-button{display:none}</style><input type="text" autocomplete="off" aria-label="${T('بحث المكونات','Search ingredients')}" placeholder="${T('ابحث عن مكوّن…','Search ingredients…')}"><div id="mjCats"></div><div id="mjChoices"></div></div><small role="status" id="mjMsg"></small><button type="button" id="mjSuggest" style="color:#efd094;padding:10px;background:none;border:1px solid #80663e">${T('✦ اقترح مكونات','✦ Suggest ingredients')}</button></fieldset><div class="juiceMixAmountStep"><label class="juiceMixAmount"><span><b>04</b>${T('هدف العصير التقريبي','Target yield')}</span><span class="juiceMixAmountInput"><input id="juiceMixMl" type="number" min="150" max="1000" step="1" value="500" inputmode="numeric"><b>${unit}</b></span></label><div class="juiceMixYieldPresets" aria-label="${T('اختيار كمية جاهزة','Quick yield choices')}">${[150,250,500,750,1000].map(n=>`<button type="button" data-juice-ml="${n}" class="${n===500?'active':''}">${n}</button>`).join('')}<button type="button" id="fullLoad">${T("تعبئة كاملة","Full hopper")}</button></div></div></div><div class="juiceMixLive" id="juiceMixResult" aria-live="polite"><div class="juiceMixLiveEmpty"><span>✦</span><b>${T('خلطتك تتشكّل هنا','Your blend will take shape here')}</b><p>${T('اختَر مكوّناتك، والاقتراح يتحدّث مباشرة.','Select ingredients; your suggestion updates instantly.')}</p></div></div></section>`}
 const shelfKey='mj.signature.v1';
function shelf(){let a=read(shelfKey,[]);return Array.isArray(a)?a:[]}
const prepNames=[["تفاح أخضر","Green apple"],["رمان","Pomegranate"],["أناناس","Pineapple"],["تفاح أحمر","Red apple"],["كمثرى","Pear"],["رقي","Watermelon"],["شمام","Melon"],["كيوي","Kiwi"],["عنب أخضر","Green grapes"],["عنب أحمر","Red grapes"],["فراولة","Strawberry"],["توت أزرق","Blueberry"],["خوخ","Peach"],["برقوق","Plum"],["خيار","Cucumber"],["كرفس","Celery"],["طماطم","Tomato"],["فلفل رومي أحمر","Red bell pepper"],["فلفل رومي أصفر","Yellow bell pepper"],["كوسا","Zucchini"],["شمر","Fennel"],["بروكلي","Broccoli"],["سبانخ","Spinach"],["خس روماني","Romaine"],["خس آيسبرغ","Iceberg"],["جرجير","Rocket"],["كرنب أجعد","Kale"],["ملفوف أحمر","Red cabbage"],["ملفوف أبيض","White cabbage"],["سلق","Chard"],["أوراق شمندر","Beet greens"],["برتقال","Orange"],["ليمون","Lemon"],["ليم أخضر","Lime"],["يوسفي","Mandarin"],["برتقال دموي","Blood orange"],["بوملي","Pomelo"],["جزر","Carrot"],["شمندر","Beetroot"],["زنجبيل","Ginger"],["كركم","Turmeric"],["شمندر ذهبي","Golden beet"],["جزر أبيض","Parsnip"],["فجل أبيض طويل","Daikon"],["فجل أحمر","Radish"],["نعناع","Mint"],["ريحان","Basil"],["بقدونس","Parsley"],["كزبرة","Coriander"],["شبت","Dill"],["تفاح","Apple"],["سبيرولينا زرقاء","Blue spirulina"],["ماء غازي","Sparkling water"],["ثوم","Garlic"],["ملح رقائق آيسلندي","Icelandic flake salt"],["ملفوف","Cabbage"],["كيوي ذهبي","Gold kiwi"],["ماء بارد","Cold water"]];
prepNames.push(["فلفل كايين مطحون","Ground cayenne"],["فلفل حار","Chili pepper"],["منقوع عشبة الليمون","Lemongrass infusion"]);
function prepIndex(name){
 const clean=String(name??'').toLowerCase().replace(/^عصير | juice$|^peeled |^fresh | مقشّر| طازج|^حبوب | arils| \(ʻolena\)/gi,'').trim();
 const map={'لايم':33,'ليم':33,beet:38,'ʻolena (turmeric)':40,'كاين':58,'كايين':58,'فلفل كاين':58,'فلفل كايين':58,'cayenne':58,'chili':59,'chilli':59,'كيل':26,'lemongrass':60,'عشبة الليمون':60};
 return Object.hasOwn(map,clean)?map[clean]:prepNames.findIndex(pair=>pair.some(v=>v.toLowerCase()===clean))
}
function prepShare(host,get){
 const d=document.createElement('dialog');d.className='mjPrep';
 const title=T('مشاركة الوصفة','Share recipe');
 const btn=document.createElement('button');btn.type='button';btn.title=title;btn.setAttribute('aria-label',title);btn.setAttribute('aria-haspopup','dialog');
 btn.style.cssText='display:inline-grid;place-items:center;width:46px;min-width:46px;height:46px;padding:0;flex:none;background:#eac789;color:#24180a;border:1px solid #ffe2ae;border-radius:12px;cursor:pointer';
 btn.className='mjSend';btn.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V2m-4.5 4.5L12 2l4.5 4.5M7 10H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2"/></svg>';
 d.setAttribute('aria-label',title);
 d.innerHTML=`<style>dialog.mjPrep{margin:auto;width:min(400px,92vw);max-height:88dvh;box-sizing:border-box;padding:20px;background:#14110d;color:#fff1dc;border:1px solid #86693f;border-radius:20px;box-shadow:0 16px 60px #0009;text-align:start}dialog.mjPrep::backdrop{background:#000b;backdrop-filter:blur(5px)}dialog.mjPrep button{cursor:pointer;min-height:44px}dialog.mjPrep button:hover{border-color:#ebc786!important;background:#392a15!important}dialog.mjPrep small{display:block;overflow-wrap:anywhere;color:#eaca90}</style><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px"><select style="grid-column:1/-1" aria-label="${T('لغة المحضّر','Preparation language')}"></select><button>${T('معاينة التحضير','Preview')}</button><button>${T('نسخ الرابط','Copy link')}</button><button>${T('واتساب · رابط','WhatsApp link')}</button></div><small role="status"></small>`;
 const sel=d.querySelector('select'),labels=["العربية","English","हिन्दी","සිංහල","नेपाली","বাংলা","தமிழ்","Filipino"],codes=['ar','en','hi','si','ne','bn','ta','fil'],arabic=['عربي','إنجليزي','هندي','سنهالي','نيبالي','بنغالي','تاميلي','فلبيني'];
 [0,1,4,5,2,7,3,6].forEach(i=>sel.add(new Option((ar()&&i?arabic[i]+' · ':'')+labels[i],codes[i])));

 sel.value=ar()?'ar':'en';
 for(const el of d.querySelectorAll('button,select'))el.style.cssText='padding:11px;background:#201a12;color:#ffe1ac;border:1px solid #715836;border-radius:9px;font:inherit;flex:auto;max-width:100%';
 const status=d.querySelector('small');
 function link(){
 const x=get(),a=x.items.map(([name,v])=>[prepIndex(name),parseFloat(v)]);
 if(a.some(([i,q])=>i<0||!(q>0))){status.textContent=T('راجع المقادير قبل النشر. مكوّن غير مدعوم.','Check ingredients before sharing.');return}
 const url=new URL('prep.html?v=21600',location.href);
 url.hash=encodeURIComponent(JSON.stringify({l:sel.value,n:x.title,a,fluid:x.fluid,w:x.water,j:x.total-x.water}));
 return url.href
 }
 host.getPrepURL=link;
 const [preview,copy,wa]=d.querySelectorAll('button');
 preview.onclick=()=>{const u=link();if(u)window.open(u,'_blank','noopener')};
 copy.onclick=async()=>{const u=link();if(!u)return;try{await navigator.clipboard.writeText(u);status.textContent=T('✓ تم نسخ الرابط','✓ Copied')}catch{status.textContent='';const f=document.createElement('input');f.readOnly=true;f.value=u;status.append(f);f.select()}};
 wa.onclick=()=>{const u=link();if(u)window.open('https://wa.me/?text='+encodeURIComponent('MJ · '+["جهّز العصير","Make the juice","जूस बनाएँ","යුෂ සාදන්න","जुस बनाउनुहोस्","জুস তৈরি করুন","சாறு தயாரிக்கவும்","Ihanda ang juice"][codes.indexOf(sel.value)]+'\n'+u),'_blank','noopener')};
 sel.onchange=()=>status.textContent='';
 const grid=d.querySelector('div');sel.style.gridColumn='1/-1';sel.style.width='100%';
 const close=document.createElement('button');close.type='button';close.setAttribute('aria-label',T('إغلاق','Close'));close.textContent='×';close.style.cssText='border:0;color:#edcd90;background:none;font-size:28px;width:44px';
 const bar=document.createElement('div');bar.style.cssText='display:flex;align-items:center;justify-content:space-between;font-weight:bold;font-size:20px';bar.append(title,close);
 const helper=document.createElement('small');helper.textContent=T('لغة رابط التحضير','Preparation link language');helper.style.marginBottom='8px';d.prepend(bar,helper);
 if(navigator.share){const native=document.createElement('button');native.style.cssText=copy.style.cssText;native.textContent=T('مشاركة الجهاز','System share');native.onclick=async()=>{const url=link();if(url)try{await navigator.share({title:get().title,url})}catch(e){if(e.name!=='AbortError')status.textContent=T('جرّب نسخ الرابط','Try copying the link')}};grid.append(native)}
 const src=host.querySelector('[data-wa]'),pdf=host.querySelector('[data-pdf]');
 const recipeCopy=host.id==='recipeShare'?ctx.main.querySelector('#iceCopy'):null;
 if(recipeCopy){recipeCopy.before(btn);grid.append(recipeCopy);recipeCopy.style.cssText=copy.style.cssText;recipeCopy.addEventListener('click',()=>{const live=ctx.main.querySelector('#iceStatus');if(live){const ob=new MutationObserver(()=>{status.textContent=live.textContent;ob.disconnect()});ob.observe(live,{childList:true})}})}
 else (host.querySelector('.mjTop')||host).prepend(btn);
 if(src){const wrap=src.parentElement;src.textContent=T('واتساب · نص','WhatsApp text');pdf.textContent=T('طباعة / حفظ PDF','Print / Save PDF');grid.append(src,pdf);wrap.remove();for(const b of [src,pdf])b.style.cssText=copy.style.cssText}
 else preview.textContent=T('معاينة / PDF','Preview / PDF');
 host.append(d);btn.onclick=()=>{status.textContent='';d.showModal()};close.onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
}
function compact(mix){
 const steps=mix.querySelector('.juiceMixSteps'),panels=[...steps.children],out=mix.querySelector('#juiceMixResult'),strip=document.createElement('div');
 strip.className='mjStrip';steps.before(strip);
 const css=document.createElement('style');css.textContent=`
 .juiceMixer.mjCompact{padding:clamp(6px,2vw,16px)!important;min-width:0;width:100%;box-sizing:border-box;margin:10px auto!important;border-radius:14px}
 .mjCompact .juiceMixerHead,.mjCompact .juiceMixSteps>[hidden],.mjCompact .juiceMixSteps[hidden],.mjCompact .juiceMixField legend{display:none!important}
 .mjCompact .juiceMixSteps{display:block!important;margin:8px 0!important;padding:0!important}
 .mjCompact .juiceMixSteps>*{min-width:0!important;width:100%!important;box-sizing:border-box;padding:8px!important;margin:0!important}
 .mjCompact .juiceMixTasteGrid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr))!important;gap:5px!important}
 .mjCompact .juiceMixTaste span{min-height:44px!important;padding:6px!important;font-size:13px!important}
 .mjCompact .juiceMixYieldPresets{display:flex!important;flex-wrap:wrap!important}
 .mjCompact .juiceMixAmountStep{flex-wrap:wrap}
 .mjCompact #mjChoices{max-height:218px!important}
 
 #app .mjCompact [hidden],#app .mjRate [hidden],#app .mjCompact .juiceMixSteps>[hidden],#app .mjCompact .juiceMixSteps[hidden],#app .mjCompact .juiceMixerHead{display:none!important}
 #app .mjCompact .juiceMixSteps:not([hidden]){display:block!important}
 #app .mjCompact .juiceMixField legend,#app .mjCompact #mjSuggest{display:none!important}
 .mjTop,.mjViews,.mjLiquid{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .mjTop{background:linear-gradient(110deg,#17110aeb,#30210ef5),url(version-21/assets/juice-banner-press-v4.webp) center/cover;justify-content:space-between;padding:12px;border-radius:12px;margin-bottom:10px}
 .mjTop>div{flex:1;min-width:0;overflow-wrap:anywhere}.mjTop small{display:block;color:#efc583}.mjSend{order:2;position:static!important;float:none!important;margin:0!important}
 .mjRate :is(select,input,button),.mjViews button,.mjLiquid select{font:inherit;font-size:14px;max-width:100%;padding:9px;color:#f4d499;border:1px solid #705632;border-radius:9px;background:#19130f;min-height:44px;cursor:pointer}
 .mjRate{margin-top:12px}.mjRate button{margin:3px}.mjRate button[data-star]{font-size:22px;color:#edc375}.mjRate input{box-sizing:border-box;width:100%}
 .mjViews button{flex:1}.mjViews button[aria-pressed=true]{background:#e4c188;color:#1a1107}.mjLiquid select{flex:1}.mjLiquid small{flex-basis:100%;color:#eed5a6}
 .mjAuto{margin-inline-end:6px}.mjTable td:nth-child(2){text-align:end!important;color:#ffdc96}
 #app .mjCompact [data-process] ol{padding-inline-start:24px;line-height:1.85;font-size:14px}
 #app .mjCompact [data-process] li{padding-block:8px;border-bottom:1px solid #49371f}
 .mjStrip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:1px solid #725737;border-radius:11px;overflow:hidden;background:#15110d}
 .mjStrip button{font:inherit;border:0;border-inline-end:1px solid #4c3924;background:none;color:#ffe4b3;padding:7px 2px;cursor:pointer;min-width:0}
 .mjStrip button[aria-expanded=true]{background:#eac689;color:#1c130a}
 .mjStrip small,.mjStrip b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;line-height:1.65;color:inherit}
 .mjStrip small{opacity:.85;font-size:11px}
 .mjCompact #juiceMixResult{margin-top:10px!important;padding:8px!important;display:block;min-width:0}
 .mjTable{width:100%;border-collapse:collapse;font-size:14px;color:#fff2d9}
 .mjTable :is(td,th){text-align:start;padding:8px 4px;border-bottom:1px solid #433321;font-variant-numeric:tabular-nums}
 .mjTable th,.mjTable td:last-child{color:#eac689;white-space:nowrap}
 .mjTable td:nth-child(2){background:linear-gradient(to left,#50391d var(--pct),transparent var(--pct));font-size:12px}
 .mjTable label{display:flex;gap:5px;align-items:center;cursor:pointer}
 #app .juiceMixer.mjCompact,#app #juiceMixResult,#app .mjCompact fieldset{border:0!important;box-shadow:none!important;background:none!important;padding:0!important;max-width:100%!important}
 #app .mjCompact .mjViews button{border:0;border-radius:0;background:none;color:#baa984;border-bottom:1px solid #483821}
 #app .mjCompact .mjViews button[aria-pressed=true]{color:#ffe1a7;border-bottom:2px solid #edc883}
 #app .mjCompact .pressRow{display:flex;gap:8px;align-items:center;padding:12px 0;border-bottom:1px solid #42341f;font-size:14px;line-height:1.5}
 .pressRow i,.pressRow small{display:block;color:#c2af91;font-size:12px;font-style:normal}.pressRow strong{margin-inline-start:auto;color:#f6cf87;white-space:nowrap}.pressRow .mjFruit{width:38px;height:38px;flex:none}.pressRow input{accent-color:#edc788;width:18px;height:18px}.pressRow:has(:checked){opacity:.5}
 .mjLiquid :is(input,select){min-width:0;font-size:16px!important}.mjLiquid input{width:100%;background:#17130d;color:#ffe1a7;border:1px solid #806133;border-radius:9px;padding:10px;box-sizing:border-box}
 @media(max-width:700px){#app .juiceExperience .hero.icePreparationHero{height:clamp(230px,83vw,420px)!important;min-height:0!important}#app .juiceExperience .hero.icePreparationHero>img{object-position:0% center!important}#app .juiceExperience .heroCopy{padding:12px!important}#app .juiceExperience .heroCopy .lead{display:none!important}#app .mjStrip button>*{font-size:clamp(10px,3.3vw,14px)!important;white-space:nowrap}#app .mjStrip button{overflow:hidden}#app .mjCompact .mjTop{padding:12px!important}}
 .mjTable input{accent-color:#eac689;width:17px;height:17px}
 .mjTable tr:has(:checked) td{opacity:.55}
 .mjTable .mjFruit{width:30px;height:30px;flex:none}
 .mjCompact .mjAuto{background:none;border:1px solid #755932;border-radius:8px;color:#f5d79d;padding:8px 14px;font:inherit;cursor:pointer;margin-top:8px}
 `;mix.append(css);mix.classList.add('mjCompact');
 const liquid=document.createElement('div');
 liquid.className='mjLiquid';
 liquid.innerHTML='<select aria-label="'+T('السائل','Liquid')+'"><option value="0">'+T('صافي','Pure')+'</option><option value="57">'+T('ماي بارد','Cold water')+'</option><option value="52">'+T('ماي غازي','Sparkling water')+'</option></select><select aria-label="'+T('كمية السائل','Liquid amount')+'"></select><small></small>';
 steps.prepend(liquid);panels.unshift(liquid);
 const [fluid,portion]=liquid.querySelectorAll('select');
 const manual=document.createElement('input');
manual.type='number';manual.inputMode='numeric';manual.min=1;manual.placeholder=T('اكتب بالمل','Enter ml');manual.setAttribute('aria-label',manual.placeholder);
portion.after(manual);
manual.oninput=()=>{refreshLiquid();makeMix()};
function refreshLiquid(){
 const volume=Number(mix.querySelector('#juiceMixMl').value),prev=portion.value||"10";
 portion.replaceChildren();for(const v of [5,10,15,20,25])portion.add(new Option(Math.round(volume*v/100)+T(' مل',' ml'),v));portion.add(new Option(T('اكتب الكمية','Custom ml'),'custom'));portion.value=prev;
 manual.hidden=!+fluid.value||prev!=='custom';manual.max=Math.max(1,volume-1);
 const ml=Number(manual.value);
 const invalid=!manual.hidden&&(!Number.isInteger(ml)||ml<1||ml>=volume);
 out.dataset.bad=invalid?'1':'0';
 portion.hidden=!+fluid.value;out.dataset.pct=+fluid.value&&!invalid?(prev==="custom"?100*ml/volume:prev):0;out.dataset.fluid=fluid.value;
 const dose=Math.round(volume*Number(out.dataset.pct)/100);
 liquid.lastChild.textContent=invalid?T('اكتب من 1 إلى ','Enter 1–')+manual.max+T(' مل',' ml'):!dose?T('عصير صافي بدون إضافات','Pure juice, no additions'): (volume-dose)+T(' مل عصير · أضف بعد العصر ',' ml juice · after pressing add ')+dose+T(' مل · ',' ml · ')+(fluid.value==='52'?T('فوران خفيف ونكهة أخف. صبّه ببطء قبل التقديم.','Lighter with bubbles. Pour slowly before serving.'):T('يخفّ تركيز الطعم والحلاوة.','Less intense and less sweet.'));
 }
 mix.setBriefLiquid=(f,w)=>{fluid.value=String(f);portion.value=w?'custom':'10';manual.value=w||'';refreshLiquid();sync();show(-1)};mix.refreshDose=refreshLiquid;liquid.onchange=e=>{if(e.target===manual)return;refreshLiquid();makeMix();sync()};
 const titles=ar()?['السائل','الهدف','الطعم','المكوّن','الكمية']:['Liquid','Goal','Taste','Items','Yield'];
 let current=-1;
 const buttons=titles.map((title,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<small>'+title+' ⌄</small><b></b>';strip.append(b);b.onclick=()=>show(current===i?-1:i);return b});
 strip.append(buttons[0]);
 const idea=document.createElement('button');idea.type='button';idea.className='mjDoseIdea';idea.style.cssText='width:100%;border:none;border-bottom:1px solid #624b2b;display:block;text-align:start;font:inherit;font-size:13px;color:#f0ce94;background:none;padding:10px 3px;cursor:pointer';
 steps.after(idea);idea.hidden=true;
 mix.doseHint=(keys,tastes,volume,goal)=>{
 idea.hidden=!keys||keys.length<2||!!mix.brief?.noWater;if(idea.hidden)return;
 const kinds=keys,hot=kinds.includes('ginger')&&!tastes.includes('spicy'),acid=kinds.includes('lemon')&&!tastes.includes('tart');
 const dilute=hot||acid,percent=hot&&acid?10:5;
 const why=hot&&acid?T('لتهدئة الزنجبيل والحموضة','Soften ginger and tartness'):hot?T('لتخفيف حدّة الزنجبيل','Soften the ginger'):acid?T('لتخفيف الحموضة','Soften tartness'):T('حافظ على نكهة المكونات','Keep the full flavour');
 const dose=dilute?Math.round(volume*percent/100):0;
 const chosen=Number(fluid.value)===(dose?57:0)&&(!dose||Math.round(volume*Number(out.dataset.pct)/100)===dose);
 idea.textContent='✦ '+T('اقتراحي · ','Suggestion · ')+(dose?dose+T(' مل ماي بارد',' ml cold water'):T('بدون ماي','No water'))+' — '+why+(chosen?' ✓':T(' · تطبيق',' · Apply'));
 idea.onclick=()=>{if(chosen){show(0);return}fluid.value=dose?'57':'0';portion.value=String(percent);refreshLiquid();makeMix();sync();show(-1)}
 };
 function show(i){current=i;steps.hidden=i<0;panels.forEach((p,k)=>{p.hidden=i!==k;buttons[k].setAttribute('aria-expanded',String(i===k))})}
 function sync(){
 const goal=mix.querySelector('[name=juiceGoal]:checked').value,ts=[...mix.querySelectorAll('[data-juice-taste]:checked')],num=mix.querySelectorAll('[data-mix-ingredient]:checked').length;
 refreshLiquid();const vals=[fluid.value==='52'?T('غازي','Fizz'):fluid.value==='57'?T('ماي','Water'):T('صافي','Pure'),(ar()?{refresh:'انتعاش',meal:'بعد الأكل',carrot:'جزر',citrus:'فيتامين C',variety:'تنويع'}:{refresh:'Fresh',meal:'Mild',carrot:'Carrot',citrus:'Vit C',variety:'Variety'})[goal],ts.length>1?T('مزيج','Mix')+' '+ts.length:ts[0]?.parentElement.textContent.trim(),num||T('اختر','Select'),mix.querySelector('#juiceMixMl').value+T(' مل',' ml')];
 buttons.forEach((b,k)=>b.lastChild.textContent=vals[k]);
 }
 mix.addEventListener('change',e=>{sync();if(e.target.name==='juiceGoal')show(-1)});
 mix.addEventListener('input',sync);mix.addEventListener('click',e=>{if(e.target.closest('[data-juice-ml],#mjSuggest,#fullLoad'))show(-1);sync()});
 mix.addEventListener('keydown',e=>{if(e.key==='Escape')show(-1)});
 const auto=document.createElement('button');auto.type='button';auto.className='mjAuto';auto.textContent=T('✦ اقترح خلطة','✦ Suggest blend');auto.onclick=()=>{mix.brief=null;mix.querySelector('#mjSuggest').click()};steps.after(auto);
 const clear=document.createElement('button');clear.className='mjAuto';clear.textContent=T('إزالة الكل','Clear all');auto.after(clear);
 clear.onclick=()=>{mix.brief=null;mix.querySelectorAll('[data-mix-ingredient]').forEach(b=>b.checked=false);mix.querySelectorAll('[data-juice-taste]').forEach(b=>b.checked=b.value==='sweet');mix.querySelector('[name=juiceGoal][value=refresh]').checked=true;fluid.value=0;manual.value='';portion.value=10;out.dataset.full='0';mix.querySelector('[data-juice-ml="500"]').click();const search=mix.querySelector('#mjNew input');search.value='';search.dispatchEvent(new Event('input'));show(-1);sync()};
 clear.click();show(-1);sync()
}
function tier(n){
 const i=prepIndex(n);
 return [22,23,24,25,26,29,30,45,46,47,48,49].includes(i)?0:[1,2,5,7,8,9,10,11,12,13,16,31,32,33,34,35,36,56].includes(i)?1:[37,38,39,40,41,42,43,44,53].includes(i)?3:[51,52,54,57,58,59,60].includes(i)?4:2
}
function plan(items){
 const steps=[T('اغسل المكونات وزِنها بعد التجهيز. ركّب المصفاة وضع الإبريق.','Wash, weigh prepared produce, fit the strainer and place the jug.')];
 const groups=ar()?['ورقيات','طرية','متوسطة','صلبة','بعد العصر في الكأس']:['Leaves','Soft','Medium','Hard','In glass after pressing'];
 for(let g=0;g<5;g++){
 if(g===4)steps.push(T('لا تتجاوز خط التعبئة. أغلق الغطاء وشغّل العصارة، ثم أطفئها بعد انتهاء العصر.','Respect the fill line. Close the lid, start and stop when finished.'));
 const batch=items.filter(([n])=>tier(n)===g);
 if(batch.length)steps.push(groups[g]+' · '+batch.map(([n,v])=>{const i=prepIndex(n);return n+' '+v+([31,32,33,34,35,36].includes(i)?T(' (فصوص مقشّرة)',' (peeled segments)'):i===37?' (1 × 1 × 5 cm)':i===0?T(' (بدون البذور، 3 سم)',' (cored, 3 cm)'):[38,41].includes(i)?' (2 cm)':'')}).join('، '))
 }
 return steps
}
function guideRow([n,v],k){
const i=prepIndex(n);
const hint=[31,32,33,34,35,36].includes(i)?T('قشّر وافصل الفصوص','Peel and separate'):i===1?T('الحبوب فقط','Arils only'):i===37?T('أصابع 1 × 1 × 5 سم','Sticks 1 × 1 × 5 cm'):[39,40].includes(i)?T('شرائح 2 مم','Slice 2 mm'):i===0?T('شيل البذور · قطع 3 سم','Core · 3 cm pieces'):tier(n)===4?T('بالكأس بعد العصر','In glass after juicing'):tier(n)===0?T('قصّ بطول 5 سم','Cut to 5 cm'):T('قطع 2 سم بدون نوى','Pit · 2 cm pieces');
return '<label class="pressRow"><input type="checkbox"><i>'+String(k+1).padStart(2,'0')+'</i>'+fruit(n)+'<span>'+esc(n)+'<small>'+hint+'</small></span><strong>'+esc(v)+'</strong></label>'
}
function freshTable(keys,name,grams){
 return '<table class="mjTable"><thead><tr><th>'+T('المكوّن','Ingredient')+'</th><th>'+T('الوزن بعد التجهيز','Prepared weight')+'</th></tr></thead><tbody>'+keys.slice().sort((a,b)=>tier(name(a))-tier(name(b))).map(k=>'<tr><td><label><input type="checkbox">'+fruit(name(k))+esc(name(k))+'</label></td><td style="text-align:end;font-size:15px">'+grams[k]+T(' غ',' g')+'</td></tr>').join('')+'</tbody></table>'
}
let dbPromise;
function database(){
 if(!dbPromise)dbPromise=new Promise((ok,fail)=>{
 const req=indexedDB.open('mj.press.library',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('versions',{keyPath:'id'});
 req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error)
 }).catch(e=>{dbPromise=null;throw e});
 return dbPromise
}
async function versions(batch){
 const db=await database();
 return new Promise((ok,fail)=>{
 const tx=db.transaction('versions',batch?'readwrite':'readonly'),store=tx.objectStore('versions');
 const request=batch?null:store.getAll();
 if(batch)for(const v of batch)store.put(v);
 tx.oncomplete=()=>ok(request?.result);tx.onabort=()=>fail(tx.error)
 })
}
const uniqueID=()=>crypto.randomUUID();
function legacy(){
 const prev=shelf();
 return prev.map((v,i)=>{
 const id='legacy-'+(prev.length-i)+'-'+JSON.stringify([v.title,v.items,v.total]);
 return {...v,id,family:id,date:0}
 })
}
const INFUSION_NAME='منقوع عشبة الليمون',PRESSED_ML=350;
const infusionDoses=v=>v.rev===2?[
 {ml:30,label:T('خفيفة','Light'),notes:[T('أناناس وتفاح أخضر بالمقدمة','Pineapple and green apple up front'),T('حلاوة منعشة، والكيل للون بس','Fresh sweetness, kale mostly for colour'),T('نفحة ليمون عطرية بالآخر','An aromatic lemony lift')]},
 {ml:50,label:T('متوسطة','Medium'),notes:[T('ريحة عشبة الليمون من أول رشفة','Lemongrass from the first sip'),T('أناناس ونعناع متوازنين معها','Balanced with pineapple and mint'),T('دفا زنجبيل خفيف ونهاية نظيفة','Light ginger warmth, clean finish')]},
 {ml:70,label:T('قوية','Strong'),notes:[T('عشبة الليمون هي البطلة','Lemongrass takes the lead'),T('الفاكهة وراها، والقوام أخف','Fruit behind it, lighter body'),T('أثر عطري طويل يشبه الشاي المثلج','A long aromatic finish, like iced tea')]}
]:[
 {ml:20,label:T('خفيفة','Light'),notes:[T('خيار بارد وتفاح أخضر','Cool cucumber and green apple'),T('أناناس حلو، والكيل واضح','Sweet pineapple with the kale in view'),T('نفحة ليمون خفيفة بالآخر','A faint lemony lift at the end')]},
 {ml:40,label:T('متوسطة','Medium'),notes:[T('ليمون وعشب منعش من أول رشفة','Fresh lemon and herb from the first sip'),T('أناناس وتفاح، ومرارة الكيل أخف','Pineapple and apple, softer kale bitterness'),T('نعناع بارد ودفا زنجبيل خفيف','Cool mint and a light ginger warmth')]},
 {ml:60,label:T('قوية','Strong'),notes:[T('ريحة عشبة الليمون هي الأوضح','Lemongrass leads the aroma'),T('قوام أخف، والأناناس يتراجع','Lighter body, pineapple steps back'),T('نهاية عشبية طويلة تشبه الشاي المثلج','A long herbal finish, like iced tea')]}
];
const infusionML=v=>parseFloat(v.items.find(([n])=>prepIndex(n)===60)?.[1])||infusionDoses(v)[1].ml;
const infusionSteps=(v,k=1)=>{const ml=k===1?infusionML(v):nice(infusionML(v)*k),n=Math.max(1,Math.ceil((v.rev===2?4:2)*k-.01)),ways=nice(200*k),stalks=n===1?'عود':n===2?'عودين':n<11?n+' عيدان':n+' عود';return [
 v.rev===2?T('قبل العصر بساعة: خذ '+stalks+' عشبة ليمون، دقها وقطّعها 2 سم. حطها مع '+ways+' مل ماي على نار هادية 8 دقايق وهي مغطاة، واتركها مغطاة 15 دقيقة. صفّها وبرّد المنقوع بالثلاجة. لا تدخل العشبة بالعصارة، أليافها قاسية.','An hour ahead: bruise '+n+' lemongrass stalks and cut into 2 cm pieces. Simmer covered in '+ways+' ml water for 8 minutes, rest covered 15 minutes, strain and chill. Keep the stalks out of the juicer; the fibres are tough.'):T('قبل العصر: دق '+stalks+' عشبة ليمون وانقعهم في '+ways+' مل ماي مغلي ومغطى 10 دقايق. صفّهم وبرّد المنقوع بالثلاجة. لا تدخل العشبة بالعصارة، أليافها قاسية.','Before pressing: bruise '+n+' lemongrass stalks, steep covered in '+ways+' ml boiling water for 10 minutes, strain and chill. Keep the stalks out of the juicer; the fibres are tough.'),
 T('عبّ العصارة: الكيل والنعناع تحت، فوقهم الأناناس والليمون، ثم الخيار والتفاح، والزنجبيل فوق. لا تتجاوز خط التعبئة، واعصر.','Load the juicer: kale and mint first, then pineapple and lemon, then cucumber and apple, with ginger on top. Stay below the fill line and press.'),
 T('صفّ العصير.','Strain the juice.'),
 T('الحين زيد '+ml+' مل من المنقوع البارد ورشة ملح صغيرة، وحرّك.','Now stir in '+ml+' ml of the chilled infusion and a small pinch of salt.'),
 T('ذوقه وقدّمه بارد خلال نص ساعة.','Taste, then serve cold within half an hour.')
]};
function setInfusion(v,ml){
 v.items=v.items.map(([n,g])=>prepIndex(n)===60?[n,ml+' مل']:[n,g]);v.total=PRESSED_ML+ml;v.steps=infusionSteps(v);return v
}
function ownerRecipes(){
 const family='mj-green-lemongrass',base={family,infusion:true,title:T('MJ الأخضر','MJ Green'),category:T('خلطاتي','My blends'),water:0,fluid:0,rating:0,actual:0,answers:[],notes:'',taste:'',tip:''};
 return [
 setInfusion({...base,id:family+'-2',rev:2,date:Date.parse('2026-12-30T21:30:00+03:00'),tip:T('معدّلة بعد تذوّقك: الكيل نزل من 60 إلى 25 غ، والأناناس زاد من 120 إلى 200 غ، والمنقوع صار أقوى.','Revised after your tasting: kale down from 60 to 25 g, pineapple up from 120 to 200 g, and a stronger infusion.'),
 items:[['أناناس','200 غ'],['خيار','160 غ'],['تفاح أخضر','120 غ'],['كرنب أجعد','25 غ'],['ليمون','25 غ'],['نعناع','8 غ'],['زنجبيل','6 غ'],[INFUSION_NAME,'50 مل']]},50),
 setInfusion({...base,id:family,date:Date.parse('2026-12-30T06:00:00+03:00'),
 items:[['خيار','220 غ'],['أناناس','120 غ'],['تفاح أخضر','100 غ'],['كرنب أجعد','60 غ'],['ليمون','25 غ'],['زنجبيل','5 غ'],['نعناع','5 غ'],[INFUSION_NAME,'40 مل']]},40)]
}
/* Every personal recipe gets a real poster: the site photograph whose ingredients are closest to its own. */
const POSTERS=[['juice-recipe-mj-green-iced.webp',[2,14,0,26,32,39,45,60]]];
const LEAF=[22,23,24,25,26,29,30,45,46,47,48];
function posterFor(v){
 const mine=new Map();for(const [n,g] of v.items){const i=prepIndex(n);if(i>=0)mine.set(i===50?0:i,(mine.get(i)||0)+(parseFloat(western(g))||0))}
 const whole=[...mine.values()].reduce((a,b)=>a+b,0)||1,tint=x=>x.some(i=>LEAF.includes(i)&&i!==45)?'green':x.some(i=>[38,1,27].includes(i))?'red':'gold';
 const pool=[...POSTERS,...D.recipes.map(r=>[r.imageAsset,r.ingredients.map(x=>prepIndex(x[0][0])).filter(i=>i>=0)])];
 let best=pool[0],top=-9;
 for(const x of pool){const shared=[...mine].filter(([i])=>x[1].includes(i)),score=shared.reduce((a,[,g])=>a+g,0)/whole+.5*shared.length/mine.size-.6*x[1].filter(i=>!mine.has(i)).length/x[1].length-(tint(x[1])===tint([...mine.keys()])?0:.5);if(score>top){top=score;best=x}}
 return ROOT+best[0]
}
function flavourTags(v){
 const has=(...k)=>v.items.some(([n])=>k.includes(prepIndex(n)));
 return [has(2)&&T('استوائي','Tropical'),has(60)&&T('عطري','Aromatic'),has(22,26,29,47)&&T('أخضر','Green'),has(38,41)&&T('ترابي','Earthy'),has(58,59)&&T('حار','Hot'),has(31,32,33,34,35,36)&&T('حمضي','Citrus'),has(45)&&T('منعش','Fresh'),has(39)&&T('زنجبيل','Ginger')].filter(Boolean).slice(0,3)
}
/* How much do you want to make? Every amount follows. */
const nice=x=>x<2?+x.toFixed(1):x<10?Math.round(x*2)/2:x<100?Math.round(x):Math.round(x/5)*5;
const scaleText=(s,k)=>k===1?s:s.replace(/(\d+(?:\.\d+)?)(\s*)(مل|غ|ml|g)(?![\u0621-\u064aa-z])/g,(_,n,gap,u)=>nice(n*k)+gap+u);
function makeAmount(v,ml){
 const k=ml?ml/v.total:1;if(k===1)return{...v,k};
 return {...v,k,total:ml,water:v.water?nice(v.water*k):v.water,items:v.items.map(([n,g])=>[n,nice(parseFloat(western(g))*k)+(/مل|ml/i.test(g)?' مل':' غ')]),steps:v.infusion?infusionSteps(v,k):(v.steps||[]).map(s=>scaleText(western(s),k))}
}
let pourKeep=null;
function amountPicker(key,items,ml,own,live,pick){
 if(!window.MJ_POUR)return document.createElement('i');
 if(pourKeep?.key!==key)pourKeep={key,el:MJ_POUR.mount({colour:MJ_POUR.colourOf(items),ml,own,ar:ar(),input:v=>pourKeep.live(v),commit:v=>pourKeep.pick(v)})};else pourKeep.el.rebase(own,ml);
 pourKeep.live=live;pourKeep.pick=pick;return pourKeep.el
}
function infusionPicker(v,box,again,k=1,total=v.total){
 const doses=infusionDoses(v),now=infusionML(v),picked=doses.find(d=>d.ml===now)||doses[1];
 const wrap=document.createElement('section');wrap.className='mjInfusion';wrap.style.cssText='margin:4px 0 16px;color:#f1e5d2;text-align:start';
 const head=document.createElement('b');head.style.cssText='display:block;color:#eac789;font-size:15px';head.textContent=T('كمية منقوع عشبة الليمون','Lemongrass infusion amount');
 const when=document.createElement('small');when.style.cssText='display:block;color:#cdb58c;line-height:1.7';when.textContent=T('ينضاف بعد العصر والتصفية، مو داخل العصارة','Add after pressing and straining, never in the juicer');
 const bar=document.createElement('div');bar.style.cssText='display:flex;gap:6px;margin:10px 0 14px';bar.setAttribute('role','group');bar.setAttribute('aria-label',head.textContent);
 for(const d of doses){const on=d.ml===picked.ml,b=document.createElement('button');b.type='button';b.dataset.infusion=d.ml;b.setAttribute('aria-pressed',String(on));
  b.style.cssText='flex:1;min-width:0;min-height:52px;padding:6px 4px;border:1px solid #926f41;border-radius:12px;font:inherit;line-height:1.4;cursor:pointer;'+(on?'background:#ebc786;color:#18120b':'background:#18120b;color:#ebc786');
  b.innerHTML='<span style="display:block">'+esc(d.label)+'</span><small style="display:block;color:inherit">'+(k===1?d.ml:nice(d.ml*k))+T(' مل',' ml')+'</small>';
  b.onclick=()=>{if(on)return;setInfusion(v,d.ml);again();box.querySelector('[data-infusion="'+d.ml+'"]')?.focus({preventScroll:true})};bar.append(b)}
 const list=document.createElement('div');list.setAttribute('role','status');
 picked.notes.forEach((text,i)=>{const line=document.createElement('p'),key=document.createElement('b');line.style.cssText='margin:0 0 8px;line-height:1.65;font-size:15px';key.style.cssText='display:block;color:#dcbc83;font-size:12px;font-weight:600';key.textContent=[T('أول رشفة','First sip'),T('توازن النكهات','On the palate'),T('الأثر الأخير','Finish')][i];line.append(key,text);list.append(line)});
 const foot=document.createElement('small');foot.style.cssText='display:block;color:#cdb58c;line-height:1.7';foot.textContent=T('الناتج التقديري ','Estimated yield ')+total+T(' مل. الإيحاءات متوقعة، تتأكد بعد التذوق.',' ml. Expected notes, to be confirmed by tasting.');
 wrap.append(head,when,bar,list,foot);if(v.rev===2&&v.tip){const why=document.createElement('p');why.className='mjTuned';why.textContent=v.tip;wrap.prepend(why)}box.prepend(wrap)
}
async function allVersions(){
 const items=new Map([...ownerRecipes(),...legacy()].map(v=>[v.id,v]));
 for(const v of await versions())items.set(v.id,v);
 return [...items.values()].sort((a,b)=>b.date-a.date)
}
async function record(v){
 const id=uniqueID();
 await versions([{...v,id,family:v.family||id,date:Date.now()}])
}
function editor(base,done){
 const modal=document.createElement('dialog');
 modal.className='mjStudio';
 modal.innerHTML=`
 <form><header><b>${base?T('إصدار جديد','New version'):T('وصفة جديدة','New recipe')}</b><button type=button data-close>${T('إلغاء','Cancel')}</button></header>
 <label>${T('اسم الوصفة','Recipe name')}<input name="recipe" required maxlength="100"></label>
 <section><label>${T('التصنيف','Category')}<input name="category" list="mjGroups" maxlength="55"></label><label>${T('الهدف بالمل','Target ml')}<input type=number min=1 required name="volume"></label></section>
 <b>${T('الوزن بعد التجهيز · غ','Prepared weight · g')}</b><div data-rows></div>
 <button type=button data-plus>＋ ${T('مكوّن','Ingredient')}</button>
 <section><select name="fluid" aria-label="${T('السائل','Liquid')}"><option value="0">${T('صافي','Pure')}</option><option value="57">${liquidName(57)}</option><option value="52">${liquidName(52)}</option></select><label data-waterlabel>${T('بعد العصر · مل','After pressing · ml')}<input type=number min=1 name="water"></label></section>
 <details><summary>${T('التجربة والتقييم','Tasting notes')}</summary>
 <label>${T('الناتج الفعلي بالمل','Actual ml')}<input name=actual type=number min=1></label>
 <select name=stars aria-label="${T('التقييم','Rating')}"><option value=0>—</option>${[1,2,3,4,5].map(i=>'<option value='+i+'>'+ '★'.repeat(i)+'</option>').join('')}</select>
 <label>${T('شلون الطعم؟ شنو تغيّر؟','Taste and changes')}<textarea name=notes></textarea></label></details>
 <small role=status></small><footer><button type=submit>${base?T('احفظ كإصدار جديد','Save new version'):T('أضف لوصفاتي','Add to my recipes')}</button></footer></form>`;
 document.body.append(modal);modal.onclose=()=>modal.remove();
 const $=q=>modal.querySelector(q),form=$('form'),f=form.elements,rows=$('[data-rows]');
 $('[data-close]').onclick=()=>modal.close();
 if(base?.family&&base.items.some(([n])=>[51,52,54,57,60].includes(prepIndex(n))||prepIndex(n)<0)){
 modal.remove();alert(T('هذه الإضافات تحتاج وحدات خاصة.','These additions require special units.'));return
 }
 f.recipe.value=base?.title||'';f.category.value=base?.category||'';f.volume.value=base?.total||500;
 f.fluid.value=base?.water?String(+base.fluid===52?52:57):'0';f.water.value=base?.water||50;
 f.fluid.onchange=()=>{$('[data-waterlabel]').hidden=f.water.disabled=!+f.fluid.value;f.water.required=!f.water.disabled};f.fluid.onchange();
 const opts=groups.map((g,k)=>'<optgroup label="'+esc(L(g))+'">'+catalog.filter(c=>c.i===k).map(c=>'<option value="'+prepIndex(c.name)+'">'+esc(title(c))+'</option>').join('')+'</optgroup>').join('')+'<optgroup label="'+T('إضافات بعد العصر','After pressing')+'">'+[58,59].map(i=>'<option value="'+i+'">'+L(prepNames[i])+'</option>').join('')+'</optgroup>';
 function add(n='',v=''){
 const line=document.createElement('section');
 line.innerHTML='<select aria-label="'+T('المكوّن','Ingredient')+'" required><option value="">'+T('اختر','Choose')+'</option>'+opts+'</select><input aria-label="'+T('غرام','Grams')+'" required type=number step=any min=0.01><button type=button aria-label="'+T('استبعاد من الخلطة','Remove from blend')+'">−</button>';
 const select=line.firstChild,idx=prepIndex(n);
 if(n&&idx>=0){if(![...select.options].some(o=>+o.value===idx&&o.value!==''))select.add(new Option(n,idx));select.value=String(idx)}
 if(v)line.children[1].value=parseFloat(v);
 line.lastChild.onclick=()=>line.remove();rows.append(line);return select
 }
 if(base)base.items.forEach(x=>add(...x));else{add();add()}
 $('[data-plus]').onclick=()=>add().focus();
 form.onsubmit=async e=>{
 e.preventDefault();const status=$('small'),total=+f.volume.value,water=f.water.disabled?0:+f.water.value;
 const pairs=[...rows.children].map(l=>[+l.firstChild.value,+l.children[1].value]);
 if(!f.recipe.value.trim()||!pairs.length||water>=total||new Set(pairs.map(x=>x[0])).size!==pairs.length){status.textContent=T('تحقق من الاسم والكمية، واختر كل مكوّن مرة واحدة.','Check name and volume. Use each ingredient once.');return}
 const items=pairs.map(([k,g])=>[L(prepNames[k]),g+T(' غ',' g')]).sort((a,b)=>tier(a[0])-tier(b[0]));
 const submit=$('[type=submit]');submit.disabled=true;
 try{await record({family:base?.family,title:f.recipe.value.trim(),category:f.category.value.trim(),total,water,fluid:+f.fluid.value,items,steps:plan(items),notes:f.notes.value.trim(),rating:+f.stars.value,actual:+f.actual.value,answers:[]})}
 catch{status.textContent=T('تعذّر الحفظ. راجع مساحة المتصفح.','Save failed. Check storage.');submit.disabled=false;return}
 modal.close();done()
 };
 modal.showModal()
}
const western=v=>String(v??'').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)));
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.95 6.2 6.8.88-5 4.7 1.28 6.74L12 17.42l-6.03 3.3 1.28-6.74-5-4.7 6.8-.88z"/></svg>';
const starsHTML=r=>{const n=Math.max(0,Math.min(5,Math.round((Number(r)||0)*2)/2));return '<span class="mjStars'+(n?'':' isEmpty')+'" role="img" aria-label="'+(n?T(n+' من 5',n+' out of 5'):T('بدون تقييم','Not rated'))+'">'+Array.from({length:5},(_,i)=>{const f=Math.max(0,Math.min(1,n-i));return '<i style="--i:'+i+'">'+STAR+(f?'<b style="width:'+f*100+'%">'+STAR+'</b>':'')+'</i>'}).join('')+'</span>'};
document.head.insertAdjacentHTML('beforeend','<style id=mjV40>\n#app .mjBrowseHidden,#app .mjPersonalMode>.iceSectionHead[hidden],#sigbar [hidden]{display:none!important}\n#sigbar{display:flex!important;gap:4px!important;overflow:auto;scrollbar-width:none;border-bottom:1px solid #4d3c28;padding-bottom:8px}\n#sigbar button{font-size:clamp(12px,3.2vw,15px)!important;min-height:44px;justify-content:center;flex:1!important;border:0!important;background:transparent!important;border-radius:4px!important}\n#sigbar button[aria-expanded=true]{background:#2c2114!important;color:#f9d693!important;box-shadow:inset 0 -2px #e4bd79}\n#sigbook [data-results]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:12px}\n#sigbook .sigSaved{margin:0!important;border:1px solid #55432d;border-radius:16px;background:linear-gradient(135deg,#21180e,#100e0a 62%);overflow:hidden;min-width:0}\n#sigbook .sigSaved[open]{grid-column:1/-1}\n#sigbook .mjPersonalCard{display:block!important;list-style:none;padding:15px!important;border:0!important;background:none!important;cursor:pointer}\n#sigbook .mjPersonalCard::-webkit-details-marker{display:none}\n.mjPersonalMeta,.mjPersonalTitle{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#d7bc8d;font-size:12px}\n.mjPersonalTitle{margin:9px 0;color:#fff3da;font-size:20px;line-height:1.5}.mjPersonalTitle strong{overflow-wrap:anywhere}\n.mjPersonalIcons{display:flex;gap:9px;align-items:center;min-height:70px;margin:10px 0;overflow:hidden}\n.mjPersonalIcons>span{display:flex;flex:1;min-width:0;align-items:center;flex-direction:column;gap:3px;text-align:center}.mjPersonalIcons small{font-size:10px;line-height:1.15;white-space:normal}\n.mjPersonalIcons .mjFruit{width:46px;height:46px}.mjStarDisplay{display:inline-flex;gap:2px;color:#edc375;letter-spacing:0;font-size:20px;white-space:nowrap}.mjStarDisplay .off{color:#796c56}.mjTrial{color:#d6b47d}\n.mjPersonalDetail{padding:12px;border-top:1px solid #4f3d27}.mjPersonalTabs,.mjPersonalActions{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.mjPersonalTabs button{flex:1!important;background:transparent!important;border:0!important;border-bottom:1px solid #4d3c28!important;border-radius:0!important;font-size:13px!important}.mjPersonalTabs button[aria-pressed=true]{border-bottom:2px solid #edca89!important;color:#fff1d0!important}.mjPersonalActions{margin-top:12px}.mjPersonalActions .mjRate{margin:0;padding:0}.mjPersonalDetail .pressRow{display:flex;align-items:center;gap:7px;padding:10px 0;border-bottom:1px solid #4d3c28}.mjPersonalDetail .pressRow>span{flex:1;min-width:0}.mjPersonalDetail .pressRow small{display:block;color:#bca98a;font-size:12px}.mjPersonalDetail .pressRow i{font-size:11px;color:#bca98a}.mjPersonalDetail .pressRow input{accent-color:#dcb778}.mjPersonalDetail .pressRow strong{white-space:nowrap;color:#edca89}.mjTasteBrief{margin:5px 0;font-size:13px}\n.mjTaste .tasteIcon{display:none!important}.mjTaste h2{text-align:start!important;font-size:clamp(21px,5vw,27px)!important;margin:10px 0 15px!important}.mjTaste .tasteStars{gap:5px}.mjTaste .tasteStars button{font-family:Arial,sans-serif!important;font-size:clamp(25px,7vw,38px)!important;padding:4px!important;min-width:0!important;background:#211b12!important;color:#87765d!important;border-color:#635033!important}.mjTaste .tasteStars button.starFilled{color:#f4c56c!important;background:#382b16!important;border-color:#d6ae6e!important}.mjTaste .mjScore{text-align:center;font-size:19px;color:#edca89;margin:16px 0}\n.mjTaste .mjPhase{color:#bda278;font-size:12px;text-align:end}.mjTaste section.mjSense{display:block;margin:12px 0!important}.mjSense h3{margin:0 0 7px;font-size:15px;color:#e5c895}.mjSenseOptions{display:flex;gap:5px;flex-wrap:wrap}.mjSenseOptions button{flex:1;min-height:43px;font-size:13px!important;padding:6px!important}\n.mjTouchGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.mjTouchGrid button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:125px;text-align:center}.mjTouchGrid .mjFruit,.mjNone{width:50px;height:50px;display:block;flex:none}.mjNone{font-size:32px}.mjTouchGrid small{font-size:11px!important;color:inherit!important}\n.mjRevisionHead,.mjRevisionRow{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(48px,.7fr) minmax(64px,.75fr);gap:6px;align-items:center;padding:9px 0;border-bottom:1px solid #493b27;font-size:13px}.mjRevisionRow>span:first-child{display:flex;gap:5px;align-items:center;min-width:0}.mjRevisionRow>span:first-child>span{min-width:0;overflow-wrap:anywhere}.mjRevisionRow .mjFruit{flex:none;width:30px;height:30px}.mjRevisionRow input{width:100%;font-size:16px;text-align:center;direction:ltr}.mjRevisionRow small{color:#edca89;font-size:10px}.mjRevisionSummary{display:flex;gap:6px;flex-wrap:wrap}.mjRevisionSummary span{background:#2c2316;color:#edca89;padding:4px 8px;border-radius:8px;font-size:12px}\n.mjSpiceIcon,.mjExtraSymbol{display:inline-block;width:36px;height:36px;flex:none;background-repeat:no-repeat}.mjExtraSymbol{font-size:24px;text-align:center}.mjTaste .mjFruit{display:inline-block;flex:none}\n@media(max-width:340px){.mjTaste{padding:12px!important}.mjPersonalIcons .mjFruit{width:36px;height:36px}.mjPersonalIcons{gap:4px}.mjTaste footer button{font-size:12px!important;padding:7px!important}}\n</style>');
/* Rating lives on the card: pour how much you liked it, then say why in two taps. It saves itself. */
const TASTE=[['ما ناسبتني','Not for me'],['يبيلها شغل','Needs work'],['زينة','Good'],['حلوة','Lovely'],['كيّفتني','Loved it']];
function quickTaste(v,extra={}){
 const s=document.createElement('section');s.className='mjQuick';s.style.setProperty('--juice',window.MJ_POUR?MJ_POUR.colourOf(v.items.map(([n,g])=>[prepIndex(n),parseFloat(western(g))])):'#d9b26a');
 let rate=Math.round((v.rating||0)*2)/2,over=new Set(v.why?.over||[]),lost=new Set(v.why?.lost||[]),note=v.notes||'',timer=0,own=!!note&&note!==say();
 const name=n=>prepNames[prepIndex(n)]?L(prepNames[prepIndex(n)]):n,and=a=>a.length<2?a.join(''):a.slice(0,-1).join(T('، ',', '))+T(' و',' and ')+a.at(-1);
 const the=n=>ar()&&!/ال|عشبة/.test(n)?'ال'+n.split(' ')[0]:n;
 function say(){const o=[...over].map(n=>the(name(n))),l=[...lost].map(n=>the(name(n)));if(!rate)return'';let t=L(TASTE[Math.ceil(rate)-1]),b=[];if(o.length)b.push(and(o)+T(o.length>1?' طغوا على الباقي':' طغى على الباقي',' took over'));if(l.length)b.push(and(l)+T(l.length>1?' ما بانوا':' ما بان',' got lost'));return t+(b.length?T('، ',': ')+b.join(T('، و',', ')):'')}
 async function save(){const saved={...v,...extra,rating:rate,why:{over:[...over],lost:[...lost]},notes:note,date:Date.now(),answers:v.answers||[],actual:v.actual||0};if(!saved.id)saved.id=v.id=uniqueID();if(!v.steps?.length)saved.steps=v.steps||[];try{await versions([saved]);Object.assign(v,{rating:rate,why:saved.why,notes:note});s.dataset.saved='1';setTimeout(()=>delete s.dataset.saved,1400)}catch{s.querySelector('output').textContent=T('ما انحفظ، جرّب مرة ثانية','Not saved, try again')}}
 const later=()=>{clearTimeout(timer);timer=setTimeout(save,350)};
 s.innerHTML='<div class="mjQuickRow"><b>'+T('عجبتك؟','Liked it?')+'</b><div class="mjStarDrag" role="slider" tabindex="0" aria-label="'+T('التقييم','Rating')+'" aria-valuemin="0" aria-valuemax="5">'+Array.from({length:5},(_,i)=>'<i>'+STAR+'<b>'+STAR+'</b></i>').join('')+'</div></div><output aria-live="polite"></output><div class="mjWhy"><div><p></p><div class="mjWhyList">'+v.items.map(([n])=>'<button type="button" data-n="'+esc(n)+'">'+fruit(n)+'<span>'+esc(name(n))+'</span></button>').join('')+'</div></div></div>';
 const out=s.querySelector('output'),why=s.querySelector('.mjWhy');let ask='over',open=false;
 const drag=s.querySelector('.mjStarDrag'),cells=[...drag.children];let held=false,was=rate;
 function fill(v){cells.forEach((c,i)=>{const f=Math.max(0,Math.min(1,v-i));c.lastChild.style.width=f*100+'%';c.classList.toggle('full',f===1)});drag.setAttribute('aria-valuenow',v);drag.setAttribute('aria-valuetext',v?T(v+' من 5','' +v+' out of 5'):T('بدون تقييم','Not rated'))}
 const at=e=>{const b=drag.getBoundingClientRect(),q=(ar()?b.right-e.clientX:e.clientX-b.left)/b.width*5;return Math.max(.5,Math.min(5,Math.ceil(q*2)/2))};
 const live=v=>{if(v===rate)return;rate=v;own=false;fill(v);s.classList.add('rated');note=say();out.textContent=note};
 const end=()=>{ask='over';open=true;paint();later()};
 drag.onpointerdown=e=>{if(!e.isPrimary)return;held=true;s.classList.add('held');drag.setPointerCapture?.(e.pointerId);live(at(e))};
 drag.onpointermove=e=>{if(held)live(at(e))};
 drag.onpointerup=()=>{if(held){held=false;s.classList.remove('held');end()}};
 drag.onpointercancel=()=>{if(held){held=false;s.classList.remove('held');paint();later()}};
 drag.onkeydown=e=>{const d={ArrowUp:.5,ArrowDown:-.5,ArrowLeft:ar()?.5:-.5,ArrowRight:ar()?-.5:.5}[e.key];if(d){e.preventDefault();live(Math.max(.5,Math.min(5,rate+d)));end()}};
 function paint(){s.classList.toggle('rated',!!rate);fill(rate);if(!own)note=say();out.textContent=note;why.classList.toggle('open',open&&!!rate);
  why.querySelector('p').textContent=ask==='over'?T('شنو طغى على الباقي؟','What took over?'):T('وشنو ما بان؟','What got lost?');
  s.querySelectorAll('[data-n]').forEach(b=>{const n=b.dataset.n;b.setAttribute('aria-pressed',String((ask==='over'?over:lost).has(n)));b.hidden=ask==='lost'&&over.has(n)});step.textContent=ask==='over'?(over.size?T('التالي','Next'):T('ولا شي','Nothing')):T('تم','Done')}
 const step=document.createElement('button');step.type='button';step.className='mjWhyNext';why.firstChild.append(step);
 s.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.n){const set=ask==='over'?over:lost,n=b.dataset.n;set.has(n)?set.delete(n):set.add(n);if(ask==='over')lost.delete(n);own=false;later()}else if(ask==='over'){ask='lost';why.classList.remove('turn');void why.offsetWidth;why.classList.add('turn')}else open=false;paint();if(b===step||b.dataset.n)later()};
 out.onclick=()=>{if(!rate||out.querySelector('textarea'))return;const a=document.createElement('textarea');a.maxLength=180;a.value=note;a.setAttribute('aria-label',T('رايك بكلامك','In your words'));out.replaceChildren(a);a.focus();a.onblur=()=>{note=a.value.trim();own=!!note;paint();save()}};
 paint();return s
}
function setupShelf(){
 const root=ctx.main,mix=root.querySelector('.juiceMixer'),bar=root.querySelector('#sigbar'),book=root.querySelector('#sigbook');
 const [btn,saved]=bar.children,create=document.createElement('button'),all=document.createElement('button');all.textContent=T('كل الوصفات','All recipes');bar.prepend(all);
 create.textContent=T('＋ وصفة','＋ Recipe');bar.append(create);
 let data=[],families=[],limit=12,seq=0;
 book.innerHTML=`<div style="display:flex;gap:6px;flex-wrap:wrap"><input style="flex:1;width:130px" type=search placeholder="${T('اسم أو مكوّن','Name or ingredient')}"><select aria-label="${T('التصنيف','Category')}"></select><select data-state aria-label="${T('حالة التقييم','Rating status')}"><option value="">${T('كل الحالات','All statuses')}</option><option value="rated">${T('مقيّمة','Rated')}</option><option value="trial">${T('بانتظار التجربة','Awaiting tasting')}</option></select><select data-sort aria-label="${T('الترتيب','Sort')}"><option value="recent">${T('الأحدث','Newest')}</option><option value="name">${T('الاسم','Name')}</option><option value="rating">${T('الأعلى تقييمًا','Top rated')}</option></select></div><datalist id=mjGroups></datalist><p role=status></p><div data-results></div><button data-more>${T('عرض المزيد','Show more')}</button><details><summary>${T('نسخة احتياطية','Backup')}</summary><button data-backup>${T('تصدير وصفاتي','Export recipes')}</button><button data-restore>${T('استيراد','Import')}</button><input type=file hidden accept=".json"></details>`;
 const $=q=>book.querySelector(q),q=$('input'),cat=$('select'),results=$('[data-results]'),status=$('p'),more=$('[data-more]');
 const failure=()=>status.textContent=T('تعذّر فتح المكتبة. تحقق من التخزين أو الملف.','Check browser storage or file.');
 function open(which){
 mix.hidden=which!==1;book.hidden=which!==2;
 all.setAttribute('aria-expanded',String(which===0));btn.setAttribute('aria-expanded',String(which===1));saved.setAttribute('aria-expanded',String(which===2));create.hidden=which!==2;
 root.querySelector('#juice-recipes').classList.toggle('mjPersonalMode',which!==0);
 for(const el of root.querySelectorAll('.juiceSmartFilterDock,.iceTools,.iceListHead,#iceGrid,#morePress'))el.classList.toggle('mjBrowseHidden',which!==0);
 const head=root.querySelector('.iceSectionHead');head.hidden=which!==0;
 if(which===2)refresh()
 }
 all.onclick=()=>open(0);
 function present(v,box){
 if(v.infusion)v.steps=infusionSteps(v);
 const m=makeAmount(v,+box.dataset.ml||0),label=x=>x.items.map(([n,g])=>[prepNames[prepIndex(n)]?L(prepNames[prepIndex(n)]):n,western(g).replace(/(غ|g)$/i,T('غ','g')).replace(/(مل|ml)$/i,T('مل','ml'))]);
 const items=label(m),own=label(v);
 box.innerHTML='<div class="mjPersonalTabs"><button type="button" data-pane="ingredients" aria-pressed="true">'+T('المقادير','Ingredients')+'</button><button type="button" data-pane="method" aria-pressed="false">'+T('التحضير','Preparation')+'</button><button type="button" data-pane="taste" aria-pressed="false">'+T('التذوق','Tasting')+'</button></div><div data-personal-pane="ingredients">'+items.slice().sort((a,b)=>tier(a[0])-tier(b[0])).map(([n,g],i)=>guideRow([n,g],i)).join('')+(m.water?guideRow([liquidName(v.fluid),m.water+T(' مل',' ml')],items.length):'')+'</div><div data-personal-pane="method" hidden>'+items.slice().sort((a,b)=>tier(a[0])-tier(b[0])).map(([n,g],i)=>guideRow([n,g],i)).join('')+(m.water?guideRow([liquidName(v.fluid),m.water+T(' مل',' ml')],items.length):'')+'<details'+(v.infusion?' open':'')+'><summary>'+T('خطوات التحضير','Preparation steps')+'</summary><ol>'+(m.steps||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details></div><div data-personal-pane="taste" hidden>'+starsHTML(v.rating)+(v.actual?'<p>'+western(v.actual)+T(' مل فعلي',' ml actual')+'</p>':'')+(v.notes?'<p>'+esc(v.notes)+'</p>':'')+(v.answers||[]).map(x=>'<p class="mjTasteBrief">'+esc(x)+'</p>').join('')+'</div><div class="mjPersonalActions"><button data-edit-personal>'+T('تعديل المقادير','Edit amounts')+'</button></div>';
 box.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-pane]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));box.querySelectorAll('[data-personal-pane]').forEach(x=>x.hidden=x.dataset.personalPane!==b.dataset.pane)});
 const edit=box.querySelector('[data-edit-personal]');edit.hidden=v.items.some(([n])=>[51,52,54,57,60].includes(prepIndex(n))||prepIndex(n)<0);
 edit.onclick=()=>editor(v,updated);
 const action=box.querySelector('.mjPersonalActions');prepShare(action,()=>({...m,items}));tastePanel(action,{...v,personal:true,items:own},updated);action.querySelector('.mjTasteEntry').textContent=T('طوّرها','Develop');
 if(v.infusion)infusionPicker(v,box,()=>present(v,box),m.k,m.total);
 const card=box.dataset.old?null:box.parentElement;const paint=q=>{const list=label(q),amount=new Map(list);for(const r of box.querySelectorAll('.pressRow')){const n=[...r.querySelector('span').childNodes].find(c=>c.nodeType===3)?.textContent,s=r.querySelector('strong');if(amount.has(n))s.textContent=amount.get(n);else if(q.water)s.textContent=q.water+T(' مل',' ml')}if(card){card.querySelector('[data-total]').textContent=q.total+T(' مل',' ml');const cells=card.querySelectorAll('[data-rows] strong');[...list.map(x=>x[1]),q.water+T(' مل',' ml')].forEach((x,i)=>{if(cells[i])cells[i].textContent=x})}};
 box.prepend(amountPicker(box,v.items.map(([n,g])=>[prepIndex(n),parseFloat(western(g))]),m.total,v.total,n=>paint(makeAmount(v,n)),n=>{box.dataset.ml=n;const seat=document.activeElement;present(v,box);if(pourKeep.el.contains(seat))seat.focus({preventScroll:true})}));paint(m)
 }
 function draw(){
 const term=normalize(q.value).replace(/لايم/g,'ليماخضر').replace(/^كيل$/,normalize('كرنب أجعد'));
 const hits=families.filter(group=>(!$('[data-state]').value||($('[data-state]').value==='rated')===!!group[0].rating)&&(!cat.value||group[0].category===cat.value)&&(!term||group.some(v=>normalize([v.title,v.category,v.notes,...v.items.flatMap(([n])=>prepNames[prepIndex(n)]||[n])].join(' ')).includes(term))));
 if($('[data-sort]').value==='name')hits.sort((a,b)=>a[0].title.localeCompare(b[0].title,ar()?'ar':'en'));if($('[data-sort]').value==='rating')hits.sort((a,b)=>(b[0].rating||0)-(a[0].rating||0));
 results.replaceChildren();more.hidden=hits.length<=limit;
 status.textContent=hits.length?hits.length+T(' وصفة شخصية',' personal recipes'):T('ما فيه وصفات مطابقة','No matching recipes');
 for(const group of hits.slice(0,limit)){
 const v=group[0],d=document.createElement('details');d.className='sigSaved';d.dataset.family=v.family;
 const rows=v.items.map(([n,g])=>[prepNames[prepIndex(n)]?L(prepNames[prepIndex(n)]):n,western(g).replace(/(غ|g)$/i,T('غ','g')).replace(/(مل|ml)$/i,T('مل','ml')),prepIndex(n)]);
 d.innerHTML='<summary class="mjPersonalCard"><div class="iceCard ucCard"><div class="productImage ucRecipeImage"><img src="'+posterFor(v)+'" alt="" loading="lazy" width="1448" height="1086"></div><div class="productBody"><p class="ucMaker">'+esc(v.category||T('خلطاتي','My blends'))+'</p><h3 class="ucTitle">'+esc(western(v.title))+'</h3><small>'+T('قبل العصر · الناتج ','Before pressing · yields ')+'<b data-total>'+western(v.total)+T(' مل',' ml')+'</b></small><div data-rows>'+rows.map(([n,g,i])=>'<div'+(i===60?' data-card-dose':'')+'>'+row(n,g)+'</div>').join('')+(v.water?row(liquidName(v.fluid),v.water+T(' مل',' ml')):'')+'</div><div class="ucFacts">'+flavourTags(v).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><div class="ucFooter"><span class="ucDetails">'+T('المكونات والتحضير','Ingredients & method')+'</span><span class="ucRecipeStock">'+(group.length>1?group.length+T(' إصدارات',' versions'):v.items.length+T(' مكونات',' ingredients'))+'</span></div></div></div></summary><div class="mjPersonalDetail"></div>';
 d.ontoggle=()=>{if(!d.open||d.lastChild.childElementCount)return;
 const panel=d.lastChild;present(v,panel);
 if(group.length>1){const history=document.createElement('select');history.setAttribute('aria-label',T('الإصدارات','Versions'));group.forEach((x,i)=>history.add(new Option('#'+(group.length-i)+' · '+x.title+' · '+x.total+T(' مل',' ml'),i)));history.onchange=()=>{panel.dataset.old=+history.value||'';panel.dataset.ml='';present(group[+history.value],panel)};d.insertBefore(history,panel)}};
 const w=document.createElement('div');w.className='mjSavedCard';w.append(d,quickTaste(v));results.append(w)
 }
 }
 async function refresh(){
 const token=++seq;let failed=false,next;
 try{next=await allVersions()}catch{next=[...ownerRecipes(),...legacy()];failed=true}
 if(token!==seq)return;data=next;
 const map=new Map();for(const v of data.filter(v=>!v.ratingOnly)){if(!map.has(v.family))map.set(v.family,[]);map.get(v.family).push(v)}
 families=[...map.values()];saved.innerHTML='<span aria-hidden="true">♡</span>'+T('وصفاتي','My recipes')+' <b dir="ltr">'+families.length+'</b>';
 const previous=cat.value,options=[...new Set(families.map(g=>g[0].category).filter(Boolean))];
 cat.replaceChildren(new Option(T('الكل','All'),''));$('#mjGroups').replaceChildren();
 for(const name of options){cat.add(new Option(name,name));$('#mjGroups').append(new Option(name,name))}
 if(options.includes(previous))cat.value=previous;
 draw();if(failed)failure()
 }
 function updated(){q.value=cat.value='';limit=12;open(2);bar.scrollIntoView({block:'center'})}
 q.oninput=cat.onchange=$('[data-sort]').onchange=$('[data-state]').onchange=()=>{limit=12;draw()};more.onclick=()=>{limit+=12;draw()};
 $('[data-backup]').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'mj.press.1',versions:data})],{type:'application/json'}));a.download='MJ-Press.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
 const file=$('input[type=file]');$('[data-restore]').onclick=()=>file.click();
 file.onchange=async()=>{try{
 const pack=JSON.parse(await file.files[0].text()),ids=new Set((await allVersions()).map(x=>x.id));
 if(pack.format!=='mj.press.1'||!Array.isArray(pack.versions))throw Error();
 const batch=pack.versions.filter(v=>{
 if(!v||![v.id,v.family,v.title].every(s=>typeof s==='string'&&s.trim())||!Number.isFinite(v.date)||!(Number.isFinite(v.total)&&v.total>0)||!Array.isArray(v.items)||!v.items.length||v.items.some(pair=>!Array.isArray(pair)||typeof pair[0]!=='string'||!['string','number'].includes(typeof pair[1])||!Number.isFinite(parseFloat(pair[1]))||!(parseFloat(pair[1])>0))||!Array.isArray(v.steps)||!v.steps.every(s=>typeof s==='string')||(v.answers&&!Array.isArray(v.answers))||['category','notes','taste','tip'].some(k=>v[k]!=null&&typeof v[k]!=='string')||[v.rating,v.water,v.actual,v.fluid].some(n=>n!=null&&!Number.isFinite(+n)))throw Error();
 return !ids.has(v.id)});
 if(batch.length)await versions(batch);updated()
 }catch{failure()}finally{file.value=''}};
 saved.textContent=T('وصفاتي','My recipes');open(0);refresh();btn.onclick=()=>open(mix.hidden?1:0);saved.onclick=()=>open(book.hidden?2:0);
 create.onclick=()=>editor(null,updated);
 root.querySelector('#juiceMixResult').addEventListener('signature',updated)
}

if(!document.getElementById('mjStudioStyles'))document.head.insertAdjacentHTML('beforeend',`<style id=mjStudioStyles>.mjStudio{box-sizing:border-box;width:min(94vw,520px);max-height:88dvh;padding:16px;color:#fff1d9;background:#14110e;border:1px solid #725636;border-radius:18px}.mjStudio::backdrop{background:#000b}
 .mjStudio :is(input,button,select,textarea),#sigbook :is(input:not([type=checkbox]),button,select){font:inherit;font-size:16px;min-width:0;max-width:100%;box-sizing:border-box;border:1px solid #695336;border-radius:9px;background:#1d1812;color:#ffe6b9;padding:8px;min-height:44px}
 .mjStudio input,.mjStudio textarea{width:100%}.mjStudio label{display:block;margin:8px 0;color:#d8be92;font-size:14px}.mjStudio header,.mjStudio section,.mjStudio footer{display:flex;gap:7px;align-items:center;justify-content:space-between}.mjStudio section{margin:6px 0}.mjStudio section select{flex:1}.mjStudio section input{width:76px}.mjStudio footer{position:sticky;bottom:0;background:#14110e;padding-block:8px}.mjStudio [type=submit]{background:#edca89;color:#211608;flex:1}.mjStudio button{cursor:pointer}.mjStudio small{color:#efc278}.mjStudio [hidden],#sigbook [hidden]{display:none!important}</style>`);
function blendName(m){
 const sorted=m.items.slice().sort((a,b)=>parseFloat(b[1])-parseFloat(a[1]));
 const a=sorted[0]?.[0]||m.recipe||'MJ',b=sorted[1]?.[0];
 const note=m.items.find(([n])=>[39,45,32,33,40].includes(prepIndex(n))&&n!==a)?.[0]||b;
 const lead=+m.fluid===52?T('فوران','Fizz'):[38,1,10,9].includes(prepIndex(a))?T('ياقوت','Ruby'):[31,37,2,34].includes(prepIndex(a))?T('شروق','Sunrise'):T('نسيم','Breeze');
 return lead+' · '+a+(note?' × '+note:'')
}
function tasteProposal(m,goal){
 const unit=T(' غ',' g'),scale=m.total/500||1;
 const list=m.items.map(([n,v])=>({n,v:String(v),i:prepIndex(n),q:parseFloat(v)}));
 const old=new Map(list.map(x=>[x.n,x.q]));
 const set=(ids,dir,add,qty,factor=.2)=>{
 if(!dir)return;
 const x=list.find(x=>ids.includes(x.i)&&Number.isFinite(x.q));
 if(x)x.q=Math.max(0.01,x.q*(1+dir*factor));
 else if(dir>0)list.push({n:L(prepNames[add]),v:unit,i:add,q:qty*scale});
 };
 const sweet=[3,2,4,8,9,31,34,37,50,5,6,12];
 set(sweet,goal.sweet,3,40,.15);
 set([32,33],goal.acid,33,8,.25);
 set([39,58,59],goal.heat,39,2,.25);
 if(goal.touch==='mint')set([45],1,45,1,.25);
 if(goal.touch==='ginger')set([39],1,39,2,.2);
 if(goal.touch==='cayenne')set([58],1,58,.05,.2);
 if(goal.touch==='chili')set([59],1,59,.5,.2);
 if(goal.sweet<0&&!list.some(x=>sweet.includes(x.i)))set([14],1,14,40,.15);
 if(goal.acid<0&&!list.some(x=>[32,33].includes(x.i)))set([3,4],1,3,40,.15);
 if(goal.body<0&&!m.water){const watery=list.find(x=>[14,5,6].includes(x.i)&&Number.isFinite(x.q));if(watery)watery.q*=.9;set([3,2,4,37,31],1,3,25,.1)}
 const water=Math.max(0,Math.min(m.total-1,Math.round((m.water||0)+goal.body*m.total*.08)));
 const items=list.map(x=>[x.n,!Number.isFinite(x.q)||old.get(x.n)===x.q?x.v:(+x.q.toFixed(x.q<1?2:1))+(/ml|مل/.test(x.v)?T(' مل',' ml'):unit)]);
 const changed=JSON.stringify(items)!==JSON.stringify(m.items)||water!==(m.water||0);
 const theme=goal.touch==='mint'?T('نسيم','Breeze'):goal.heat>0||['ginger','cayenne','chili'].includes(goal.touch)?T('وهج','Fire'):goal.acid>0?T('إشراقة','Zest'):goal.sweet>0?T('رحيق','Nectar'):goal.body>0?T('خفّة','Light'):T('لمسة','Twist');
 return {items,water,changed,theme};
}
function tastePanel(out,m,done){
 const wrap=document.createElement('section');wrap.className='mjRate';out.append(wrap);
 const base={title:m.title||m.recipe||blendName(m),category:m.category||T('المعصرة','The Press'),family:m.family||uniqueID(),total:m.total,items:m.items,steps:m.steps||[],fluid:Number(m.fluid)||0,water:m.water??Math.round(m.total*(m.pct||0)/100),taste:m.taste||'',notes:m.notes||'',actual:m.actual||0};
 const entry=document.createElement('button');entry.type='button';entry.textContent=T('طوّرها','Develop');entry.className='mjTasteEntry';entry.style.cssText='min-height:44px;padding:10px 18px;color:#edca89;border:1px solid #80633f;border-radius:10px;background:#1b160f;font:inherit';wrap.append(entry);
 if(m.recipeId){const actions=ctx.main.querySelector('.iceRecipeActions');if(actions){actions.querySelector('[data-mj-taste-entry]')?.remove();const b=entry.cloneNode(true);b.dataset.mjTasteEntry='1';actions.append(b);b.onclick=open}}
 entry.onclick=open;
 async function open(){
 if(entry.dataset.opening)return;entry.dataset.opening='1';let prior;try{prior=(await allVersions()).find(v=>v.family===base.family&&JSON.stringify(v.items)===JSON.stringify(base.items)&&v.rating)}catch{}finally{delete entry.dataset.opening}
 const d=document.createElement('dialog');d.className='mjStudio mjTaste';d.dir=ar()?'rtl':'ltr';d.setAttribute('aria-label',T('قيّم','Rate'));
 const stages=[
 ['first','◈',T('أول رشفة','First sip'),[T('حلوة','Sweet'),T('حامضة','Tart'),T('متوازنة','Balanced'),T('حادّة','Sharp'),T('خفيفة','Mild')]],
 ['mid','≈',T('وسط التذوّق','Mid-palate'),[T('فاكهية','Fruity'),T('حموضة واضحة','Tart'),T('نكهة قوية','Intense'),T('متوازنة','Balanced'),T('باهتة','Flat')]],
 ['finish','✧',T('شنو بقى من الطعم؟','What lingers?'),[T('زنجبيل','Ginger'),T('نعناع','Mint'),T('حموضة','Acidity'),T('مرارة','Bitterness'),T('نهاية نظيفة','Clean'),T('حرارة','Heat')]],
 ['sweet','◇',T('الحلاوة','Sweetness'),[T('قليلة','Low'),T('مناسبة','Just right'),T('زائدة','High')]],
 ['acid','◉',T('الحموضة','Acidity'),[T('قليلة','Low'),T('مناسبة','Just right'),T('زائدة','High')]],
 ['heat','♨',T('الحرارة','Heat'),[T('خفيفة','Low'),T('مناسبة','Just right'),T('قوية','High')]],
 ['body','≋',T('القوام','Texture'),[T('خفيف','Thin'),T('مناسب','Just right'),T('ثقيل','Thick')]],
 ['comfort','♡',T('شلون حسّيت بعد الشرب؟','How did you feel afterwards?'),[T('مرتاح','Comfortable'),T('ثقيل','Heavy'),T('ما لاحظت فرق','No difference'),T('ما أدري','Not sure')]]
 ];
 let rating=m.rating||prior?.rating||0,step=0,obs={...(m.tasting||prior?.tasting||{})},goal={sweet:0,acid:0,heat:0,body:0,touch:''},candidate,title='',saved=false,busy=false,note=m.notes||prior?.notes||'';
 const escT=esc;
 d.innerHTML=`<style>.mjTaste{width:min(94vw,520px);padding:22px;box-shadow:0 22px 90px #000a}.mjTaste::backdrop{backdrop-filter:blur(5px)}.mjTaste h2{font-size:26px;line-height:1.5;margin:12px 0}.mjTaste .tasteIcon{font-size:52px;color:#ecc88a;display:block;text-align:center;line-height:1.25;margin:20px 0}.mjTaste progress{width:100%;height:5px;accent-color:#e6bd75;margin:12px 0}.mjTaste .tasteTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.mjTaste .tasteTiles button{font-size:16px;min-height:62px;padding:12px;transition:background .2s,transform .15s;border-radius:12px}.mjTaste button[aria-pressed=true],.mjTaste .tastePrimary{background:#edca89!important;color:#1b140b!important;border-color:#ffe2ac}.mjTaste .tasteStars{display:flex;gap:5px;direction:ltr;justify-content:center}.mjTaste .tasteStars button{font-size:30px;flex:1;padding:4px}.mjTaste footer button{flex:1}.mjTaste .tastePage{animation:mjTasteIn .22s ease-out}@keyframes mjTasteIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.mjTaste .tastePage{animation:none}}.mjTaste .tasteDiff{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid #493b27}.mjTaste .tasteDiff b{color:#f0c77c}.mjTasteEntry{min-height:44px;padding:10px 18px!important;color:#edca89!important;border:1px solid #80633f!important;border-radius:10px!important;background:#1b160f!important;font:inherit}.mjTaste button:disabled{opacity:.45}.mjTaste small{display:block}.mjTaste textarea{min-height:70px}</style><header><b>${T('قيّم','Rate')}</b><button type="button" data-close aria-label="${T('إغلاق','Close')}">×</button></header><p style="color:#c6ac80;margin:8px 0">${escT(base.title)}</p><div data-phase class="mjPhase" dir="ltr"></div><progress max="7" value="1"></progress><div data-page></div><small data-status role="status"></small><footer data-nav></footer>`;
 document.body.append(d);d.onclose=()=>d.remove();d.querySelector('[data-close]').onclick=()=>d.close();
 const page=d.querySelector('[data-page]'),nav=d.querySelector('[data-nav]'),status=d.querySelector('[data-status]');
 const btn=(label,action,primary=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(primary)b.className='tastePrimary';b.onclick=action;return b};
 const go=n=>{step=n;render()};
 const heading=(icon,label)=>`<div class="tastePage"><span class="tasteIcon" aria-hidden="true">${icon}</span><h2 style="text-align:center">${escT(label)}</h2></div>`;
 function tiles(options,current,select){const x=document.createElement('div');x.className='tasteTiles';options.forEach(([key,label])=>{const b=btn(label,()=>{select(key);render()});b.setAttribute('aria-pressed',String(current===key));x.append(b)});page.append(x)}
 function original(){return {...base,rating,tasting:obs,notes:note,answers:stages.filter(([k])=>obs[k]!=null).map(([k,,label,opts])=>label+' · '+opts[obs[k]])}}
 async function save(mode){
 if(busy)return;busy=true;status.textContent=T('جاري الحفظ…','Saving…');nav.querySelectorAll('button').forEach(b=>b.disabled=true);
 try{
 const now=Date.now(),rated={...original(),id:m.personal&&m.id&&!m.id.startsWith("legacy-")?m.id:uniqueID(),date:now,ratingOnly:!m.personal};
 if(mode==='rating'||mode==='add'){if(!saved||mode==='add')await versions([{...rated,ratingOnly:mode==='add'?false:rated.ratingOnly}]);saved=true;render();status.textContent=mode==='add'?T('انضافت لوصفاتك','Added to My recipes'):T('تم حفظ تقييمك','Rating saved');return}
 if(!candidate.changed||!title.trim())throw Error('invalid');
 const steps=plan(candidate.items);if(candidate.water)steps.push(T('أضف السائل بعد العصر في الكأس: ','Add liquid in glass after pressing: ')+candidate.water+T(' مل',' ml'));
 if(['cayenne','chili'].includes(goal.touch))steps.push(T('جرّب الفلفل في عينة صغيرة أولاً، وأضفه تدريجيًا في الكأس فقط.','Taste chili in a small sample first; add gradually in the glass only.'));
 const updated={...base,infusion:undefined,id:uniqueID(),family:mode==='replace'?base.family:uniqueID(),date:now+1,title:title.trim(),rating:0,tasting:{},answers:[],actual:0,items:candidate.items,water:candidate.water,fluid:candidate.water?(base.fluid||57):0,steps,taste:candidate.theme,notes:T('نسخة تجريبية غير مقيّمة؛ مستوحاة من ','Untasted trial based on ')+base.title,tip:T('الناتج والنكهة تقديريان حتى التجربة.','Yield and flavor are estimates until tested.')};
 await versions(saved?[updated]:[rated,updated]);saved=true;step=7;render();
 }catch(e){status.textContent=T('تعذّر الحفظ. تحقق من الاسم والتخزين.','Save failed. Check name and storage.');nav.querySelectorAll('button').forEach(b=>b.disabled=false)}finally{busy=false}
 }
 function render(){
 page.replaceChildren();nav.replaceChildren();status.textContent='';
 const labels=[T('التقييم','Rating'),T('التوازن','Balance'),T('التذوق','Tasting'),T('النتيجة','Profile'),T('التطوير','Develop'),T('الإضافات','Extras'),T('المقادير','Amounts')];
 d.querySelector('progress').max=7;d.querySelector('progress').value=Math.min(7,step+1);
 const phase=d.querySelector('[data-phase]');phase.textContent=step===7?T('تم','Done'):(step+1)+' / 7 · '+labels[step];
 const foot=(next,action=()=>go(step+1))=>{if(step)nav.append(btn(T('السابق','Back'),()=>go(step-1)));nav.append(btn(next,action,true))};
 function segment(k,label,opts,values,selected,change){
 const group=document.createElement('section');group.className='mjSense';group.innerHTML='<h3>'+escT(label)+'</h3>';const line=document.createElement('div');line.className='mjSenseOptions';opts.forEach((x,i)=>{const b=btn(x,()=>{change(values[i]);render()});b.setAttribute('aria-pressed',String(selected===values[i]));line.append(b)});group.append(line);page.append(group)}
 if(step===0){page.innerHTML=heading('✦',T('شلون كانت تجربتك؟','How was your experience?'));
 const stars=document.createElement('div');stars.className='tasteStars';for(let i=1;i<=5;i++){const f=Math.max(0,Math.min(1,rating-i+1)),b=btn('',()=>{rating=rating===i?i-.5:i;saved=false;render()});b.innerHTML='<span class="mjStars"><i>'+STAR+(f?'<b style="width:'+f*100+'%">'+STAR+'</b>':'')+'</i></span>';b.setAttribute('aria-label',i+' / 5');b.setAttribute('aria-pressed',String(Math.ceil(rating)===i));stars.append(b)}page.append(stars);
 const caption=document.createElement('p');caption.className='mjScore';caption.innerHTML=rating?[T('ضعيفة','Poor'),T('تحتاج تعديل','Needs work'),T('جيدة','Good'),T('ممتازة','Great'),T('استثنائية','Exceptional')][Math.ceil(rating)-1]+'<small>'+T('اضغط نفس النجمة لنصها','Tap the same star for a half')+'</small>':T('اختر تقييمك','Select your rating');page.append(caption);foot(T('التالي','Next'));nav.lastChild.disabled=!rating;return}
 if(step===1||step===2){page.innerHTML=heading(step===1?'◈':'✧',step===1?T('وازن النكهات','Balance the flavours'):T('رحلة التذوق','Your tasting journey'));
 const fields=step===1?stages.slice(3,7):[...stages.slice(0,3),stages[7]];for(const [k,ic,label,opts] of fields)segment(k,label,opts,opts.map((_,i)=>i),obs[k],v=>{obs[k]=v;saved=false});foot(T('التالي','Next'));return}
 if(step===3){page.innerHTML=heading('✓',T('ملف تذوّقك','Your tasting profile'))+'<div class="mjScore">'+starsHTML(rating)+'</div>'+stages.filter(([k])=>obs[k]!=null).map(([k,,label,opts])=>'<div class="tasteDiff"><span>'+escT(label)+'</span><b>'+escT(opts[obs[k]])+'</b></div>').join('')+'<label>'+T('ملاحظاتك (اختياري)','Notes (optional)')+'<textarea data-note></textarea></label>';
 page.querySelector('textarea').value=note;page.querySelector('textarea').oninput=e=>{note=e.target.value;saved=false};
 const added=btn(T('أضف إلى وصفاتي','Add to My recipes'),()=>save('add'));if(!m.personal)page.append(added);
 nav.append(btn(T('السابق','Back'),()=>go(2)),btn(T(saved?'تم الحفظ':'حفظ التقييم',saved?'Saved':'Save rating'),()=>save('rating')),btn(T('تطوير','Develop'),()=>{goal.sweet=obs.sweet===0?1:obs.sweet===2?-1:0;goal.acid=obs.acid===0?1:obs.acid===2?-1:0;goal.heat=obs.heat===0?1:obs.heat===2?-1:0;goal.body=obs.body===2?1:obs.body===0?-1:0;go(4)},true));return}
 if(step===4){page.innerHTML=heading('≋',T('شلون تبي النسخة الجديدة؟','Shape your new blend'));for(const [k,label] of [['sweet',T('الحلاوة','Sweetness')],['acid',T('الحموضة','Acidity')],['heat',T('لسعة الحرارة','Heat')],['body',T('القوام','Texture')]])segment(k,label,k==='body'?[T('مركّز','Concentrated'),T('نفسه','Keep'),T('أخف','Lighter')]:[T('أقل','Less'),T('نفسه','Keep'),T('أكثر','More')],[-1,0,1],goal[k],v=>goal[k]=v);foot(T('التالي','Next'));return}
 if(step===5){page.innerHTML=heading('✧',T('أضف لمستك','Add your signature'));
 const grid=document.createElement('div');grid.className='mjTouchGrid';
 const options=[['',null,T('بدون إضافات','No addition'),T('حافظ على النكهة','Keep the flavour')],['mint',45,T('نعناع','Mint'),T('برودة عطرية','Cool, aromatic')],['ginger',39,T('زنجبيل','Ginger'),T('دفء تدريجي','Gentle warming finish')],['cayenne',58,T('فلفل كايين','Cayenne'),T('لسعة جافة · بعد العصر','Dry kick · after pressing')],['chili',59,T('فلفل حار','Chili'),T('حرارة واضحة · بعد العصر','Distinct heat · after pressing')]];
 for(const [key,i,label,desc] of options){const b=btn('',()=>{goal.touch=key;render()});b.setAttribute('aria-pressed',String(goal.touch===key));b.innerHTML=(i==null?'<span class="mjNone">–</span>':fruit(L(prepNames[i])))+'<b>'+escT(label)+'</b><small>'+escT(desc)+'</small>';grid.append(b)}page.append(grid);foot(T('شوف الخلطة','See the blend'),()=>{candidate=tasteProposal(base,goal);title=blendName({...base,items:candidate.items})+' · '+candidate.theme;go(6)});return}
 if(step===6){page.innerHTML=heading('✦',T('ابتكارك الجديد','Your new blend'))+'<label>'+T('الاسم المقترح','Suggested name')+'<input maxlength="100"></label><div class="mjRevisionSummary">'+[goal.sweet>0?T('حلاوة أوضح','Sweeter'):goal.sweet<0?T('حلاوة أخف','Less sweet'):'',goal.acid>0?T('حموضة أوضح','Brighter acidity'):goal.acid<0?T('حموضة أخف','Less tart'):'',goal.heat>0?T('لسعة أقوى','More heat'):goal.heat<0?T('لسعة أخف','Less heat'):'',goal.body>0?T('قوام أخف','Lighter body'):goal.body<0?T('قوام مركّز','Concentrated'):''].filter(Boolean).map(x=>'<span>'+escT(x)+'</span>').join('')+'</div><div class="mjRevisionHead"><span>'+T('المكوّن','Ingredient')+'</span><span>'+T('قبل','Before')+'</span><span>'+T('بعد · غ / مل','After · g / ml')+'</span></div>';
 const inp=page.querySelector('input');inp.value=title;inp.oninput=()=>title=inp.value;
 for(const [i,[n,v]] of candidate.items.entries()){const old=base.items.find(([x])=>x===n)?.[1],line=document.createElement('div');line.className='mjRevisionRow';line.innerHTML='<span>'+fruit(n)+'<span>'+escT(n)+(old?'':'<small>'+T('جديد','New')+'</small>')+'</span></span><span dir="ltr">'+escT(old||'—')+'</span><input type="number" min="0.01" step="0.01" value="'+parseFloat(v)+'" aria-label="'+escT(n)+'">';const amount=line.querySelector('input');amount.oninput=()=>{const q=+amount.value;candidate.items[i][1]=q+( /ml|مل/.test(v)?T(' مل',' ml'):T(' غ',' g'));valid()};page.append(line)}
 if(candidate.water||base.water){const liquid=document.createElement('div');liquid.className='tasteDiff';liquid.innerHTML='<span>'+T('سائل بعد العصر','Liquid after pressing')+'</span><b>'+candidate.water+T(' مل',' ml')+'</b>';page.append(liquid)}
 if(goal.touch){const note=document.createElement('p');note.className='mjTasteBrief';note.textContent=({mint:T('النهاية المتوقعة: برودة نعناع عطرية.','Expected finish: cooling mint.'),ginger:T('النهاية المتوقعة: دفء زنجبيل تدريجي.','Expected finish: warming ginger.'),cayenne:T('النهاية المتوقعة: لسعة حارة جافة بعد الرشفة؛ أضف الكايين بالكأس تدريجيًا.','Expected finish: dry heat; add cayenne gradually to the glass.'),chili:T('النهاية المتوقعة: لسعة فلفل أوضح؛ أضفه تدريجيًا بالكأس.','Expected finish: distinct chili heat; add gradually in the glass.')})[goal.touch];page.append(note)}
 const help=document.createElement('small');help.textContent=T('المقادير توقع تجريبي، والناتج الفعلي يعتمد على الاستخلاص.','These are trial amounts; actual yield depends on extraction.');page.append(help);
 const replace=btn(T('استبدل نسختي','Replace mine'),()=>{if(confirm(T('تحديث نسختك مع الاحتفاظ بالإصدار السابق؟','Update your recipe and keep history?')))save('replace')});const fresh=btn(T('وصفة جديدة','New recipe'),()=>save('new'),true);nav.append(btn(T('السابق','Back'),()=>go(5)),replace,fresh);
 replace.hidden=!m.personal;function valid(){candidate.changed=JSON.stringify(candidate.items)!==JSON.stringify(base.items)||candidate.water!==base.water;replace.disabled=fresh.disabled=!candidate.changed||candidate.items.some(([,v])=>!(parseFloat(v)>0));status.textContent=candidate.changed?'':T('غيّر مقدارًا أو أضف مكوّنًا.','Change an amount or add an ingredient.')};valid();return}
 page.innerHTML=heading('✓',T('انحفظت وصفتك','Your recipe is saved'))+'<p class="mjScore">'+escT(title)+' · '+T('بانتظار التجربة','Ready to taste')+'</p>';nav.append(btn(T('تم','Done'),()=>{d.close();if(done)done();else if(m.recipeId)ctx.go('/juice');else out.dispatchEvent(new Event('signature'))},true))
 }

 render();d.showModal()
 }
}
function hopper(host,items,net){
 const box=document.createElement('details');box.className='mjLoad';
 box.innerHTML='<summary>▥ '+T('تعبئة كاملة · حاوية 3 لتر','Full hopper · 3 L')+'</summary><p>'+T('قطّع الجذور، وحط الورقيات والطري تحت والصلب فوق. بدون ضغط، وقف عند خط التعبئة.','Cut roots. Layer greens and soft produce below firm pieces. Never pack down or exceed the fill line.')+'</p><label>'+T('المقادير الحالية شكثر تملأ؟','How much space does this recipe take?')+' <select><option value="">'+T('اختر','Choose')+'</option>'+[25,100/3,50,60,200/3,75,80,90,100].map(n=>'<option value="'+n+'">'+Math.round(n)+'%</option>').join('')+'</select></label><label>'+T('ناتج المقادير الحالية قبل الماي بالمل · اختياري','Measured juice before dilution in ml · optional')+' <input inputmode="decimal" placeholder="'+T('قياس فعلي','Measured')+'"></label><div aria-live="polite"></div><small>'+T('تقدير حسب حجم القطع والفراغات. راقب إبريق العصير 1 لتر وفرّغه قبل امتلائه. أضف المساحيق والسوائل بالكأس فقط.','Packing varies. Empty the 1 L juice jug before full. Powders and liquids go in the glass only.')+'</small>';
 const prep=[
 [/برتقال|ليمون|يوسفي|ليم أخضر|بوملي|orange|lemon|lime|pomelo|mandarin/i,T('قشّر الحمضيات وفصّلها.','Peel and section citrus.')],
 [/رمان|pomegranate/i,T('حط حب الرمان فقط، بدون القشر والأغشية.','Use only pomegranate arils.')],
 [/تفاح|apple/i,T('قطّع التفاح أرباع لتقليل الفراغات.','Quarter apples to reduce gaps.')],
 [/جزر|carrot/i,T('اقطع الجزر بالطول.','Slice carrots lengthwise.')],
 [/شمندر|beetroot|golden beet/i,T('قطّع الشمندر مكعبات صغيرة.','Cut beets into small chunks.')],
 [/زنجبيل|كركم|ginger|turmeric/i,T('قطّع الزنجبيل أو الكركم الطازج شرائح.','Slice fresh ginger or turmeric.')],
 [/كرفس|كرنب أجعد|celery|kale/i,T('قص الألياف عرضيًا كل 5–7 سم.','Cut across fibres every 5–7 cm.')]
 ].filter(([re])=>items.some(([n])=>re.test(n))).map(([,tip])=>'<li>'+tip+'</li>').join('');
 box.querySelector('summary').insertAdjacentHTML('afterend','<ul>'+prep+'<li>'+T('زِن المكونات بعد التجهيز. اعصرها صافية وقِس الناتج قبل إضافة الماي.','Weigh prepared produce. Measure juice before adding water.')+'</li></ul><a style="color:#dbb675" target="_blank" rel="noopener" href="https://www.kuvings.com.au/auto10-loading/">Kuvings ↗</a>');
 const sel=box.querySelector('select'),actual=box.querySelector('input'),result=box.querySelector('div');
 function refresh(){
 const p=Number(sel.value),a=Number(actual.value.trim().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[٫,]/,'.'));
 if(!p){result.textContent='';return}
 if(actual.value.trim()&&(!Number.isFinite(a)||a<=0||a>3000)){result.textContent=T('تأكد من قياس العصير بالمل','Check the measured ml');return}
 const k=100/p,ml=Math.round((a||net)*k),g=T(' غ',' g'),round=v=>+v.toFixed(1);
 let weight=0;
 const rows=items.map(([n,v])=>{const w=parseFloat(v);if(!Number.isFinite(w))return row(n,v);
 const extra=/ملح|سبيرولينا|مسحوق|ماء|salt|spirulina|powder|water/i.test(n)||/مل|ml/i.test(v);
 if(!extra)weight+=round(w*k);
 return row(n+(extra?T(' · بالكأس',' · glass'):''),round(w*k)+v.replace(/^[\d.]+/,'')+(p<100?' (+'+round(round(w*k)-w)+')':''),true)}).join('');
 result.innerHTML='<p>'+T('الوزن الكلي للحاوية ≈ ','Hopper weight ≈ ')+round(weight)+g+' · '+T('العصير المتوقع ≈ ','Estimated juice ≈ ')+ml+T(' مل',' ml')+'</p><small>'+(a?T('حسب قياسك','From your measurement'):T('حسب هدف الوصفة','Based on recipe target'))+' · '+T('الإجمالي (+ الزيادة)','Total (+ extra)')+'</small>'+rows;
 }
 sel.onchange=actual.oninput=refresh;
 host.querySelector('[data-serving]').after(box);return box
}
function liquidName(id){return +id===52?T('ماي غازي','Sparkling water'):T('ماي بارد','Cold water')}
function embedPrep(host,r){
 const url=host.getPrepURL?.();if(!url)return;
 const frame=document.createElement('iframe');frame.title=T('المقادير والتحضير','Ingredients and preparation');frame.style.cssText='display:block;width:100%;border:none;height:1px;color-scheme:normal';
 const source=new URL(url);source.searchParams.set('inline','1');
 const slot=r?ctx.main.querySelector('.iceIngredients'):host.querySelector('.mjViews');
 const hide=r?[slot,ctx.main.querySelector('.iceMethod')]:[slot,...host.querySelectorAll('[data-list],[data-process]')];
 frame.onload=()=>{const doc=frame.contentDocument;if(!doc?.querySelector('.switch'))return;
 hide.forEach(x=>x.style.setProperty('display','none','important'));
 if(r&&r.steps.length){
 const original=doc.createElement('details'),caption=doc.createElement('summary');caption.textContent=r.strong?T('تفاصيل التقطيع وضبط اللتر','Cut sizes and final volume'):T('خطوات المصدر','Source steps');original.append(caption);
 r.steps.forEach(v=>{const para=doc.createElement('p');para.textContent=L(v);original.append(para)});doc.querySelectorAll('.pane')[1].append(original)}
 const fit=()=>frame.style.height=Math.ceil(doc.body.getBoundingClientRect().height+6)+'px';
 new ResizeObserver(fit).observe(doc.body);fit();
 
 };
 (r?ctx.main:host).querySelectorAll('.mjEmbedded').forEach(x=>x.remove());
 const wrap=document.createElement('div');wrap.className='mjEmbedded';
 wrap.append(frame);frame.src=source.href;slot.before(wrap)
}
function serving(host,r,mix){
 const total=mix?.total||parseInt(String(Array.isArray(r?.yield)?L(r.yield):r?.yield).replace(/^\D+/,''))||500;
 const title=r?L(r.title):blendName(mix);
 const unit=T(' مل',' ml'), label=T('ماي بارد بعد العصر','Cold water after pressing');
 const field=host.querySelector('[data-water]'),note=host.querySelector('[data-serving]');
 function update(){
 const water=Math.round(total*Number(field.value)/100);
 note.textContent=water?(total-water)+unit+T(' عصير · ',' juice · ')+water+unit+' '+liquidName(mix?.fluid):'';
 if(mix&&water)note.textContent+=+mix.fluid===52?T(' · فوران خفيف، صبّه ببطء قبل التقديم',' · Light fizz, pour slowly before serving'):T(' · يخفف تركيز النكهة بعد العصر',' · Dilutes the flavour after pressing');
 note.hidden=!water;
 }
 if(mix)field.parentElement.hidden=true;
 if(mix?.pct)field.add(new Option('',String(mix.pct)));field.value=String(mix?.pct||r?.initialWater||0);update();
 field.onchange=()=>{if(mix){host.dataset.pct=field.value;makeMix()}else update()};
 function collect(){
 const items=mix?.items||[...ctx.main.querySelectorAll('.iceIngredientRow')].map(el=>[el.querySelector('label').textContent.trim(),el.querySelector('b').textContent.trim()]);
 const steps=[...(mix?host:ctx.main.querySelector('.iceMethod')).querySelectorAll('ol li')].map(el=>(el.querySelector('p')||el).textContent.trim());
 if(!mix&&+field.value)steps.push(T('أضف الماي البارد بالكأس بعد العصر.','Stir cold water into the glass after juicing.'));
 const desc=r?notice(r)+' · '+L(r.award):T('خلطة منزلية · أوزان تقديرية','House blend · estimated weights')+' · '+mix.taste;
 const url=location.origin+location.pathname+location.hash;
 return {items,steps:mix?mix.steps:steps,desc,url};
 }
 prepShare(host,()=>({title,items:collect().items,total,fluid:mix?.fluid,water:Math.round(total*Number(field.value)/100)}));
 host.querySelector('[data-wa]').onclick=()=>{
 const {items,steps,desc,url}=collect();
 const msg=['*MJ  |  '+T('المعصرة','The Press')+'*','*'+title+'*',desc,'',note.textContent,'','*'+T('المقادير','Ingredients')+'*',...items.map(([a,b])=>'• '+a+'  —  '+b),'','*'+T('التحضير','Method')+'*',...steps.map((x,i)=>(i+1)+'. '+x),'',r?r.sourceUrl:'',r?.adjusted?host.getPrepURL():url].join('\n');
 window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener')
 };
 host.querySelector('[data-pdf]').onclick=()=>{
 const {items,steps,desc,url}=collect();
 document.getElementById('mjPaper')?.remove();
 const paper=document.createElement('article');paper.id='mjPaper';paper.dir=ar()?'rtl':'ltr';
 paper.innerHTML=`<style>#mjPaper{display:none}@media print{@page{size:A4;margin:0}body>*:not(#mjPaper){display:none!important}html,body{display:block!important;overflow:visible!important;height:auto!important;margin:0!important;padding:0!important}#mjPaper,#mjPaper *{visibility:visible!important;print-color-adjust:exact!important;-webkit-print-color-adjust:exact!important}#mjPaper{display:block!important;background:#100e0b!important;color:#fff4dd!important;min-height:296mm;width:210mm;padding:14mm;box-sizing:border-box;font:12pt/1.65 Cairo,Arial,sans-serif}#mjPaper header{display:flex;justify-content:space-between;align-items:center;padding-bottom:6mm;border-bottom:1px solid #97743f}#mjPaper em,#mjPaper b,#mjPaper h2{color:#edc781!important}#mjPaper h2{font-size:15pt;margin:5mm 0 2mm}#mjPaper section{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm}#mjPaper section div{display:flex;justify-content:space-between;gap:2mm;padding:2mm 0;border-bottom:1px solid #493c2a;break-inside:avoid}#mjPaper footer{border-top:1px solid #97743f;padding-top:4mm;margin-top:8mm;font-size:10pt;overflow-wrap:anywhere}#mjPaper a{color:#eacf96!important}}</style><header><div><em style="font:32pt Georgia">MJ</em>　 THE PRESS<br><strong style="font-size:22pt">${esc(title)}</strong><br>${esc(desc)}</div>${r?'<img style="width:55mm;height:43mm;object-fit:cover;border-radius:3mm" src="'+esc(ROOT+r.imageAsset)+'">':''}</header><p style="padding:4mm;background:#302516;color:#ffe0a1">${esc(note.textContent)}</p><h2>${T('المقادير','Ingredients')}</h2><section>${items.map(([a,b])=>'<div>'+esc(a)+'<b>'+esc(b)+'</b></div>').join('')}</section><h2>${T('التحضير','Method')}</h2><ol>${steps.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol><footer>KUVINGS AUTO10S · MJ HOSPITALITY<br>${r?'<a href="'+esc(r.sourceUrl)+'">'+T('المصدر','Source')+'</a> · ':''}<a href="${esc(url)}">${esc(url)}</a></footer>`;
 document.body.append(paper);window.addEventListener('afterprint',()=>paper.remove(),{once:true});window.print()
 };
 function mount(){host.querySelector('.mjRate')?.remove();const {items,steps}=collect();tastePanel(host,{...mix,items,steps,total,pct:Number(field.value),recipe:r?L(r.title):'',taste:r?L(r.title):mix.taste,t:mix?.t||[],recipeId:r?.id,family:r?'catalog:'+r.id+':'+L(r.title)+':'+total+':'+field.value:undefined})}
 embedPrep(host,r);mount();const box=hopper(host,collect().items,total-Math.round(total*(mix?.pct||0)/100)-(r?.id==='hawaii-sunrise'?(r.ingredients[5][1]??100):0));if(mix&&host.dataset.full==='1')box.open=true;box.ontoggle=()=>{if(mix&&box.isConnected)host.dataset.full=box.open?'1':'0'};if(r)field.onchange=()=>{update();embedPrep(host,r);mount()};
}
function exportBar(){return `<style>.mjLoad{border:1px solid #866536;background:#19140e;padding:12px;margin:10px 0;border-radius:10px;color:#ffe3aa}.mjLoad summary{cursor:pointer;font-weight:bold}.mjLoad label{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}.mjLoad :is(select,input){width:105px;padding:9px;background:#100e0b;border:1px solid #876638;color:#ffe6bd;font:inherit}.juiceMixYieldPresets{display:flex!important;overflow-x:auto;white-space:nowrap}.juiceMixYieldPresets button{flex:none!important;width:auto!important;padding-inline:10px!important}</style><div style="padding:16px 0;border-block:1px solid #574426;margin:16px 0;color:#f2d498"><label>${T('ماي بعد العصر','Water after pressing')} <select data-water style="background:#211b12;color:#ffe4ad;border:1px solid #896939;padding:9px;border-radius:7px;font:inherit"><option value="0">${T('صافي','Pure')}</option><option value="10">${T('خفيف · 10%','Light · 10%')}</option><option value="20">${T('مخفف · 20%','Diluted · 20%')}</option></select></label><p data-serving style="font-weight:bold;margin:12px 0"></p><div style="display:flex;gap:10px;flex-wrap:wrap"><button data-wa style="flex:1;background:#193c30;color:#edfff3;padding:11px;border:1px solid #46765b;border-radius:8px;font:inherit">↗ ${T('واتساب','WhatsApp')}</button><button data-pdf style="flex:1;background:#e7c386;color:#1b1308;padding:11px;border:0;border-radius:8px;font:inherit">↓ ${T('طباعة / حفظ PDF','Print / Save PDF')}</button></div></div>`}
function makeMix(){const mixer=ctx.main.querySelector('.juiceMixer'),brief=mixer?.brief;mixer?.refreshDose?.();const out=ctx.main.querySelector('#juiceMixResult'),keys=[...ctx.main.querySelectorAll('[data-mix-ingredient]:checked')].map(x=>x.value),input=ctx.main.querySelector('#juiceMixMl'),requested=Number(input.value);ctx.main.querySelector('.juiceMixer').doseHint?.([]);if(keys.length<2){out.innerHTML=`<div class="juiceMixLiveEmpty"><span>✦</span><b>${T('ابدأ بمكوّنين على الأقل','Start with at least two ingredients')}</b><p>${T('كل ما تختار مكوّنًا، نحدّث اقتراحك مباشرة.','Your blend updates as you choose ingredients.')}</p></div>`;return}if(!Number.isFinite(requested)||requested<150||requested>1000){out.hidden=false;out.innerHTML=`<p class="juiceMixEmpty">${T('اختر كمية من 150 إلى 1000 مل.','Choose an amount between 150 and 1000 ml.')}</p>`;return}const custom=Object.fromEntries([...ctx.main.querySelectorAll('#mjExtras input:checked')].map(x=>[x.value,x.dataset])),kind=k=>custom[k]?.kind||k;
const goal=ctx.main.querySelector('[name=juiceGoal]:checked').value,t=[...ctx.main.querySelectorAll('[data-juice-taste]:checked')].map(x=>x.value),base=keys.filter(k=>!['ginger','turmeric','lemon','leaf','herb','cayenne','chili'].includes(kind(k)));
if(!base.length||!Number.isInteger(requested)){out.textContent=T('أضف أساس مثل الخيار أو التفاح، واختَر كمية صحيحة بالمل','Choose a base and whole ml');return}
const weights=base.map(k=>t.reduce((n,v)=>n+(TASTES[v].profile[kind(k)]||30),0)*(GOALS[goal].weights[kind(k)]||1)),q={};
if(out.dataset.bad==='1'){out.replaceChildren();return}
ctx.main.querySelector('.juiceMixer').doseHint?.(keys.map(kind),t,requested,goal);const pct=Number(out.dataset.pct||0),net=requested-Math.round(requested*pct/100);let left=net;
for(const [k,n] of Object.entries({leaf:45,herb:5,ginger:brief?brief.ginger/3.067:t.includes('spicy')?10:goal==='meal'?1:4,turmeric:2,lemon:t.includes('tart')?40:goal==='meal'?5:15})){const group=keys.filter(x=>kind(x)===k);for(const x of group){q[x]=Math.max(1,Math.round(n*net/500/group.length));left-=q[x]}}
if(left<base.length){out.textContent=T('قلّل عدد المكوّنات','Select fewer ingredients');return}
let rem=left-base.length,total=weights.reduce((x,y)=>x+y);base.forEach((k,i)=>{const v=i===base.length-1?rem:Math.round(rem*weights[i]/total);q[k]=1+v;rem-=v;total-=weights[i]});
const name=k=>custom[k]?.title||MIXER[k][ar()?'ar':'en'],main=base.slice().sort((x,y)=>q[y]-q[x])[0],hint=[goal==='citrus'&&!q.orange&&!q.lemon?'orange':null,goal==='carrot'&&!q.carrot?'carrot':null,t.includes('spicy')&&!q.ginger?'ginger':null,t.includes('tart')&&!q.lemon?'lemon':null].filter(Boolean);
const signature='mj-fresh-v1:'+JSON.stringify([goal,t.slice().sort(),keys.map(k=>[custom[k]?.title||k,kind(k)]).sort()]),rate=read(signature,null);
const factor=rate||453.59237/295.7353;
const grams=Object.fromEntries(keys.map(k=>[k,kind(k)==='cayenne'?0.1:kind(k)==='chili'?1:Math.max(1,Math.round(q[k]*factor))]));
const freshKeys=keys.filter(k=>!['cayenne','chili'].includes(kind(k)));
let estimateNote='',estimatedTotal=requested;
if(brief){
 const pinned=keys.filter(k=>Object.hasOwn(brief.fixed,custom[k]?.saved||MIXER[k]?.ar)||Object.hasOwn(brief.fixed,lookup(custom[k]?.saved||'')?.name));
 const fixedValue=k=>brief.fixed[custom[k]?.saved||MIXER[k]?.ar]??brief.fixed[lookup(custom[k]?.saved||'')?.name];
 const free=base.filter(k=>!pinned.includes(k)),budget=freshKeys.reduce((sum,k)=>sum+grams[k],0),fixedTotal=freshKeys.filter(k=>!free.includes(k)).reduce((sum,k)=>sum+(pinned.includes(k)?fixedValue(k):grams[k]),0),freeTotal=free.reduce((sum,k)=>sum+grams[k],0);
 if(freeTotal&&pinned.length){const scale=Math.max(.10,(budget-fixedTotal)/freeTotal);free.forEach(k=>grams[k]=Math.max(1,Math.round(grams[k]*scale)))}
 pinned.forEach(k=>grams[k]=fixedValue(k));
 const estimated=Math.round(freshKeys.reduce((sum,k)=>sum+grams[k],0)/factor)+requested-net;
 if(pinned.length&&Math.abs(estimated-requested)>25){estimatedTotal=estimated;estimateNote=T('مع الأوزان المثبّتة، الناتج المتوقع تقريباً ','With fixed weights, estimated yield is ')+estimated+T(' مل بدل الهدف.',' ml instead of the target.');}
}
const calibration='<details class="mjCal" style="padding:12px;color:#e8c989"><summary style="cursor:pointer">'+(rate?T('✓ تمت معايرة الخلطة','✓ Calibrated'):T('تقديري · عاير بعصارتك','Estimate · calibrate'))+'</summary><p>'+T('قبل إضافة الماي، سجّل ناتج العصر لتعديل أوزان المرة الجاية لنفس الخلطة.','Enter the actual yield from these weights for your next batch.')+'</p><input style="width:100px;padding:8px" type="number" min="1" max="5000" required placeholder="'+T('الناتج بالمل','Actual ml')+'"> <button type="button">'+T('حفظ المعايرة','Save calibration')+'</button> '+(rate?'<button type="button" data-clear-rate>'+T('مسح المعايرة','Reset')+'</button>':'<a href="https://www.goodnature.com/blog/calculating-juice-profit-margin" target="_blank" rel="noopener">'+T('متوسط عام لمكبس آخر','General estimate for another press')+'</a>')+'</details>';
const items=keys.map(k=>[name(k),grams[k]+T(' غ',' g')]).sort((a,b)=>tier(a[0])-tier(b[0]));
const fluid=Number(out.dataset.fluid),water=requested-net;
const steps=plan(items);if(water)steps.push(T('بالكأس فقط · ','Glass only · ')+liquidName(fluid)+' '+water+T(' مل',' ml'));
const data={total:estimatedTotal,pct:estimatedTotal?100*water/estimatedTotal:0,t,main:name(main),taste:t.map(x=>TASTES[x][ar()?'ar':'en']).join(' + '),items,fluid,steps};
out.innerHTML='<div class="mjTop"><div><b>'+esc(blendName(data))+'</b><small> ≈ '+estimatedTotal+T(' مل',' ml')+'</small></div></div>'+(estimateNote?'<p role="status" style="color:#efc583;font-size:13px">'+esc(estimateNote)+'</p>':'')+'<div class="mjViews"><button aria-pressed="true">'+T('☷ المقادير','☷ Ingredients')+'</button><button aria-pressed="false">'+T('✓ التحضير','✓ Prepare')+'</button></div><section data-list>'+freshTable(keys,name,grams)+(hint.length?'<small>'+T('جرّب إضافة ','Try adding ')+[...new Set(hint)].map(name).join(' + ')+'</small>':'')+'</section><section data-process hidden><small>'+T('اغسل وزِن · عبّ الحاوية بهالترتيب','Wash, weigh and load in order')+'</small>'+items.filter(([n])=>tier(n)<4).map(guideRow).join('')+'<label class="pressRow"><input type="checkbox"> '+T('تحت خط التعبئة · سكّر الغطاء واعصر','Below fill line · close lid and juice')+'</label>'+items.filter(([n])=>tier(n)===4).map((a,i)=>guideRow(a,items.filter(([n])=>tier(n)<4).length+i)).join('')+(water?'<label class="pressRow"><input type="checkbox"><span>'+liquidName(fluid)+'<small>'+T('بالكأس بعد العصر','In glass after pressing')+'</small></span><strong>'+water+T(' مل',' ml')+'</strong></label>':'')+'</section>'+exportBar()+calibration;
out.querySelectorAll('.mjViews button').forEach((b,i)=>b.onclick=()=>{out.querySelector('[data-list]').hidden=!!i;out.querySelector('[data-process]').hidden=!i;out.querySelectorAll('.mjViews button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
serving(out,null,data);
const measured=out.querySelector('.mjCal input[type=number]');
out.querySelector('.mjCal button').onclick=()=>{if(!measured.value||!measured.reportValidity())return;const ratio=freshKeys.reduce((n,k)=>n+grams[k],0)/Number(measured.value);try{localStorage.setItem(signature,JSON.stringify(ratio))}catch{measured.setCustomValidity(T('تعذر الحفظ','Cannot save'));measured.reportValidity();return}makeMix()};
const reset=out.querySelector('[data-clear-rate]');if(reset)reset.onclick=()=>{localStorage.removeItem(signature);makeMix()}}
function row(n,v,check=false){return '<span style="display:flex;align-items:center;gap:7px;padding:8px 0;border-bottom:1px solid #493b27;font-size:14px;color:#fff2dc">'+(check?'<input type="checkbox" style="accent-color:#cfab65">':'')+fruit(n)+esc(n)+'<strong style="margin-inline-start:auto;color:#f2ca81;white-space:nowrap">'+esc(v)+'</strong></span>'}
function deviceTip(){return '<p style="color:#eac786;font-size:14px"><a href="https://kuvings-europe.com/products/auto10s" target="_blank" rel="noopener" style="color:inherit">AUTO10S ↗</a> · '+T('حاوية المكونات 3 لتر. لا تتعدّى علامة التعبئة، وقسّم الكمية إذا زادت.','3 L hopper. Stay below the fill mark and split larger batches.')+'</p>'}
function method(){return '<ol style="line-height:2;padding-inline-start:22px"><li>'+T('اغسل المكونات. قشّر الحمضيات، وفصّص الرمان، وشيل النوى والبذور القاسية.','Wash produce, peel citrus, separate pomegranate arils and remove pits.')+'</li><li>'+T('زِن الجزء الجاهز للعصر بالغرام، وقطّع الجذور شرائح رفيعة.','Weigh prepared produce in grams. Thinly slice roots.')+'</li><li>'+T('حط المكونات الطرية أول، ثم الصلبة واعصرها مع بعض. أي مسحوق أو ماء غازي ينضاف بالكأس.','Load soft produce before hard produce. Press together. Add powders or sparkling water in the glass.')+'</li></ol>'}
function freshName(i){return L(i[0]).replace(/^عصير | juice$/gi,'')}
function houseWeight(r,j){const n=house[r.id][j];return r.id==='hawaii-sunrise'&&j===5?n+T(' مل',' ml'):(n<1?n:Math.round(n*453.59237/295.7353))+T(' غ',' g')}
const house={'purple-roots':[135,260,10,70,25],'above-beyond':[465,5,30,0.5],haka:[100,10,200,190],'hawaii-sunrise':[250,20,2,3,125,100],'immune-boost':[215,33,52,10,7,2,20,170,.5],'post-malone':[285,150,50,13,2,0.3]};
function amounts(r,check=false){return r.ingredients.map((i,j)=>row(r.id==='hawaii-sunrise'&&j===5?T('ماء غازي','Sparkling water'):freshName(i),i[1]!=null?fmt(i):houseWeight(r,j),check)).join('')}
function notice(r){if(r.adjusted)return T('مقادير معدّلة · ','Scaled · ')+L(r.yield);return house[r.id]?T('أوزان منزلية تقديرية قبل العصر · الهدف 500 مل','Estimated fresh weights · 500 ml target'):T('قبل العصر','Before pressing')}
 function cards(limit=18){const matches=filtered(),rows=matches.slice(0,limit);
 const grid=ctx.main.querySelector('#iceGrid');ctx.main.querySelector('#morePress')?.remove();
 if(matches.length>limit){const more=document.createElement('button');more.id='morePress';more.className='iceBack';more.textContent=T('المزيد','More')+' · '+(matches.length-limit);more.onclick=()=>{cards(limit+18);grid.querySelectorAll('button')[limit]?.focus({preventScroll:true})};grid.after(more)}ctx.main.querySelector('#iceGrid').innerHTML=rows.map(r=>`<article class="iceCard ucCard"><button class="iceCardLink" data-juice-open="${r.id}"><div class="productImage ucRecipeImage" role="img" aria-label="${esc(L(r.title))}"><img src="${ROOT}${r.imageAsset}" alt="" loading="lazy" width="1448" height="1086"></div><div class="productBody"><span class="juiceAwardBadge ${r.isAwardWinner?'isWinner':''}" style="position:static!important;display:block;max-width:100%;white-space:normal;margin-bottom:10px">${r.isAwardWinner?'★ ' : ''}${esc(L(r.award))}</span><p class="ucMaker">${esc(L(D.events[r.event]))}</p><h3 class="ucTitle">${esc(L(r.title))}</h3><small>${notice(r)}</small><div>${amounts(r)}</div><p class="ucDescription">${esc(L(r.desc))}</p><div class="ucFacts">${r.tags.map(k=>`<span>${esc(L(D.flavours[k]))}</span>`).join('')}</div><div class="ucFooter"><span class="ucDetails">${T('المكونات والتحضير','Ingredients & method')}</span><span class="ucRecipeStock">${esc(L(D.serves[r.serve]))}</span></div></div></button></article>`).join('')||`<div class="iceEmpty">${T('ما فيه نتائج لهذا الاختيار.','No matches for this selection.')}</div>`;
  ctx.main.querySelector('#iceCount').textContent=T(`${rows.length} من ${D.recipes.length} وصفة`,`${rows.length} of ${D.recipes.length} recipes`);
  ctx.main.querySelector('#iceSelections').textContent=[S.ingredient!=='all'?L(INGREDIENTS[S.ingredient]):'',S.benefit!=='all'?L(BENEFITS[S.benefit]):'',S.serve!=='all'?L(D.serves[S.serve]):'',S.event!=='all'?L(D.events[S.event]):'',S.flavour!=='all'?L(D.flavours[S.flavour]):'',S.collection!=='all'?({winners:T('فائزات البطولات','Championship winners'),kuvings:T('مصدر كوفينغز','Kuvings source'),house:T('خلطات المعصرة','The Press blends')}[S.collection]):''].filter(Boolean).join(' · ');
  bindCards();}
 function bindCards(){ctx.main.querySelectorAll('[data-juice-open]').forEach(b=>b.onclick=()=>{browseOrder=filtered().map(r=>r.id);ctx.go('/juice/'+b.dataset.juiceOpen)});}
 function reset(){activeFilterCategory='collection';Object.assign(S,{serve:'all',event:'all',flavour:'all',ingredient:'all',benefit:'all',collection:'all',query:'',saved:false});list();ctx.main.querySelector('#juice-recipes').scrollIntoView({block:'start'});}
 const cartKey='mj.press.orders.v1';
function basket(){
 const search=document.querySelector('#searchBtn');if(!search||document.querySelector('#mjCart'))return;
 const T=(a,e)=>document.documentElement.lang==='ar'?a:e;
 const head=document.createElement('button'),panel=document.createElement('dialog');
 head.id='mjCart';head.type='button';head.className=search.className;search.before(head);
 panel.className='mhBag';document.body.append(panel);
 const style=document.createElement('style');style.textContent=`
 .mhBag{margin:0;margin-inline-start:auto;width:min(440px,100%);max-width:100vw;height:100dvh;max-height:100dvh;border:none;background:linear-gradient(155deg,#241b10,#0c0a08 32%);color:#fff2d9;padding:calc(16px + env(safe-area-inset-top)) 16px 70px;box-sizing:border-box;font:inherit;text-align:start}
 .mhBag::backdrop{background:#000a;backdrop-filter:blur(4px)}
 .mhBag button{font:inherit;cursor:pointer;color:#f5d59c;background:none;border:0;padding:8px;font-size:13px;min-height:42px}
 .mhBag h2,.mhBag h3,.mhBag nav,.mhBag article{display:flex;gap:10px;align-items:center}
 .mhBag h2{font-size:22px;margin:0 0 14px}.mhBag h2 button{margin-inline-start:auto;font-size:25px}
 .mhBag nav{border-bottom:1px solid #604727;gap:0}.mhBag nav button{flex:1;padding:6px 2px;white-space:nowrap}
 .mhBag [aria-pressed=true]{border-bottom:2px solid #edc887;color:#fff}
 .mhBag h3{color:#e4be7e;font-size:15px;margin:22px 0 6px}.mhBag svg{width:22px;height:22px}
 .mhBag article{padding:14px 0;border-bottom:1px solid #42321e}.mhBag article div{flex:1;min-width:0;overflow-wrap:anywhere;font-size:15px}
 .mhBag small{display:block;color:#bbaa90;font-size:12px}.mhBag strong{color:#fad191;font-size:14px}
 .mhBag article button{background:#2a2115;border:1px solid #705530;border-radius:9px;padding:6px 10px;max-width:34%}
 .mhBag .mjFruit{width:42px;height:42px;flex:none}.mhBag p{color:#d7c4a1;text-align:center;padding:28px 0}
 `;document.head.append(style);
 const routes={arabic:'/collection/arabic',specialty:'/collection/specialty',tea:'/collection/tea',sparkling:'/collection/sparkling',ice:'/icecream',juice:'/juice'};
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M2 3h3l3 13h11l3-9H6M10 20h.1M18 20h.1"/></svg>';
 let tab=0;
 function save(data){try{localStorage.setItem(cartKey,JSON.stringify(data));paint()}catch{panel.append(T('تعذر الحفظ','Could not save'))}}
 function paint(){
 const all=read(cartKey,[]),pending=all.filter(x=>!x.closed&&!x.ready),past=all.filter(x=>x.closed&&!x.ready).reverse();
 const stock=read('mj-inventory-v1',{}),suggest=[];
 for(const p of window.MJ_MENU?.products||[]){
 const id=p._id,x=stock[id];if(!id||!x||!(x.state==='out'||x.quantity===0)||all.some(v=>v.product===id&&(!v.closed||v.stockSnapshot===JSON.stringify(x))))continue;
 suggest.push({product:id,section:p.cat,ar:p.nameAr||p.nameEn,en:p.nameEn||p.nameAr,stockSnapshot:JSON.stringify(x)})
 }
 const prep=document.querySelector('.mjEmbedded iframe')?.contentDocument;
 for(const action of prep?.querySelectorAll('#shortage .ask')||[]){
 const title=(action.getAttribute('aria-label')||action.title).split(' · ').pop();if(action.disabled||pending.some(x=>x.ar===title||x.en===title))continue;
 suggest.push({section:'juice',ar:title,en:title,action,amount:action.textContent.split(' · ').pop()})
 }
 const name=T('سلة الضيافة','Hospitality basket');
 head.innerHTML=icon+(pending.length?'<b>'+pending.length+'</b>':'');head.setAttribute('aria-label',name+' '+pending.length);
 if(!panel.open)return;
 const groups=[pending,suggest,past],labels=[T('السلة','Basket'),T('المقترحة','Suggested'),T('تم الشراء','Bought')];
 panel.innerHTML='<h2>'+icon+name+'<button aria-label="'+T('إغلاق','Close')+'">×</button></h2><nav></nav>';
 panel.querySelector('button').onclick=()=>panel.close();
 labels.forEach((label,i)=>{let b=document.createElement('button');b.textContent=label+' · '+groups[i].length;b.setAttribute('aria-pressed',tab===i);b.onclick=()=>{tab=i;paint()};panel.querySelector('nav').append(b)});
 const sections=new Map();
 for(const o of groups[tab]){
 const cat=o.section||'juice',route=routes[cat]||'/collection/'+cat;
 const source=Array.from(document.querySelectorAll('.bottomNav button')).find(x=>x.dataset.go===route);
 if(!sections.has(cat)){
 const section=document.createElement('section'),h=document.createElement('h3');
 if(source)h.append(source.querySelector('span').cloneNode(true));
 h.append(source?.querySelector('small')?.textContent||cat);section.append(h);sections.set(cat,section);panel.append(section)}
 const row=document.createElement('article'),title=T(o.ar,o.en),amount=o.amount||(o.q!=null?o.q+' '+(o.unit==='ml'?T('مل','ml'):T('غ','g')):'');
 row.innerHTML=(cat==='juice'?fruit(o.ar):'')+'<div>'+esc(title)+'<strong> '+esc(amount)+'</strong><small>'+esc(o.name||'')+'</small></div>';
 const action=document.createElement('button');action.textContent=[T('✓ تم الشراء','✓ Bought'),T('＋ للسلة','＋ Add'),T('تراجع','Undo')][tab];
 action.onclick=()=>{
 if(o.action){o.action.disabled=false;o.action.click();tab=0;paint();return}
 const latest=read(cartKey,[]);
 if(tab===1){if(!latest.some(x=>x.product===o.product&&!x.closed))latest.unshift({...o,id:crypto.randomUUID(),at:Date.now()});tab=0}
 else {const item=latest.find(x=>x.id===o.id);if(item){if(tab===2&&latest.some(x=>!x.closed&&(o.product?x.product===o.product:x.name===o.name&&x.ar===o.ar&&x.q===o.q)))return;item.closed=tab===0;item.closedAt=Date.now();if(tab===2)tab=0}}
 save(latest)};
 row.append(action);sections.get(cat).append(row)
 }
 if(!sections.size){const empty=document.createElement('p');empty.textContent=[T('السلة فاضية','Basket empty'),T('ما فيه نواقص جديدة','No new suggestions'),T('ما فيه مشتريات','Nothing bought yet')][tab];panel.append(empty)}
 if(!tab)for(const o of all.filter(x=>x.ready).slice(0,3)){const msg=document.createElement('small');msg.textContent='✓ '+o.name+T(' جاهز',' ready');panel.append(msg)}
 }
 head.onclick=()=>{tab=0;panel.showModal();paint();panel.querySelector('button').focus()};
 panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right)panel.close()}};
 window.addEventListener('storage',paint);window.addEventListener('hashchange',()=>panel.close());document.addEventListener('mj-stock-change',paint);paint()
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',basket);else basket();
function list(){
 for(const r of D.recipes)for(const [pair] of r.ingredients){
 const names=pair.map(n=>n.replace(/^عصير | juice$|^peeled |^fresh | مقشّر| طازج|^حبوب | arils/gi,'').trim());
 if(!Object.values(INGREDIENTS).some(a=>a.some((name,j)=>normalize(name)===normalize(names[j]))))
 INGREDIENTS['item'+Object.keys(INGREDIENTS).length]=names
 }
 
  const count=fn=>D.recipes.filter(fn).length;

  const serve=chip('data-serve','all',T('الكل','All'),S.serve==='all')+Object.entries(D.serves).filter(([k])=>count(r=>r.serve===k)).map(([k,v])=>chip('data-serve',k,L(v),S.serve===k,count(r=>r.serve===k))).join('');
  const event=chip('data-event','all',T('الكل','All'),S.event==='all')+Object.entries(D.events).map(([k,v])=>chip('data-event',k,L(v),S.event===k,count(r=>r.event===k))).join('');
  const flavour=chip('data-flavour','all',T('الكل','All'),S.flavour==='all')+Object.entries(D.flavours).filter(([k])=>count(r=>r.tags.includes(k))).map(([k,v])=>chip('data-flavour',k,L(v),S.flavour===k,count(r=>r.tags.includes(k)))).join('');
  const ingredient=chip('data-ingredient','all',T('كل المكونات','All ingredients'),S.ingredient==='all')+Object.entries(INGREDIENTS).map(([k,v])=>chip('data-ingredient',k,L(v),S.ingredient===k,count(r=>hasIngredient(r,k)))).join('');
  const benefit=chip('data-benefit','all',T('كل الفوائد','All nutrition'),S.benefit==='all')+Object.entries(BENEFITS).map(([k,v])=>chip('data-benefit',k,L(v),S.benefit===k,count(r=>(r.benefits||[]).includes(k)))).join('');
  const collection=chip('data-collection','all',T('كل الوصفات','All recipes'),S.collection==='all',D.recipes.length)+chip('data-collection','winners',T('فائزات البطولات','Championship winners'),S.collection==='winners',count(r=>r.isAwardWinner===true))+chip('data-collection','kuvings',T('مصدر كوفينغز','Kuvings source'),S.collection==='kuvings',count(r=>r.event==='kuvings'))+chip('data-collection','house',T('خلطات المعصرة','The Press blends'),S.collection==='house',count(r=>r.event==='house'));const filterOptions=()=>({collection,ingredient,benefit,event,flavour,serve}),filterGroups=[['collection',T('المصدر','Source')],['ingredient',T('المكوّن','Ingredient')],['benefit',T('الفائدة الغذائية','Nutrition')],['flavour',T('الطابع','Flavor')],['event',T('المسابقة','Competition')],['serve',T('التقديم','Serve')]],filters=`<section class="juiceSmartFilterDock" aria-label="${T('فلاتر الوصفات','Recipe filters')}"><div class="juiceFilterLine"><span class="juiceFilterLead">${T('تصفّح حسب','Browse by')}</span><div class="juiceFilterCategories" role="tablist" aria-label="${T('تصنيف الفلاتر','Filter categories')}">${filterGroups.map(([key,label])=>`<button type="button" role="tab" data-filter-category="${key}" aria-selected="${activeFilterCategory===key}" class="${activeFilterCategory===key?'active':''}">${label}</button>`).join('')}</div><span class="juiceFilterDivider" aria-hidden="true"></span><div class="juiceFilterOptions" id="juiceFilterOptions" role="group" aria-label="${T('خيارات التصنيف المحدد','Selected category options')}">${filterOptions()[activeFilterCategory]||collection}</div></div><div class="juiceLiveFilterStatus" id="juiceLiveFilterStatus" aria-live="polite"></div></section>`;
  ctx.main.innerHTML=`<div class="iceExperience juiceExperience"><section class="hero interactiveHero icePreparationHero"><img src="${ROOT}juice-banner-press-v4.webp?rev=21.3.9" onerror="this.remove()" alt="${T('عصائر طازجة على بار الضيافة','Fresh pressed juices on the hospitality bar')}" width="1672" height="941" fetchpriority="high"><div class="shade"></div><div class="heroCopy"><div class="eyebrow">MJ · ${T('الضيافة الخاصة','Private Hospitality')}</div><h1>${T('المعصرة','The Juicer')}</h1><p class="lead">${T('وصفات واضحة ومقادير مناسبة لعصارتك.','Clear recipes and amounts for your machine.')}</p></div></section><section class="juiceMachineBand"><img src="${ROOT}${D.device.image}" alt="${esc(D.device.name)}" width="96" height="112"><div><small>${T('جهازك','YOUR JUICER')}</small><b dir="ltr">${esc(D.device.name)}</b><span>${esc(L(D.device.finish))} · ${T('مصفاة العصير','Juicing strainer')}</span></div></section>${tabs()}<section class="iceWrap iceCatalogue" id="juice-recipes"><div class="iceSectionHead"><span class="iceKicker">THE PRESS COLLECTION · ${D.recipes.length}</span><h2>${T(`${D.recipes.length} وصفة بعصارتك` , `${D.recipes.length} recipes for your juicer`)}</h2><p>${T('من وصفات فازت بمسابقات عالمية إلى وصفات كوفينغز الرسمية. نعرض المقادير والخطوات كما نشرها المصدر، ونوضح إذا لم يذكرها.','From international competition recipes to official Kuvings recipes. We show the amounts and method published by each source, and flag anything it did not provide.')}</p></div><style>.juiceMixer[hidden],#sigbook[hidden],.mjRate [hidden]{display:none!important}#sigbar{display:flex;gap:7px;overflow:auto;white-space:nowrap;margin:10px 0}#sigbar button,.mjRate :is(button,input,select),#sigbook summary{font:inherit;color:#efd599;background:#1b160e;border:1px solid #665132;border-radius:9px;padding:9px;cursor:pointer;max-width:100%}#sigbar button{display:flex;align-items:center;gap:6px;flex:none}#sigbar svg{width:18px;height:18px;stroke:currentColor;fill:none}#sigbar button[aria-expanded=true],.mjRate button:last-of-type:not([data-star]){background:#edcd89;color:#221806}#sigbook,.mjRate{padding:12px 0;color:#e2ceab}#sigbook details{margin:8px 0}.mjRate form{max-width:550px;margin:auto}.mjRate label{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:9px 0}.mjRate label>*{max-width:60%}.mjRate [data-star]{font-size:24px;color:#938469}.mjRate input{box-sizing:border-box}.mjRate form>input{display:block;width:100%;margin:12px 0}.juiceMixer .juiceMixIngredients{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(min(145px,48%),1fr))!important;gap:7px!important}#mjExtras{display:contents!important}#mjExtras>div{position:relative;min-width:0;margin:0!important}#mjExtras>div>button{position:absolute;inset-inline-end:0;top:0;padding:0!important;width:24px;height:24px;z-index:2}.juiceMixer .juiceMixItem>span{height:80px!important;box-sizing:border-box;display:flex!important;justify-content:center!important;align-items:center;flex-direction:column;gap:2px!important;line-height:1.2;font-size:13px}.juiceMixItem>span i{display:none!important}.juiceMixer .juiceMixItem>span b{margin:0}.juiceMixer .juiceMixerHead{display:none!important}</style><div id="sigbar"><button type="button" class="juiceMakeYourOwn" data-jump-mixer><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l-1 4H8L7 3Zm1 4v4l-2 2v7h12v-7l-2-2V7M9 14h6m-5 3h4"/></svg><span>${T('حضّر بنفسك','Build your own')}</span></button><button></button></div><div id="sigbook" hidden></div>${mixBuilder()}${filters}<div class="iceTools"><label class="iceSearch"><span>⌕</span><input id="iceQuery" type="search" placeholder="${T('اسم الوصفة أو المكوّن…','Recipe or ingredient…')}" value="${esc(S.query)}" aria-label="${T('بحث الوصفات','Search recipes')}"></label><button id="iceFavourites" class="iceFavouriteFilter ${S.saved?'active':''}" aria-pressed="${S.saved}">${T('المحفوظة','Saved')}</button><button id="iceReset" class="iceReset">${T('مسح','Clear')}</button></div><div class="iceListHead"><p id="iceSelections"></p><span id="iceCount" role="status" aria-live="polite"></span></div><div class="iceGrid" id="iceGrid"></div></section><footer class="iceFooter iceWrap"><span class="iceMonogram"><img src="version-21/assets/mj-approved-logo.svg?rev=21.2.2" alt="MJ — Welcome to Wow."></span><p>${T('على ذوقك. من أول قطرة.','To your taste. From the first drop.')}</p><small>PRIVATE HOSPITALITY · EDITION ${D.recipes.length}</small></footer></div>`;
  basket();const updateMix=()=>{const n=ctx.main.querySelectorAll('[data-mix-ingredient]:checked').length;ctx.main.querySelector('#juiceMixSelectedCount').textContent=n?T(`${n} مكونات محددة` ,`${n} selected`):T('اختر مكوّنين أو أكثر','Choose 2 or more');ctx.main.querySelectorAll('[data-juice-preset]').forEach(b=>b.setAttribute('aria-pressed','false'));makeMix()};
  ctx.main.querySelectorAll('[data-mix-ingredient],[data-juice-taste],[name="juiceGoal"]').forEach(x=>x.addEventListener('change',()=>{if(!ctx.main.querySelector('[data-juice-taste]:checked'))ctx.main.querySelector('[data-juice-taste][value="sweet"]').checked=true;updateMix()}));
  ctx.main.querySelector('#fullLoad').onclick=()=>{const out=ctx.main.querySelector('#juiceMixResult');out.dataset.full='1';if(!out.querySelector('.mjLoad'))updateMix();const box=out.querySelector('.mjLoad');if(box)box.open=true;else out.hidden=false;(box||out).scrollIntoView({block:'center'})};
 const mlInput=ctx.main.querySelector('#juiceMixMl');mlInput.addEventListener('input',()=>{ctx.main.querySelectorAll('[data-juice-ml]').forEach(b=>b.classList.toggle('active',Number(b.dataset.juiceMl)===Number(mlInput.value)));updateMix()});
  ctx.main.querySelectorAll('[data-juice-ml]').forEach(b=>b.onclick=()=>{ctx.main.querySelector('#juiceMixResult').dataset.full='0';mlInput.value=b.dataset.juiceMl;ctx.main.querySelectorAll('[data-juice-ml]').forEach(x=>x.classList.toggle('active',x===b));updateMix()});
const extraBox=ctx.main.querySelector('#mjExtras'),panel=ctx.main.querySelector('#mjNew'),msg=ctx.main.querySelector('#mjMsg'),storeKey='mj-juice-custom-v1';
let extras=read(storeKey,[]);if(!Array.isArray(extras))extras=[];
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(extras))}catch{msg.textContent=T('تعذّر الحفظ على المتصفح','Browser storage unavailable')}};
function paintExtras(active=[]){
 extraBox.innerHTML=extras.map((x,i)=>`<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><label class="juiceMixItem" style="flex:1;min-width:0"><input type="checkbox" data-mix-ingredient value="custom${i}" ${active.includes(x.name)?'checked':''}><span style="overflow-wrap:anywhere">${fruit(x.name)}${esc(lookup(x.name)?title(lookup(x.name)):x.name)}<i></i></span></label></div>`).join('');
 [...extraBox.children].forEach((el,i)=>{const box=el.querySelector('input');box.dataset.kind=extras[i].kind;box.dataset.saved=extras[i].name;box.dataset.title=lookup(extras[i].name)?title(lookup(extras[i].name)):extras[i].name;box.onchange=()=>{updateMix();draw()};});
}
const selectedNames=()=>[...extraBox.querySelectorAll('input:checked')].map(x=>x.dataset.saved);
paintExtras();
const cats=panel.querySelector('#mjCats'),choices=panel.querySelector('#mjChoices'),search=panel.querySelector('input');
let category=-1;
function boxFor(x){return x.key?ctx.main.querySelector('[data-mix-ingredient][value="'+x.key+'"]'):[...extraBox.querySelectorAll('input')].find(b=>lookup(b.dataset.saved)===x)}
const sections=[...groups.map(g=>g[ar()?0:1]),T('أخرى','Other')];
const aliases={'رقي':'بطيخ جح','فراولة':'فريز فراوله','شمندر':'بنجر','يوسفي':'مندرين','كمثرى':'اجاص','توت أزرق':'بلوبيري','ليم أخضر':'لايم','جرجير':'arugula'};
cats.innerHTML=[T('مكوناتي','My pantry'),...sections.slice(0,groups.length)].map((g,i)=>'<button type="button" data-cat="'+(i-1)+'">'+g+'</button>').join('');
for(const btn of cats.children)btn.onclick=()=>{category=Number(btn.dataset.cat);search.value='';draw();choices.scrollTop=0};
function draw(){
 const query=normalize(search.value).replace(/^ال/,'');
 for(const btn of cats.children)btn.setAttribute('aria-pressed',String(!query&&category===Number(btn.dataset.cat)));
 const all=[...catalog,...extras.filter(v=>!lookup(v.name)).map(v=>({...v,en:v.name,i:groups.length}))];
 const control=x=>boxFor(x)||[...extraBox.querySelectorAll('input')].find(v=>v.dataset.saved===x.name);
 const visible=all.filter(x=>query?[x.name,x.en,aliases[x.name]||''].some(z=>normalize(z).includes(query)):category<0?!!control(x):x.i===category);
 const top=choices.scrollTop;
 choices.innerHTML=sections.map((g,i)=>{
 const group=visible.filter(x=>x.i===i);if(!group.length)return '';
 return '<h4>'+esc(g)+' · '+group.length+'</h4><div class="mjTiles">'+group.map(x=>'<button type="button" data-pick="'+all.indexOf(x)+'" aria-pressed="'+!!control(x)?.checked+'">'+fruit(x.name)+esc(title(x))+'</button>').join('')+'</div>'
 }).join('')||T('ما لقينا المكوّن في المكتبة','No library matches');
 choices.scrollTop=top;
 for(const btn of choices.querySelectorAll('button'))btn.onclick=()=>{
 const x=all[+btn.dataset.pick],box=control(x);
 if(box)box.checked=!box.checked;else{const active=selectedNames();extras.push({name:x.name,kind:x.kind});persist();paintExtras([...active,x.name])}
 updateMix();draw();const next=choices.querySelector('[data-pick="'+btn.dataset.pick+'"]');next?.focus({preventScroll:true})};
}
search.oninput=()=>{draw();choices.scrollTop=0};
search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();const found=choices.querySelectorAll('button');const exact=[...found].find(b=>normalize(b.textContent)===normalize(search.value));const b=exact||(found.length===1?found[0]:null);if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}if(e.key==='Escape'){search.value='';draw()}};
draw();
ctx.main.querySelector('#mjSuggest').onclick=()=>{const g=ctx.main.querySelector('[name=juiceGoal]:checked').value,ks=new Set(({meal:['carrot','greenApple'],refresh:['greenApple','orange'],carrot:['carrot','orange'],citrus:['orange','greenApple'],variety:['pomegranate','greenApple']})[g]);ctx.main.querySelectorAll('[data-juice-taste]:checked').forEach(x=>ks.add(({spicy:'ginger',sweet:'carrot',earthy:'beet',tart:'lemon'})[x.value]));ctx.main.querySelectorAll('[data-mix-ingredient]').forEach(x=>x.checked=x.dataset.kind?x.checked:ks.has(x.value));updateMix();draw()};
  const bindFilterOptions=()=>{const host=ctx.main.querySelector('#juiceFilterOptions');for(const k of ['serve','event','flavour','ingredient','benefit','collection'])host.querySelectorAll('[data-'+k+']').forEach(b=>b.onclick=()=>{S[k]=b.dataset[k];host.querySelectorAll('[data-'+k+']').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});cards()})};
  const renderFilterOptions=()=>{const host=ctx.main.querySelector('#juiceFilterOptions');host.innerHTML=filterOptions()[activeFilterCategory]||filterOptions().collection;bindFilterOptions()};
  ctx.main.querySelectorAll('[data-filter-category]').forEach(b=>b.onclick=()=>{activeFilterCategory=b.dataset.filterCategory;ctx.main.querySelectorAll('[data-filter-category]').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-selected',String(active))});renderFilterOptions()});bindFilterOptions();setupShelf();const mix=ctx.main.querySelector('.juiceMixer');compact(mix);
 installBrief(mix,{getPantry:()=>[...catalog.filter(x=>boxFor(x)).map(x=>x.name)],apply:p=>{
   const active=p.chosen.map(x=>x.name);for(const x of p.chosen)if(!x.key&&!extras.some(v=>v.name===x.name))extras.push({name:x.name,kind:x.kind});
   persist();paintExtras(active);mix.querySelectorAll('[data-mix-ingredient]:not(#mjExtras input)').forEach(b=>b.checked=p.chosen.some(x=>x.key===b.value));
   mix.querySelectorAll('[data-juice-taste]').forEach(b=>b.checked=p.tastes.includes(b.value));mix.querySelector('[name=juiceGoal][value="'+p.goal+'"]').checked=true;
   mix.brief=p;mlInput.value=p.volume;mix.querySelector('#juiceMixResult').dataset.full='0';mix.setBriefLiquid(p.fluid,p.water);updateMix();draw();mlInput.dispatchEvent(new Event('input',{bubbles:true}));
 }});

  ctx.main.querySelector('#iceQuery').oninput=e=>{S.query=e.target.value.trim();cards()};
  ctx.main.querySelector('#iceFavourites').onclick=e=>{S.saved=!S.saved;e.currentTarget.classList.toggle('active',S.saved);e.currentTarget.setAttribute('aria-pressed',S.saved);cards()};
  ctx.main.querySelector('#iceReset').onclick=reset;cards();}
 function pager(r){const order=browseOrder.includes(r.id)?browseOrder:D.recipes.map(x=>x.id),i=order.indexOf(r.id);return `<nav class="detailPager icePager" aria-label="${T('التنقل بين الوصفات','Browse recipes')}"><button data-juice-move="-1" ${order.length<2?'disabled':''}>‹ ${T('السابقة','Previous')}</button><button data-juice-list>${T('كل الوصفات','All recipes')} <small>${i+1} / ${order.length}</small></button><button data-juice-move="1" ${order.length<2?'disabled':''}>${T('التالية','Next')} ›</button></nav>`}
 function move(r,d){const order=browseOrder.includes(r.id)?browseOrder:D.recipes.map(x=>x.id),i=order.indexOf(r.id);ctx.go('/juice/'+order[(i+d+order.length)%order.length])}
 function save(id){let l=favourites();l=l.includes(id)?l.filter(x=>x!==id):[...l,id];try{localStorage.setItem('mj-juice-favourites',JSON.stringify(l))}catch{}const b=ctx.main.querySelector('#juiceSave');if(b){b.textContent=l.includes(id)?T('محفوظة ♥','Saved ♥'):T('حفظ ♡','Save ♡')}}
 function detail(base,strong=false,anchor,water='0'){
 const dv=D.device;
 if(anchor===undefined){
  const params=new URLSearchParams(location.search);
  anchor=base.id==='mj-tropical-fire'&&params.get('pineapple')==='600'?{index:1,value:600}:null
 }
 const recipe=strong?{...base,title:[base.title[0]+' · قوي',base.title[1]+' · Bold'],ingredients:base.ingredients.map(([n,,u],i)=>[n,base.strong[i],u])}:base;
 const weights=recipe.ingredients.map(([,q,u],i)=>[q??parseFloat(houseWeight(recipe,i)),u||(base.id==='hawaii-sunrise'&&i===5?'ml':'g')]);
 const target=parseInt(String(Array.isArray(base.yield)?L(base.yield):base.yield).replace(/^\D+/,''))||500;
 const factor=anchor?anchor.value/weights[anchor.index][0]:1;
 const scaled=(v,k)=>+(v*k).toFixed(v*k<1?3:1);
 const ml=Math.round(target*factor);
 const r=!anchor?recipe:{...recipe,adjusted:true,initialWater:water,
 ingredients:recipe.ingredients.map(([n],i)=>[n,i===anchor.index?anchor.value:scaled(weights[i][0],factor),weights[i][1]]),
 yield:['≈ '+ml+' مل','≈ '+ml+' ml'],
 quantityNote:['الكميات محسوبة بالتناسب. الناتج يتغيّر حسب الثمار.','Proportional weights. Actual yield depends on the produce.'],
 steps:recipe.strong?recipe.steps.slice(0,-1).concat([['اعصر وحرّك وقِس الناتج.','Press, stir and measure.']]):recipe.steps};
  ctx.main.innerHTML=`<article class="iceExperience iceDetail juiceExperience">${tabs()}${pager(r)}<div class="iceWrap"><button class="iceBack" data-juice-back>← ${T('كل الوصفات','All recipes')}</button><div class="iceDetailLayout"><div class="iceDetailMedia"><div class="iceJuiceDetailImage ucRecipeImage" role="img" aria-label="${esc(T('صورة العصير ومكوناته — ','Juice and ingredients — ')+L(r.title))}"><img src="${ROOT}${r.imageAsset}" alt="" width="1448" height="1086"></div><div style="display:flex;align-items:center;gap:10px;min-height:80px;margin:10px 0;color:#e5c58d;font-size:14px;flex-wrap:wrap"><img src="${ROOT}${dv.image}" style="width:76px!important;height:80px!important;object-fit:contain;border-radius:10px;background:white" alt=""><span dir="ltr">${esc(dv.name)}</span><span style="margin-inline-start:auto;font-size:12px">${T('اسحب للتنقّل','Swipe')}</span></div></div><div class="iceDetailMain"><span class="iceKicker">${esc(L(D.events[r.event]))}</span><div class="juiceDetailAward ${r.isAwardWinner?'isWinner':''}">${r.isAwardWinner?'★ ' : ''}${esc(L(r.award))}</div><h1>${esc(L(r.title))}</h1><p class="iceDetailDesc">${esc(L(r.desc))}</p>${r.tuned?`<p class="mjTuned">${esc(L(r.tuned))}</p>`:""}<div class="juiceWinner"><span class="juiceWinnerIcon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg></span><div><b>${esc(L(r.winner))}</b><small>${esc(L(r.from))}</small></div></div><div class="iceTagRow">${r.tags.map(k=>`<span>${esc(L(D.flavours[k]))}</span>`).join('')}</div><div class="iceRecipeActions"><button id="juiceSave">${isSaved(r.id)?T('محفوظة ♥','Saved ♥'):T('حفظ ♡','Save ♡')}</button><button id="iceCopy">${T('نسخ الوصفة','Copy recipe')}</button></div><div id="recipeShare">${exportBar()}</div><section class="iceIngredients"><div class="iceIngredientsHead"><div><h2>${T('قائمة تجهيز المقادير','Ingredient checklist')}</h2><span>${T('علّم على كل مكوّن بعد ما تجهزه','Tick each ingredient as you prepare it')}</span></div><div class="juiceCheckActions"><button type="button" data-juice-check-all>${T('تحديد الكل','Select all')}</button><button type="button" data-juice-check-reset>${T('مسح العلامات','Clear checks')}</button></div></div><p class="juiceCheckProgress" id="juiceCheckProgress" aria-live="polite"></p><p style="padding:12px;color:#ebc47c">${notice(r)}</p><ul>${r.ingredients.map((i,j)=>`<li><div class="iceIngredientRow"><label><input type="checkbox"><span>${r.id==='hawaii-sunrise'&&j===5?T('ماء غازي','Sparkling water'):esc(freshName(i))}</span></label><b>${i[1]!=null?esc(fmt(i)):houseWeight(r,j)}</b></div></li>`).join('')}</ul></section><div class="iceRecipeFacts"><div><span>${T('التقديم','Serve')}</span><b>${esc(L(D.serves[r.serve]))}</b></div><div><span>${T('المصفاة','Strainer')}</span><b>${T('مصفاة العصير','Juicing strainer')}</b></div><div><span>${T('الكمية','Yield')}</span><b>${!r.adjusted&&house[r.id]?T('نحو 500 مل','500 ml house'):esc(Array.isArray(r.yield)?L(r.yield):(r.yield||T('تختلف حسب المكونات','Varies by ingredients')))}</b></div></div><section class="iceMethod"><h2>${T('التحضير','Method')}</h2>${r.steps.length?`<ol>${r.steps.map((s,n)=>`<li><span>${n+1}</span><p>${esc(L(s))}</p></li>`).join('')}</ol>`:method()}${deviceTip()}</section><div class="iceRecipeNote"><p>${esc(L(r.quantityNote||['المقادير منشورة من المصدر المذكور.','Amounts are published by the cited source.']))}${r.notes?' '+esc(L(r.notes)):''}</p></div><div class="iceRecipeSources"><span>${T('المصدر','Source')}: <a href="${esc(r.sourceUrl)}" target="_blank" rel="noopener">${esc(L(r.sourceLabel||['صفحة الوصفات الفائزة','Winning recipes page']))}</a></span></div><p id="iceStatus" role="status" aria-live="polite"></p></div></div></div></article>`;
  if(base.strong){
   const bar=document.createElement('div');
   bar.style.cssText='display:flex;gap:6px;margin:12px 0';
   [T('متوازن','Balanced'),T('قوي','Bold')].forEach((label,i)=>{
    const doses=i?base.strong:base.ingredients.map(v=>v[1]);
    const ginger=anchor?.index===6?anchor.value:scaled(doses[6],anchor?anchor.value/doses[anchor.index]:1);
    label+=' · '+ginger+T(' غ',' g');
    const b=document.createElement('button'),active=strong===!!i;
    b.textContent=label;b.type='button';b.setAttribute('aria-pressed',active);
    b.style.cssText='flex:1;min-height:44px;border:1px solid #926f41;border-radius:12px;font:inherit;'+(active?'background:#ebc786;color:#18120b':'background:#18120b;color:#ebc786');
    b.onclick=()=>{if(!active){detail(base,!!i,anchor,ctx.main.querySelector('[data-water]')?.value);ctx.main.querySelector('[aria-pressed=true].mjHeat')?.focus({preventScroll:true})}};
    b.className='mjHeat';bar.append(b)
   });
   const desc=ctx.main.querySelector('.iceDetailDesc');
   desc.textContent=T('التذوّق المتوقع · كمية الزنجبيل','Ginger amount · Expected taste');
   const profile=document.createElement('div');
   profile.setAttribute('role','status');
   profile.style.cssText='margin:0 0 16px;text-align:start;font-size:15px;line-height:1.65;color:#f1e5d2';
   const notes=strong?[
    T('حموضة اللايم تسبق حلاوة الأناناس','Lime first, then sweet pineapple'),
    T('ليمون حاد وبرودة نعناع أوضح','Sharp lemon and cooling mint'),
    T('لسعة زنجبيل تدوم بعد الرشفة','A lingering ginger kick')
   ]:[
    T('حلاوة الأناناس والبرتقال','Sweet pineapple and orange'),
    T('حموضة خفيفة من اللايم والتفاح','A gentle lime and apple tang'),
    T('نعناع منعش ودفء زنجبيل قصير','Fresh mint and a brief ginger warmth')
   ];
   profile.style.cssText+=';padding-inline-start:7px';
   notes.forEach((text,i)=>{
    const line=document.createElement('div'),key=document.createElement('b'),dot=document.createElement('i');
    line.style.cssText='position:relative;padding:0 15px 0 15px;padding-bottom:'+(i===2?0:12)+'px;border-inline-start:1px solid '+(i===2?'transparent':'#826438');
    dot.style.cssText='position:absolute;inset-inline-start:-4px;top:7px;width:7px;height:7px;border-radius:50%;background:'+ (strong?['#bdd988','#efcd69','#e6914c']:['#efcd69','#bdd988','#e6914c'])[i];
    key.style.cssText='display:block;color:#dcbc83;font-size:12px;font-weight:600';
    key.textContent=[T('أول رشفة','First sip'),T('توازن النكهات','On the palate'),T('الأثر الأخير','Finish')][i];
    line.append(dot,key,text);profile.append(line)
   });
   desc.after(bar,profile)
  }
  ctx.main.querySelectorAll('[data-juice-move]').forEach(b=>b.onclick=()=>move(r,Number(b.dataset.juiceMove)));
  const swipeTarget=ctx.main.querySelector('.iceJuiceDetailImage');let swipeStart=null;swipeTarget.style.touchAction='pan-y pinch-zoom';swipeTarget.querySelector('img').draggable=false;
  swipeTarget?.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0){swipeStart=null;return}swipeTarget.setPointerCapture(e.pointerId);swipeStart={x:e.clientX,y:e.clientY};},{passive:true});
  swipeTarget?.addEventListener('pointerup',e=>{if(!swipeStart)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)move(r,dx<0?1:-1);},{passive:true});
  swipeTarget?.addEventListener('pointercancel',()=>{swipeStart=null;},{passive:true});
  ctx.main.querySelector('[data-juice-list]').onclick=()=>ctx.go('/juice');ctx.main.querySelector('[data-juice-back]').onclick=()=>ctx.go('/juice');
  ctx.main.querySelectorAll('.iceIngredients input[type="checkbox"]').forEach((b,i)=>{const k=r.id+':'+i;b.checked=checked.get(k)||false;b.onchange=()=>{checked.set(k,b.checked);updateCheckProgress()}});const updateCheckProgress=()=>{const boxes=[...ctx.main.querySelectorAll('.iceIngredients input[type="checkbox"]')];ctx.main.querySelector('#juiceCheckProgress').textContent=T(`تم تجهيز ${boxes.filter(x=>x.checked).length} من ${boxes.length}`,`${boxes.filter(x=>x.checked).length} of ${boxes.length} prepared`)};updateCheckProgress();ctx.main.querySelector('[data-juice-check-all]').onclick=()=>{ctx.main.querySelectorAll('.iceIngredients input[type="checkbox"]').forEach((b,i)=>{b.checked=true;checked.set(r.id+':'+i,true)});updateCheckProgress()};ctx.main.querySelector('[data-juice-check-reset]').onclick=()=>{ctx.main.querySelectorAll('.iceIngredients input[type="checkbox"]').forEach((b,i)=>{b.checked=false;checked.set(r.id+':'+i,false)});updateCheckProgress()};
  const scale=document.createElement('details');
  scale.className='mjScale';
  scale.style.cssText='margin:12px 0;color:#ecc887;border-block:1px solid #50412a;padding:12px 0';
  scale.innerHTML=`<summary style="cursor:pointer;font-weight:bold">${T('عدّل حسب المتوفر','Scale to what you have')} · ${anchor?esc(freshName(recipe.ingredients[anchor.index]))+' '+anchor.value+(weights[anchor.index][1]==='ml'?T(' مل',' ml'):T(' غ',' g'))+' · ':''}≈ ${ml}${T(' مل',' ml')}</summary>
  <form style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-top:10px">
   <select aria-label="${T('المكوّن','Ingredient')}"></select>
   <input inputmode="decimal" aria-label="${T('الكمية المتوفرة','Available amount')}" required autocomplete="off">
   <span></span><output style="flex-basis:100%;font-size:14px;line-height:1.8"></output>
   <button type="submit">${T('تطبيق','Apply')}</button>
   <button type="button">${T('المقادير الأصلية','Original amounts')}</button>
  </form>`;
  ctx.main.querySelector('#recipeShare').before(scale);
  {const big=weights.reduce((m,w,i)=>w[1]!=='ml'&&w[0]>weights[m][0]?i:m,0),liquid=ctx.main.querySelector('[data-water]')?.value;
  const cells=[...ctx.main.querySelectorAll('.iceIngredientRow b')];
  {const key='rate-'+base.id,q={family:key,title:L(base.title),category:T('المعصرة','The Press'),total:target,water:0,fluid:0,items:base.ingredients.map((x,i)=>[x[0][0],weights[i][0]+(weights[i][1]==='ml'?' مل':' غ')]),steps:[],taste:'',tip:''};const host=document.createElement('div');scale.before(host);allVersions().catch(()=>[]).then(all=>{const old=all.find(x=>x.family===key);if(host.isConnected)host.replaceWith(quickTaste(old?{...q,...old}:q,{ratingOnly:true}))})}
  scale.before(amountPicker(base.id+strong,weights.map(([w],i)=>[prepIndex(base.ingredients[i][0][0]),w]),ml,target,n=>weights.forEach(([w,u],i)=>{if(cells[i])cells[i].textContent=(n===target?w:scaled(w,n/target))+(u==='ml'?T(' مل',' ml'):T(' غ',' g'))}),n=>{const seat=document.activeElement;detail(base,strong,n===target?null:{index:big,value:scaled(weights[big][0],n/target)},liquid);if(pourKeep.el.contains(seat))seat.focus({preventScroll:true})}))}
  const form=scale.querySelector('form'),pick=form.querySelector('select'),amount=form.querySelector('input'),preview=form.querySelector('output'),apply=form.querySelector('[type=submit]');
  for(const el of form.querySelectorAll('button,select,input'))el.style.cssText='min-width:0;max-width:100%;padding:8px;border-radius:9px;border:1px solid #846742;min-height:44px;color:#f8deb0;background:#181410;font:inherit;font-size:16px';
  pick.style.flex='1 1 40%';amount.style.width='28%';apply.style.cssText+=';background:#eac789;color:#20160d;flex:1';
  const label=i=>base.id==='hawaii-sunrise'&&i===5?T('ماء غازي','Sparkling water'):freshName(recipe.ingredients[i]);
  const unit=i=>weights[i][1]==='ml'?T(' مل',' ml'):T(' غ',' g');
  weights.forEach((_,i)=>pick.add(new Option(label(i),i)));
  pick.value=String(anchor?.index??(base.strong?1:0));
  function recalc(){
   const raw=amount.value.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[٫,]/g,'.');
   const value=Number(raw),index=+pick.value,k=value/weights[index][0],yieldMl=Math.round(k*target);
   const valid=/^\d+(\.\d{1,3})?$/.test(raw)&&Number.isSafeInteger(yieldMl)&&yieldMl>0&&weights.every(([v])=>scaled(v,k)>0);
   apply.disabled=!valid;
   preview.textContent=valid?'≈ '+yieldMl+T(' مل · ',' ml · ')+weights.map(([v],i)=>label(i)+' '+(i===index?value:scaled(v,k))+unit(i)).join(' · '):T('أدخل كمية موجبة حتى 3 منازل عشرية','Enter a positive amount with up to 3 decimals');
   return valid?{index,value}:null
  }
  function selectWeight(){const i=+pick.value;amount.value=String(anchor?.index===i?anchor.value:scaled(weights[i][0],factor));form.querySelector('span').textContent=unit(i);recalc()}
  pick.onchange=()=>{selectWeight();amount.focus();amount.select()};amount.oninput=recalc;amount.onfocus=()=>amount.select();selectWeight();
  function resizeRecipe(next){
   const top=scale.getBoundingClientRect().top;
   detail(base,strong,next,ctx.main.querySelector('[data-water]')?.value);
   const summary=ctx.main.querySelector('.mjScale summary');summary.focus({preventScroll:true});window.scrollBy(0,summary.getBoundingClientRect().top-top)
  }
  form.onsubmit=e=>{e.preventDefault();const next=recalc();if(next)resizeRecipe(next)};
  form.querySelector('[type=button]').onclick=()=>resizeRecipe(null);
  ctx.main.querySelector('#juiceSave').onclick=()=>save(r.id);serving(ctx.main.querySelector('#recipeShare'),r);
  ctx.main.querySelector('#iceCopy').onclick=async()=>{const text=L(r.title)+'\n'+L(D.events[r.event])+' · '+L(r.winner)+'\n\n'+notice(r)+'\n'+[...ctx.main.querySelectorAll('.iceIngredientRow')].map(el=>el.innerText).join('\n')+'\n'+ctx.main.querySelector('.iceMethod').innerText;try{await navigator.clipboard.writeText(text);ctx.main.querySelector('#iceStatus').textContent=T('تم نسخ الوصفة.','Recipe copied.')}catch{ctx.main.querySelector('#iceStatus').textContent=T('النسخ غير متاح؛ استخدم الطباعة.','Clipboard unavailable; use Print.')}};
 }
 const showTab=()=>requestAnimationFrame(()=>ctx.main.querySelector('.categorySwitcher .active')?.scrollIntoView({inline:'center',block:'nearest'}));
 window.MJ_JUICE={render(context,id){ctx=context;document.documentElement.classList.add('iceRoute','juiceRoute');const r=D.recipes.find(x=>x.id===id);if(id&&!r){ctx.go('/juice');return}if(r){detail(r);basket()}else list();
 const css=document.createElement('style');css.textContent=`
 .mjCartMenu summary::-webkit-details-marker{display:none}
 `;ctx.main.append(css);
 showTab();}};
})();

