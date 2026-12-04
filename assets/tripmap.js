/* The trip guide: each day told as a story. A cover photo and the day's line, a map with every move drawn as an arrow
   and a photo pin at each stop, then the stops in order with a big photo each and, between them, how to get there:
   train lines, the instruction and a live directions link.
   Works for both trips. The page sets window.TRIPMAP = {trip, has(id), photo(id), alt(id), caption(id), credit(id), vector?, carryOver?, tz, mapsQuery?}
   and loads that trip's data.js, story.js and places.js (PLACES, LEGS, and optionally QUERY, STOP_PHOTOS) first. */
(function(){
const C=window.TRIPMAP,$=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COLORS=['#e4572e','#1f7a8c','#8e44ad','#2e8b57','#c98a00','#c2185b','#3f51b5','#00897b','#6d4c41'];
const optional=s=>/^optional/i.test(s.status||'');
const Q=typeof QUERY!=='undefined'?QUERY:{},SP=typeof STOP_PHOTOS!=='undefined'?STOP_PHOTOS:{};
/* MTA line colours, plus the LIRR. */
const LINE={'1':'#EE352E','2':'#EE352E','3':'#EE352E','4':'#00933C','5':'#00933C','6':'#00933C','7':'#B933AD','A':'#0039A6','C':'#0039A6','E':'#0039A6',
 'B':'#FF6319','D':'#FF6319','F':'#FF6319','M':'#FF6319','G':'#6CBE45','J':'#996633','Z':'#996633','L':'#A7A9AC','N':'#FCCC0A','Q':'#FCCC0A','R':'#FCCC0A','W':'#FCCC0A','S':'#808183'};
const bullet=l=>l==='LIRR'?`<i class="tm-rail">LIRR</i>`:`<i class="tm-bullet${'NQRW'.includes(l)?' dark':''}" style="background:${LINE[l]||'#555'}">${esc(l)}</i>`;
const ICON={walk:'<svg viewBox="0 0 24 24"><circle cx="13" cy="4" r="2"/><path d="M10 22l2-7 3 3v6M8 12l2-4 4 1 3 4M10 8l-2 6"/></svg>',
 car:'<svg viewBox="0 0 24 24"><path d="M5 16h14v-4l-2-5H7l-2 5zM5 16v3M19 16v3M7 12h10"/><circle cx="8" cy="14" r=".6"/><circle cx="16" cy="14" r=".6"/></svg>',
 ferry:'<svg viewBox="0 0 24 24"><path d="M3 17c2 2 4 2 6 0 2 2 4 2 6 0 2 2 4 2 6 0M5 14l1-5h12l1 5M9 9V6h6v3"/></svg>',
 train:'<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1-4M15 21l-1-4"/></svg>'};

/* ---------- Normalise the trip ---------- */
const days=TRIP.days.map((d,di)=>{
 const st=(typeof STORY!=='undefined'&&STORY[d.id])||{pieces:[]};
 const pieces=st.pieces.filter(p=>p.img&&C.has(p.img));
 const stops=d.stops.map((s,i)=>{
  const ids=[];const add=id=>{if(id&&C.has(id)&&!ids.includes(id))ids.push(id);};
  pieces.filter(p=>p.stop===i).forEach(p=>add(p.img));
  if(typeof s.image==='string')add(s.image);
  (SP[s.name]||[]).forEach(add);
  return {...s,i,n:i+1,ids,ll:PLACES[s.name]||null,opt:optional(s),q:s.map||Q[s.name]||'',leg:LEGS[s.name+'@'+d.id]||LEGS[s.name]||null};
 });
 const used=new Set(stops.flatMap(s=>s.ids));
 const extra=[...new Set(pieces.map(p=>p.img).concat((d.gallery||[]).map(g=>g.image)).filter(id=>id&&C.has(id)&&!used.has(id)))];
 const cover=C.has(st.cover)?st.cover:(stops.find(s=>s.ids.length)?.ids[0]||extra[0]||null);
 const heroImg=extra.find(id=>id!==cover&&!used.has(id))||(used.has(cover)?(extra[0]||cover):cover);
 return {id:d.id,di,color:COLORS[di%COLORS.length],tab:`${d.day.slice(0,3)} ${d.short}`,day:d.day,date:d.date,short:d.short,
  title:st.tile||d.label||'',line:st.line||d.subtitle||d.title||'',travel:d.travel||'',area:d.area||'',company:d.company||'',backup:d.breathing||'',stops,extra,cover,heroImg};
});
/* Which day is today, in the trip's own time zone. */
const todayIdx=(()=>{try{const t=new Date().toLocaleDateString('en-GB',{timeZone:C.tz,day:'numeric',month:'long'});return days.findIndex(d=>d.date===t);}catch{return -1;}})();

/* ---------- Legs: each move, with where it starts ---------- */
function endOf(d){const m=d.stops.filter(s=>s.ll&&!s.opt);return m[m.length-1]||null;}
const same=(a,b)=>Math.abs(a[0]-b[0])<4e-4&&Math.abs(a[1]-b[1])<4e-4;
function legs(d){
 const out=[];let prev=C.carryOver&&d.di>0?endOf(days[d.di-1]):null;const start=prev;
 d.stops.forEach(s=>{
  if(!s.ll)return;
  const from=s.leg?.from?{name:s.leg.from.name,ll:s.leg.from.ll,q:s.leg.from.q}:prev;
  if(from&&!same(from.ll,s.ll))out.push({from,to:s,a:from.ll,b:s.ll,opt:s.opt,info:s.leg||{}});
  if(!s.opt)prev=s;
 });
 out.start=start&&out.length&&out[0].from===start?start:null;
 out.extraStarts=out.filter(l=>l.info.from).map(l=>l.from);
 return out;
}

/* ---------- Page shell ---------- */
$('#tm-days').innerHTML=`<button type="button" data-d="-1" aria-pressed="true"><span>The trip</span></button>`+days.map(d=>`<button type="button" data-d="${d.di}" aria-pressed="false" style="--c:${d.color}">${d.cover?`<img src="${C.photo(d.cover)}" alt="">`:''}<span><small>${esc(d.day.slice(0,3))}${d.di===todayIdx?' · today':''}</small>${esc(d.short)}</span></button>`).join('');

/* ---------- Map ---------- */
const map=L.map('tm-map',{zoomControl:true,scrollWheelZoom:false,tap:true,attributionControl:true});
map.on('focus click',()=>map.scrollWheelZoom.enable());
if(C.vector)C.vector(map);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{maxZoom:19,subdomains:'abcd',
 attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'}).addTo(map);
const layer=L.layerGroup().addTo(map),pinLayer=L.layerGroup().addTo(map);

/* A gentle curve from a to b with an arrowhead part-way. Drawn in projected space so angles are true. */
function arrow(a,b,color,opts={}){
 const Z=14,pa=map.project(a,Z),pb=map.project(b,Z),dx=pb.x-pa.x,dy=pb.y-pa.y,len=Math.hypot(dx,dy);
 if(len<1)return null;
 const k=opts.bend??0.16,cx=(pa.x+pb.x)/2-dy*k,cy=(pa.y+pb.y)/2+dx*k,pts=[];
 const at=t=>{const u=1-t;return [u*u*pa.x+2*u*t*cx+t*t*pb.x,u*u*pa.y+2*u*t*cy+t*t*pb.y];};
 for(let t=0;t<=1.0001;t+=1/32){const [x,y]=at(t);pts.push(map.unproject(L.point(x,y),Z));}
 const g=L.featureGroup();
 L.polyline(pts,{color:'#fff',weight:(opts.weight||4)+4,opacity:.9,interactive:false}).addTo(g);
 L.polyline(pts,{color,weight:opts.weight||4,opacity:1,dashArray:opts.dash||null,lineCap:'round',interactive:false}).addTo(g);
 const t=.55,u=1-t,[mx,my]=at(t);
 const ang=Math.atan2(2*u*(cy-pa.y)+2*t*(pb.y-cy),2*u*(cx-pa.x)+2*t*(pb.x-cx))*180/Math.PI;
 L.marker(map.unproject(L.point(mx,my),Z),{interactive:false,keyboard:false,icon:L.divIcon({className:'tm-head',iconSize:[22,22],
  html:`<svg viewBox="-11 -11 22 22" style="transform:rotate(${ang}deg)"><path d="M-6-7L8 0-6 7-2 0Z" fill="${color}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`})}).addTo(g);
 if(opts.label)L.marker(map.unproject(L.point(mx,my),Z),{interactive:false,keyboard:false,icon:L.divIcon({className:'tm-leg',iconSize:null,
  html:`<span style="--c:${color}">${opts.lines?opts.lines.map(bullet).join(''):''}${esc(opts.label)}</span>`})}).addTo(g);
 return g;
}
/* Stops at the same spot on the same day share one pin. */
function groups(d){
 const out=[];d.stops.filter(s=>s.ll).forEach(s=>{const g=out.find(o=>same(o.ll,s.ll));g?g.stops.push(s):out.push({ll:s.ll,stops:[s]});});
 return out;
}
function pin(g,d){
 const photo=g.stops.flatMap(s=>s.ids)[0],nums=g.stops.map(s=>s.n).join('·'),opt=g.stops.every(s=>s.opt);
 const html=photo?`<div class="tm-pin-photo${opt?' opt':''}" style="--c:${d.color}"><img src="${C.photo(photo)}" alt=""><b>${nums}</b></div>`
  :`<div class="tm-pin-dot${opt?' opt':''}" style="--c:${d.color}">${nums}</div>`;
 const sz=photo?[60,60]:[26+Math.max(0,nums.length-2)*6,26];
 const m=L.marker(g.ll,{icon:L.divIcon({className:'tm-pin',html,iconSize:sz}),title:g.stops.map(s=>s.name).join(' / '),riseOnHover:true,zIndexOffset:photo?500:0});
 m.on('click',()=>showStop(d.di,g.stops[0].i));
 return m;
}
let current=-1,dayPins=[],fitting=false;
/* Whole-trip view: one photo per day. Pins that would overlap are pushed aside, with a thin leader back to the spot. */
function placeDayPins(){
 pinLayer.clearLayers();const placed=[],S=78;
 const tries=[[0,0],[S,0],[-S,0],[0,-S],[0,S],[S,-S],[-S,-S],[S,S],[-S,S],[2*S,0],[-2*S,0],[0,-2*S],[0,2*S]];
 dayPins.forEach(p=>{
  const pt=map.latLngToContainerPoint(p.ll);
  const sz=map.getSize(),inside=(x,y)=>x>38&&y>38&&x<sz.x-38&&y<sz.y-38;
  const free=([dx,dy])=>placed.every(q=>Math.abs(q.x-(pt.x+dx))>=S-4||Math.abs(q.y-(pt.y+dy))>=S-4);
  const off=tries.find(o=>free(o)&&inside(pt.x+o[0],pt.y+o[1]))||tries.find(free)||[0,0];
  const at=L.point(pt.x+off[0],pt.y+off[1]);placed.push(at);
  if(off[0]||off[1])pinLayer.addLayer(L.polyline([p.ll,map.containerPointToLatLng(at)],{color:p.d.color,weight:2,opacity:.9,interactive:false}));
  const m=L.marker(map.containerPointToLatLng(at),{icon:L.divIcon({className:'tm-pin',iconSize:[70,70],html:`<div class="tm-day-pin" style="--c:${p.d.color}">${p.photo?`<img src="${C.photo(p.photo)}" alt="">`:''}<b>${esc(p.d.tab)}</b></div>`}),title:p.d.day+' '+p.d.date,riseOnHover:true,zIndexOffset:1000-p.d.di});
  m.on('click',()=>select(p.d.di,{scroll:true}));pinLayer.addLayer(m);
 });
}
map.on('zoomend',()=>{if(!fitting)draw(current,false);});
function draw(sel,fit=true){
 layer.clearLayers();pinLayer.clearLayers();dayPins=[];
 const shown=days.filter(d=>sel<0||sel===d.di);
 if(fit){const bounds=[];shown.forEach(d=>{const ls=legs(d);if(sel>=0){if(ls.start)bounds.push(ls.start.ll);ls.extraStarts.forEach(x=>bounds.push(x.ll));}groups(d).forEach(g=>bounds.push(g.ll));});
  if(bounds.length){fitting=true;map.fitBounds(L.latLngBounds(bounds).pad(sel<0?.1:.2),{maxZoom:15,animate:false});fitting=false;}}
 shown.forEach(d=>{
  const ls=legs(d);
  if(sel>=0)[ls.start,...ls.extraStarts].filter(Boolean).forEach(x=>layer.addLayer(L.circleMarker(x.ll,{radius:7,color:d.color,weight:3,fillColor:'#fff',fillOpacity:1}).bindTooltip('Start: '+x.name.replace(/,.*$/,''),{direction:'top'})));
  /* A label only where the leg is long enough on screen to carry it; zoom in for the rest. */
  ls.forEach(l=>{const px=map.latLngToContainerPoint(l.a).distanceTo(map.latLngToContainerPoint(l.b));
   const a=arrow(l.a,l.b,d.color,{dash:l.opt?'2 8':(l.info.mode==='ferry'?'10 8':(l.info.mode==='walk'?'1 7':null)),weight:sel<0?3:4.5,
    label:sel>=0&&px>=150?l.info.label:null,lines:l.info.lines,bend:l.opt?.28:.16});if(a)layer.addLayer(a);});
  const gs=groups(d);
  if(sel<0){
   const g=gs.find(g=>g.stops.some(s=>s.ids.includes(d.cover)))||gs.find(g=>g.stops.some(s=>s.ids.length))||gs[0];
   gs.forEach(x=>layer.addLayer(L.circleMarker(x.ll,{radius:4,color:'#fff',weight:2,fillColor:d.color,fillOpacity:1,interactive:false})));
   if(g)dayPins.push({d,ll:g.ll,photo:d.cover||g.stops.flatMap(s=>s.ids)[0]});
  }else gs.forEach(g=>layer.addLayer(pin(g,d)));
 });
 if(sel<0)placeDayPins();
}

/* ---------- The story ---------- */
const SHN=n=>{const sh=(typeof SHORT!=='undefined'&&SHORT[n])||null;const st=days.flatMap(d=>d.stops).find(x=>x.name===n);return (sh&&sh[1])||(st&&st.short)||n.replace(/[,&(].*$/,'').trim();};
const dirUrl=(l)=>{const o=l.from.q||l.from.map||(l.from.ll+''),dst=l.to.q||(l.to.ll+'');
 return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(o)}&destination=${encodeURIComponent(dst)}&travelmode=${l.info.mode==='walk'?'walking':(l.info.mode==='car'?'driving':'transit')}`;};
const legRow=(d,l)=>{
 const ic=l.info.lines?ICON.train:(ICON[l.info.mode]||ICON.car);
 const head=l.info.lines?`<span class="tm-lines">${l.info.lines.map(bullet).join('')}</span>`:'';
 return `<div class="tm-leg-row${l.opt?' opt':''}" style="--c:${d.color}"><span class="tm-leg-icon">${ic}</span><div><p class="tm-leg-head">${head}<b>${esc(l.info.label||'Getting there')}</b>${l.opt?' <em>if you go</em>':''}</p>${l.info.how?`<p>${esc(l.info.how)}</p>`:''}<a href="${dirUrl(l)}" target="_blank" rel="noopener">Directions from ${esc(SHN(l.from.name||''))} ↗</a></div></div>`;
};
const card=(d,s)=>{
 const main=s.ids[0],more=s.ids.slice(1);
 const price=s.price||(s.cost!=null&&s.cost>0?`About $${s.cost}${s.costNote?' · '+s.costNote:''}`:'');
 return `<article class="tm-card${s.opt?' opt':''}${main?'':' text'}" id="s-${d.id}-${s.i}" style="--c:${d.color}">
  ${main?`<button type="button" class="tm-photo" data-photo="${main}" aria-label="Enlarge: ${esc(C.caption(main)||s.name)}"><img src="${C.photo(main)}" alt="${esc(C.alt(main))}" loading="lazy"><span>${esc(C.caption(main)||'')}</span></button>`:''}
  <div class="tm-card-body">
   <p class="tm-when"><b class="tm-num">${s.n}</b><span>${esc(s.time||'')}</span>${s.status?`<em class="tm-status s-${(s.status||'').toLowerCase().replace(/[^a-z]+/g,'-')}">${esc(s.status)}</em>`:''}</p>
   <h3>${esc(s.name)}</h3>
   <p>${esc(s.text||s.teaser||'')}</p>
   ${s.note?`<p class="tm-note">${esc(s.note)}</p>`:''}
   ${price?`<p class="tm-price">${esc(price)}</p>`:''}
   ${more.length?`<div class="tm-more">${more.map(id=>`<button type="button" data-photo="${id}" aria-label="Enlarge: ${esc(C.caption(id))}"><img src="${C.photo(id)}" alt="${esc(C.alt(id))}" loading="lazy"></button>`).join('')}</div>`:''}
   <p class="tm-links">${s.ll?`<button type="button" data-fly="${d.di}:${s.i}">On the map</button>`:''}${s.q&&s.map?`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener">Google Maps ↗</a>`:''}${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.link||'Details')} ↗</a>`:''}</p>
  </div></article>`;
};
const hero=d=>`<header class="tm-hero" style="--c:${d.color}">${d.heroImg?`<img src="${C.photo(d.heroImg)}" alt="${esc(C.alt(d.heroImg))}">`:''}<div><p class="tm-kicker">${esc(d.day)} ${esc(d.date)}${d.di===todayIdx?' · <b>Today</b>':''}</p><h2>${esc(d.title)}</h2><p>${esc(d.line)}</p></div></header>`;
function dayStory(d){
 const ls=legs(d),into=new Map(ls.map(l=>[l.to,l]));
 const SH=typeof SHORT!=='undefined'?SHORT:{};
 const plan=d.stops.filter(s=>!s.opt).map(s=>{const sh=SH[s.name];const t=sh?sh[0]:(s.tag||s.time||'');const n=sh?sh[1]:(s.short||s.name);
  return `<li><button type="button" data-stop="${d.di}:${s.i}"><b>${esc(String(t).replace(/,.*$/,''))}</b><span>${esc(n)}</span></button></li>`;}).join('');
 return `<section class="tm-day" id="d-${d.id}" style="--c:${d.color}">${hero(d)}
  <div class="tm-brief">${d.area||d.company?`<p class="tm-meta">${[d.area,d.company].filter(Boolean).map(esc).join(' · ')}</p>`:''}
   <ol class="tm-plan">${plan}</ol>
   ${d.travel?`<p class="tm-getting"><b>Getting about</b>${esc(d.travel)}</p>`:''}</div>
  <div class="tm-timeline">${d.stops.map(s=>(into.has(s)?legRow(d,into.get(s)):'')+card(d,s)).join('')}</div>
  ${d.backup?`<p class="tm-backup"><b>If it all goes sideways</b>${esc(d.backup)}</p>`:''}
  ${d.extra.length?`<div class="tm-extra"><p>More from ${esc(d.day)}</p><div>${d.extra.map(id=>`<button type="button" data-photo="${id}"><img src="${C.photo(id)}" alt="${esc(C.alt(id))}" loading="lazy"><span>${esc(C.caption(id))}</span></button>`).join('')}</div></div>`:''}
  ${d.di<days.length-1?`<button type="button" class="tm-next" data-d="${d.di+1}" style="--c:${days[d.di+1].color}">Next: ${esc(days[d.di+1].day)} ${esc(days[d.di+1].date)} · ${esc(days[d.di+1].title)} →</button>`:''}
 </section>`;
}
/* The whole trip: a cover card for each day. */
const countdown=(()=>{try{const f=new Intl.DateTimeFormat('en-CA',{timeZone:C.tz,year:'numeric',month:'2-digit',day:'2-digit'});const now=new Date(f.format(new Date()));
 const first=new Date(C.year+'-'+String(new Date(Date.parse(days[0].date+' '+C.year)).getMonth()+1).padStart(2,'0')+'-'+String(parseInt(days[0].date)).padStart(2,'0'));
 const n=Math.round((first-now)/864e5);return n>1?`Starts in ${n} days.`:n===1?'Starts tomorrow.':'';}catch{return '';}})();
const overview=()=>`<section class="tm-overview">${countdown&&todayIdx<0?`<p class="tm-count">${countdown}</p>`:''}<h2>${esc(C.title)}</h2><p>${esc(C.blurb)}</p>${days.map(d=>`<button type="button" class="tm-daycard" data-d="${d.di}" style="--c:${d.color}">${d.cover?`<img src="${C.photo(d.cover)}" alt="" loading="lazy">`:''}<span><small>${esc(d.day)} ${esc(d.date)}${d.di===todayIdx?' · Today':''}</small><b>${esc(d.title)}</b><em>${esc(d.line)}</em><i>${d.stops.filter(s=>s.ll).length} stops on the map</i></span></button>`).join('')}</section>`;
function renderList(sel){$('#tm-list').innerHTML=sel<0?overview():dayStory(days[sel]);$('#tm-hero').innerHTML=sel<0?'':hero(days[sel]);setTimeout(()=>map.invalidateSize(),0);}

function select(sel,opts={}){
 current=sel;
 document.querySelectorAll('#tm-days button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.d)===sel)));
 document.querySelector(`#tm-days [data-d="${sel}"]`)?.scrollIntoView({block:'nearest',inline:'center'});
 draw(sel);renderList(sel);
 $('#tm-list').scrollTop=0;
 if(opts.scroll)window.scrollTo({top:0});
 try{history.replaceState(null,'',sel<0?location.pathname:'#'+days[sel].id);}catch{}
}
function showStop(di,i){
 if(current!==di)select(di);
 const el=document.getElementById(`s-${days[di].id}-${i}`);if(!el)return;
 el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');
}

/* ---------- Lightbox ---------- */
const box=$('#tm-box');
function openPhoto(id){box.querySelector('img').src=C.photo(id);box.querySelector('img').alt=C.alt(id);box.querySelector('figcaption').innerHTML=`${esc(C.caption(id))}<small>${C.credit(id)}</small>`;box.showModal();}
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-close]'))box.close();});

document.addEventListener('click',e=>{
 const d=e.target.closest('[data-d]');if(d){select(Number(d.dataset.d),{scroll:!d.closest('#tm-days')});return;}
 const st=e.target.closest('[data-stop]');if(st){const [di,i]=st.dataset.stop.split(':').map(Number);showStop(di,i);return;}
 const p=e.target.closest('[data-photo]');if(p){openPhoto(p.dataset.photo);return;}
 const f=e.target.closest('[data-fly]');if(f){const [di,i]=f.dataset.fly.split(':').map(Number);const s=days[di].stops[i];
  if(matchMedia('(max-width: 899px)').matches)document.getElementById('tm-map').scrollIntoView({behavior:'smooth'});
  map.flyTo(s.ll,Math.max(map.getZoom(),C.trip==='ny'?16:14),{duration:.8});}
});
const fromHash=days.findIndex(d=>'#'+d.id===location.hash);
select(fromHash>=0?fromHash:todayIdx);
addEventListener('resize',()=>map.invalidateSize());
})();
