/* The trip map page: a real street map with each day's moves drawn as numbered arrows,
   photo pins at the stops, and a big photo card for every stop underneath.
   Works for both trips. The page sets window.TRIPMAP = {trip, base, photo(id), caption(id), vector?}
   and loads that trip's data.js, story.js and places.js first. */
(function(){
const C=window.TRIPMAP,$=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COLORS=['#e4572e','#1f7a8c','#8e44ad','#2e8b57','#d4a017','#c2185b','#3f51b5','#00897b','#6d4c41'];
const gmaps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const optional=s=>/^optional/i.test(s.status||'');

/* ---------- Normalise the trip ---------- */
const days=TRIP.days.map((d,di)=>{
 const st=(typeof STORY!=='undefined'&&STORY[d.id])||{pieces:[]};
 const pieces=st.pieces.filter(p=>p.img&&C.has(p.img));
 const stops=d.stops.map((s,i)=>{
  const ids=[];const add=id=>{if(id&&C.has(id)&&!ids.includes(id))ids.push(id);};
  pieces.filter(p=>p.stop===i).forEach(p=>add(p.img));
  if(typeof s.image==='string')add(s.image);
  return {...s,i,n:i+1,ids,ll:PLACES[s.name]||null,opt:optional(s)};
 });
 const used=new Set(stops.flatMap(s=>s.ids));
 const extra=[...new Set(pieces.map(p=>p.img).concat((d.gallery||[]).map(g=>g.image)).filter(id=>id&&C.has(id)&&!used.has(id)))];
 const cover=C.has(st.cover)?st.cover:(stops.find(s=>s.ids.length)?.ids[0]||extra[0]||null);
 return {id:d.id,di,color:COLORS[di%COLORS.length],tab:`${d.day.slice(0,3)} ${d.short}`,day:d.day,date:d.date,
  title:st.tile||d.label||'',line:st.line||d.subtitle||d.title||'',stops,extra,cover};
});

/* ---------- Page shell ---------- */
$('#tm-days').innerHTML=`<button type="button" data-d="-1" aria-pressed="true">All days</button>`+days.map(d=>`<button type="button" data-d="${d.di}" aria-pressed="false" style="--c:${d.color}"><i></i>${esc(d.tab)}</button>`).join('');

/* ---------- Map ---------- */
const map=L.map('tm-map',{zoomControl:true,scrollWheelZoom:true,tap:true,attributionControl:true});
if(C.vector)C.vector(map);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{maxZoom:19,subdomains:'abcd',
 attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'}).addTo(map);
const layer=L.layerGroup().addTo(map);

/* A gentle curve from a to b, with an arrowhead in the middle. Drawn in projected space so angles are true. */
function arrow(a,b,color,opts={}){
 const Z=14,pa=map.project(a,Z),pb=map.project(b,Z),dx=pb.x-pa.x,dy=pb.y-pa.y,len=Math.hypot(dx,dy);
 if(len<1)return null;
 const k=opts.bend??0.16,cx=(pa.x+pb.x)/2-dy*k,cy=(pa.y+pb.y)/2+dx*k,pts=[];
 for(let t=0;t<=1.0001;t+=1/32){const u=1-t;pts.push(map.unproject(L.point(u*u*pa.x+2*u*t*cx+t*t*pb.x,u*u*pa.y+2*u*t*cy+t*t*pb.y),Z));}
 const g=L.featureGroup();
 L.polyline(pts,{color:'#fff',weight:(opts.weight||4)+4,opacity:.9,interactive:false}).addTo(g);
 L.polyline(pts,{color,weight:opts.weight||4,opacity:1,dashArray:opts.dash||null,lineCap:'round',interactive:false}).addTo(g);
 const t=.55,u=1-t,mx=u*u*pa.x+2*u*t*cx+t*t*pb.x,my=u*u*pa.y+2*u*t*cy+t*t*pb.y;
 const ang=Math.atan2(2*u*(cy-pa.y)+2*t*(pb.y-cy),2*u*(cx-pa.x)+2*t*(pb.x-cx))*180/Math.PI;
 L.marker(map.unproject(L.point(mx,my),Z),{interactive:false,keyboard:false,icon:L.divIcon({className:'tm-head',iconSize:[22,22],
  html:`<svg viewBox="-11 -11 22 22" style="transform:rotate(${ang}deg)"><path d="M-6-7L8 0-6 7-2 0Z" fill="${color}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`})}).addTo(g);
 if(opts.label)L.marker(map.unproject(L.point(mx,my),Z),{interactive:false,keyboard:false,icon:L.divIcon({className:'tm-leg',iconSize:null,
  html:`<span style="--c:${color}">${opts.n?`<b>${opts.n}</b>`:''}${esc(opts.label)}</span>`})}).addTo(g);
 return g;
}
/* Stops at the same spot on the same day share one pin. */
function groups(d){
 const out=[];d.stops.filter(s=>s.ll).forEach(s=>{const g=out.find(o=>Math.abs(o.ll[0]-s.ll[0])<4e-4&&Math.abs(o.ll[1]-s.ll[1])<4e-4);g?g.stops.push(s):out.push({ll:s.ll,stops:[s]});});
 return out;
}
function pin(g,d,big){
 const photo=g.stops.flatMap(s=>s.ids)[0],nums=g.stops.map(s=>s.n).join('·'),opt=g.stops.every(s=>s.opt);
 const html=photo&&big?`<div class="tm-pin-photo${opt?' opt':''}" style="--c:${d.color}"><img src="${C.photo(photo)}" alt=""><b>${nums}</b></div>`
  :`<div class="tm-pin-dot${opt?' opt':''}" style="--c:${d.color}">${nums}</div>`;
 const sz=photo&&big?[64,64]:[26+Math.max(0,nums.length-2)*6,26];
 const m=L.marker(g.ll,{icon:L.divIcon({className:'tm-pin',html,iconSize:sz}),title:g.stops.map(s=>s.name).join(' / '),riseOnHover:true,zIndexOffset:photo?500:0});
 m.on('click',()=>showStop(d.di,g.stops[0].i));
 return m;
}
function endOf(d){const m=d.stops.filter(s=>s.ll&&!s.opt);return m[m.length-1]||null;}
function legs(d){
 const out=[];let prev=C.carryOver&&d.di>0?endOf(days[d.di-1]):null,step=0;
 const startFrom=prev;
 d.stops.forEach(s=>{
  if(!s.ll)return;
  if(prev&&(Math.abs(prev.ll[0]-s.ll[0])>4e-4||Math.abs(prev.ll[1]-s.ll[1])>4e-4)){
   const leg=LEGS[s.name]||{};step++;
   out.push({a:prev.ll,b:s.ll,opt:s.opt,label:leg.label,ferry:leg.mode==='ferry',n:step});
  }
  if(!s.opt)prev=s;
 });
 out.start=startFrom&&out.length&&out[0].a===startFrom.ll?startFrom:null;
 return out;
}
let current=-1;
let dayPins=[];const pinLayer=L.layerGroup().addTo(map);
/* All-days view: one photo per day. Pins that would overlap are pushed aside, with a thin leader back to the spot. */
function placeDayPins(){
 pinLayer.clearLayers();const placed=[],S=92;
 const tries=[[0,0],[S,0],[-S,0],[0,-S],[0,S],[S,-S],[-S,-S],[S,S],[-S,S],[2*S,0],[-2*S,0],[0,-2*S]];
 dayPins.forEach(p=>{
  const pt=map.latLngToContainerPoint(p.ll);
  const off=tries.find(([dx,dy])=>placed.every(q=>Math.abs(q.x-(pt.x+dx))>=S-4||Math.abs(q.y-(pt.y+dy))>=S-4))||[0,0];
  const at=L.point(pt.x+off[0],pt.y+off[1]);placed.push(at);
  if(off[0]||off[1])pinLayer.addLayer(L.polyline([p.ll,map.containerPointToLatLng(at)],{color:p.d.color,weight:2,opacity:.9,interactive:false}));
  const m=L.marker(map.containerPointToLatLng(at),{icon:L.divIcon({className:'tm-pin',iconSize:[84,84],html:`<div class="tm-day-pin" style="--c:${p.d.color}">${p.photo?`<img src="${C.photo(p.photo)}" alt="">`:''}<b>${esc(p.d.tab)}</b></div>`}),title:p.d.day+' '+p.d.date,riseOnHover:true,zIndexOffset:1000-p.d.di});
  m.on('click',()=>select(p.d.di));pinLayer.addLayer(m);
 });
}
let fitting=false;map.on('zoomend',()=>{if(!fitting)draw(current,false);});
function draw(sel,fit=true){
 layer.clearLayers();pinLayer.clearLayers();dayPins=[];
 const shown=days.filter(d=>sel<0||sel===d.di);
 if(fit){const bounds=[];shown.forEach(d=>{const ls=legs(d);if(sel>=0&&ls.start)bounds.push(ls.start.ll);groups(d).forEach(g=>bounds.push(g.ll));});
  if(bounds.length){fitting=true;map.fitBounds(L.latLngBounds(bounds).pad(sel<0?.12:.22),{maxZoom:15,animate:false});fitting=false;}}
 shown.forEach(d=>{
  const ls=legs(d);
  if(sel>=0&&ls.start)layer.addLayer(L.circleMarker(ls.start.ll,{radius:7,color:d.color,weight:3,fillColor:'#fff',fillOpacity:1}).bindTooltip('Start: '+ls.start.name.replace(/,.*$/,''),{direction:'top'}));
  /* A label only where the leg is long enough on screen to carry it; zoom in for the rest. */
  ls.forEach(l=>{const px=map.latLngToContainerPoint(l.a).distanceTo(map.latLngToContainerPoint(l.b));
   const a=arrow(l.a,l.b,d.color,{dash:l.opt?'2 8':(l.ferry?'10 8':null),weight:sel<0?3:4.5,label:sel>=0&&px>=170?l.label:null,bend:l.opt?.28:.16});if(a)layer.addLayer(a);});
  const gs=groups(d);
  if(sel<0){
   const g=gs.find(g=>g.stops.some(s=>s.ids.includes(d.cover)))||gs.find(g=>g.stops.some(s=>s.ids.length))||gs[0];
   gs.forEach(x=>layer.addLayer(L.circleMarker(x.ll,{radius:4,color:'#fff',weight:2,fillColor:d.color,fillOpacity:1,interactive:false})));
   if(g)dayPins.push({d,ll:g.ll,photo:d.cover||g.stops.flatMap(s=>s.ids)[0]});
  }else gs.forEach(g=>layer.addLayer(pin(g,d,true)));
 });
 if(sel<0)placeDayPins();
}

/* ---------- Cards ---------- */
const card=(d,s)=>{
 const main=s.ids[0],more=s.ids.slice(1);
 const price=s.price||(s.cost!=null?`About $${s.cost}${s.costNote?' · '+s.costNote:''}`:'');
 return `<article class="tm-card${s.opt?' opt':''}" id="s-${d.id}-${s.i}" style="--c:${d.color}">
  ${main?`<button type="button" class="tm-photo" data-photo="${main}"><img src="${C.photo(main)}" alt="${esc(C.alt(main))}" loading="lazy"><span>${esc(C.caption(main)||s.name)}</span></button>`:''}
  <div class="tm-card-body">
   <p class="tm-when"><b class="tm-num">${s.n}</b>${esc(s.time||'')}${s.status?`<em class="tm-status s-${(s.status||'').toLowerCase().replace(/[^a-z]+/g,'-')}">${esc(s.status)}</em>`:''}</p>
   <h3>${esc(s.name)}</h3>
   <p>${esc(s.text||s.teaser||'')}</p>
   ${s.note?`<p class="tm-note">${esc(s.note)}</p>`:''}
   ${price?`<p class="tm-price">${esc(price)}</p>`:''}
   ${more.length?`<div class="tm-more">${more.map(id=>`<button type="button" data-photo="${id}"><img src="${C.photo(id)}" alt="${esc(C.alt(id))}" loading="lazy"></button>`).join('')}</div>`:''}
   <p class="tm-links">${s.ll?`<button type="button" data-fly="${d.di}:${s.i}">Show on map</button>`:''}${s.map?`<a href="${gmaps(s.map)}" target="_blank" rel="noopener">Google Maps ↗</a>`:''}${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.link||'Details')} ↗</a>`:''}</p>
  </div></article>`;
};
const dayBlock=d=>`<section class="tm-day" id="d-${d.id}" style="--c:${d.color}">
 <header><p class="tm-kicker"><i></i>${esc(d.day)} ${esc(d.date)}</p><h2>${esc(d.title)}</h2><p>${esc(d.line)}</p></header>
 ${d.stops.map(s=>card(d,s)).join('')}
 ${d.extra.length?`<div class="tm-extra"><p>More from ${esc(d.day)}</p><div>${d.extra.map(id=>`<button type="button" data-photo="${id}"><img src="${C.photo(id)}" alt="${esc(C.alt(id))}" loading="lazy"><span>${esc(C.caption(id))}</span></button>`).join('')}</div></div>`:''}
</section>`;
function renderList(sel){$('#tm-list').innerHTML=(sel<0?days:[days[sel]]).map(dayBlock).join('');}

function select(sel,opts={}){
 current=sel;
 document.querySelectorAll('#tm-days button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.d)===sel)));
 draw(sel);renderList(sel);
 if(!opts.keepScroll){const l=$('#tm-list');l.scrollTop=0;if(matchMedia('(max-width: 899px)').matches&&opts.scroll)document.getElementById('tm-days').scrollIntoView({behavior:'smooth'});}
 try{history.replaceState(null,'',sel<0?location.pathname:'#'+days[sel].id);}catch{}
}
function showStop(di,i){
 if(current!==di&&current!==-1)select(di);else if(current===-1)select(di);
 const el=document.getElementById(`s-${days[di].id}-${i}`);if(!el)return;
 el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');
}

/* ---------- Lightbox ---------- */
const box=$('#tm-box');
function openPhoto(id){box.querySelector('img').src=C.photo(id);box.querySelector('img').alt=C.alt(id);box.querySelector('figcaption').innerHTML=`${esc(C.caption(id))}<small>${C.credit(id)}</small>`;box.showModal();}
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-close]'))box.close();});

document.addEventListener('click',e=>{
 const d=e.target.closest('#tm-days [data-d]');if(d){select(Number(d.dataset.d),{scroll:true});return;}
 const p=e.target.closest('[data-photo]');if(p){openPhoto(p.dataset.photo);return;}
 const f=e.target.closest('[data-fly]');if(f){const [di,i]=f.dataset.fly.split(':').map(Number);const s=days[di].stops[i];
  if(matchMedia('(max-width: 899px)').matches)document.getElementById('tm-map').scrollIntoView({behavior:'smooth'});
  map.flyTo(s.ll,Math.max(map.getZoom(),C.trip==='ny'?15:13),{duration:.8});}
});
const start=days.findIndex(d=>'#'+d.id===location.hash);
select(start);
addEventListener('resize',()=>map.invalidateSize());
})();
