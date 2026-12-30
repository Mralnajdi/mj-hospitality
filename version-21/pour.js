/* How much to make: a drawn glass in the site's own line and gold, filled with the recipe's colour.
   Drag the juice up or down, or tap how many people. Amounts follow while it moves. */
(()=>{
const CUP=250,TOP=34,BOT=262,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));let uid=0;
const people=(n,ar)=>ar?(n===1?'يكفي شخص':n===2?'يكفي شخصين':n<11?'يكفي '+n+' أشخاص':'يكفي '+n+' شخص'):n===1?'Serves one':'Serves '+n;
const wave=(h,o)=>'M-160 0'+Array.from({length:6},(_,i)=>'q20 '+(i%2?h:-h)+' 40 0t40 0').join('')+'V260H-160Z';
const mini='<svg viewBox="0 0 24 32" aria-hidden="true"><path class="in" d="M5.4 9h13.200l-1.300 18.500H6.700z"/><path d="M4 3h16l-1.900 25a1.500 1.500 0 0 1-1.500 1.400H7.400A1.500 1.500 0 0 1 5.900 28z"/></svg>';
function mount({colour,ml,own,ar=true,input,commit}){
 const id='mjp'+uid++,max=Math.max(1500,Math.ceil(own/500)*500),Y=v=>BOT-(BOT-TOP-16)*v/max,u=ar?' مل':' ml',seats=Math.min(6,max/CUP);
 const ticks=Array.from({length:max/CUP},(_,i)=>(i+1)*CUP).filter(v=>max<=2000||v%500===0).map(v=>'<path d="M'+(v%500?150:143)+' '+Y(v)+'H160"/>'+(v%500?'':'<text x="137" y="'+(Y(v)+4)+'">'+v+'</text>')).join('');
 const el=document.createElement('section');el.className='mjPour';el.style.setProperty('--juice',colour);
 el.innerHTML=`<div class="mjPourGlass" role="slider" tabindex="0" aria-label="${ar?'الكمية':'Amount'}" aria-valuemin="100" aria-valuemax="${max}"><svg viewBox="0 0 200 300" aria-hidden="true"><defs><clipPath id="${id}c"><path d="M33 20H167L156 258a10 10 0 0 1-10 9H54a10 10 0 0 1-10-9Z"/></clipPath><linearGradient id="${id}j" x2="0" y2="1"><stop stop-color="${colour}"/><stop offset="1" stop-color="${colour}" stop-opacity=".62"/></linearGradient><linearGradient id="${id}g" x2="1" y2="1"><stop stop-color="#f8e4b4"/><stop offset=".5" stop-color="#b98f4c"/><stop offset="1" stop-color="#f3dba6"/></linearGradient><linearGradient id="${id}s"><stop stop-color="#fff" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".13"/></linearGradient></defs>
 <g clip-path="url(#${id}c)"><g data-juice><path class="w2" d="${wave(5)}" fill="${colour}" opacity=".45" transform="translate(0 -3)"/><g data-ice><g transform="translate(66 -7) rotate(-13)"><rect width="30" height="30" rx="7"/><path d="M7 9l9-3"/></g><g transform="translate(108 -4) rotate(17)"><rect width="27" height="27" rx="7"/><path d="M6 9l8-3"/></g></g><path class="w1" d="${wave(4)}" fill="url(#${id}j)"/></g><rect width="200" height="300" fill="url(#${id}s)"/></g>
 <g class="tick">${ticks}</g><path d="M25 12H175L163 262a19 19 0 0 1-19 18H56a19 19 0 0 1-19-18Z" fill="none" stroke="url(#${id}g)" stroke-width="2.400" stroke-linejoin="round"/><path d="M46 281h108" stroke="url(#${id}g)" stroke-width="2.400" stroke-linecap="round"/><path d="M42 36l8 176" stroke="#fff" stroke-opacity=".28" stroke-width="3.500" stroke-linecap="round"/><g data-grip><path d="M20 0H180" stroke="#fff3d4" stroke-opacity=".0"/></g></svg></div>
 <div class="mjPourSide"><small>${ar?'كم تبي تسوي؟':'How much?'}</small><strong></strong><span></span><div class="mjSeats" role="group" aria-label="${ar?'عدد الأشخاص':'People'}">${Array.from({length:seats},(_,i)=>`<button type="button" data-n="${i+1}" aria-label="${people(i+1,ar)}">${mini}</button>`).join('')}</div><button type="button" class="mjPourOwn"></button></div>`;
 const g=el.querySelector('.mjPourGlass'),juice=el.querySelector('[data-juice]'),ice=el.querySelector('[data-ice]'),big=el.querySelector('strong'),who=el.querySelector('.mjPourSide>span'),back=el.querySelector('.mjPourOwn'),seat=[...el.querySelectorAll('[data-n]')];
 const calm=!!window.matchMedia?.('(prefers-reduced-motion:reduce)').matches;let value=ml,at=0,speed=0,raf=0,last=0,drag=null,shown=ml;
 const label=()=>{const n=Math.max(1,Math.round(value/CUP));who.textContent=people(n,ar);g.setAttribute('aria-valuenow',value);g.setAttribute('aria-valuetext',value+u+(ar?'، ':', ')+who.textContent);seat.forEach((b,i)=>{b.style.setProperty('--f',clamp(value/CUP-i,0,1));b.setAttribute('aria-pressed',String(value===(i+1)*CUP))});back.style.visibility=value===own?'hidden':'visible';back.textContent=(ar?'رجّعها للأصل ':'Back to ')+own+u};
 function draw(){juice.setAttribute('transform','translate(0 '+Y(at).toFixed(2)+')');ice.setAttribute('transform','translate(0 '+clamp(speed*-.006,-7,7).toFixed(2)+') rotate('+clamp(speed*.004,-5,5).toFixed(2)+' 100 0)');ice.style.opacity=clamp((at-150)/150,0,1);big.textContent=Math.round(shown)+u}
 function frame(t){raf=0;const dt=Math.min(.032,(t-last)/1000||.016);last=t;if(calm){at=shown=value;speed=0;return draw()}speed+=((value-at)*95-speed*13)*dt;at+=speed*dt;shown+=(value-shown)*(1-Math.exp(-dt*16));if(Math.abs(shown-value)<1)shown=value;const busy=Math.abs(value-at)>.4||Math.abs(speed)>3||shown!==value;if(!busy){at=value;speed=0}draw();if(busy&&el.isConnected!==false)raf=requestAnimationFrame(frame)}
 const wake=()=>{if(!raf)raf=requestAnimationFrame(t=>{last=t-16;frame(t)})};
 function set(v,done){v=clamp(Math.round(v/50)*50,100,max);if(Math.abs(v-own)<30&&!done)v=own;if(v!==value){value=v;label();input?.(v)}if(done)commit?.(value);wake()}
 const from=e=>{const b=g.getBoundingClientRect(),y=(e.clientY-b.top)/b.height*300;return(BOT-y)/(BOT-TOP-16)*max};
 g.onpointerdown=e=>{if(!e.isPrimary)return;drag=true;g.setPointerCapture?.(e.pointerId);set(from(e))};
 g.onpointermove=e=>{if(drag)set(from(e))};
 g.onpointerup=g.onpointercancel=()=>{if(drag){drag=null;commit?.(value)}};
 g.onkeydown=e=>{const s={ArrowUp:50,ArrowDown:-50,ArrowRight:50,ArrowLeft:-50,PageUp:250,PageDown:-250}[e.key];if(s){e.preventDefault();set(value+s,true)}};
 seat.forEach((b,i)=>b.onclick=()=>set((i+1)*CUP,true));back.onclick=()=>{value=own;label();input?.(own);commit?.(own);wake()};
 el.rebase=(o,v)=>{own=o;value=v;label();wake()};label();draw();wake();return el
}
/* the colour of a blend, from what is in it: strong pigments count for more than their weight */
const PIGMENT=[[[38,35],'#c4243a',5],[[1],'#c21f45',3],[[27],'#8d2a6b',4],[[9,11,13],'#6b2a5c',3],[[10,5,16,17,44],'#e2443a',1.500],[[37,40],'#f07a1c',1.700],[[31,34,41,18],'#f59a1e',1],[[2,56,12],'#f3bb2c',1.300],[[22,26,29,47,48,46,45,49,25],'#6da32a',9],[[7,14,15,19,20,21,23,8,33,28,55],'#9cc63a',.9],[[51],'#2fb3c4',300],[[0,50,4,3,6,24,32,36,60],'#dcc75a',.35]];
function colourOf(items){const hit=PIGMENT.map(([ids,c,k])=>[c,items.reduce((a,[i,w])=>a+(ids.includes(i)?(w||1)*k:0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);if(!hit.length)return'#e6b04a';
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),[a,b]=hit,q=b?Math.min(.3,b[1]/(a[1]+b[1])*.6):0,x=rgb(a[0]),y=b?rgb(b[0]):x;return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*q).toString(16).padStart(2,'0')).join('')}
window.MJ_POUR={mount,colourOf}
})();
