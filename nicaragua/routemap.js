/* The route page map: real coastline and lakes (route-geo.js), drawn without a mapping library.
   The Sunday airport-to-León line follows mapped roads. Every other transfer is a straight, schematic line, not a road route.
   Tap a day to light up that day's legs. */
const ROUTE_POINTS={leon:[-86.87897,12.43541],negro:[-86.702,12.506],airport:[-86.1682,12.1415],granada:[-85.956,11.93],sanjorge:[-85.783,11.452],moyo:[-85.7022,11.52123],ome:[-85.585,11.488]};
const ROUTE_DAYS=[
 {k:'SUN 13 / NIGHT 1 · LEÓN',title:'Find your feet.',desc:'Land at 08:40. Drive north to León, meet the group and drop the bag.',note:'Hostel night 1 of 2 · bed still to book',photo:'leonpark',caption:'León / Parque Central',day:'sun',routes:['arrival'],places:['airport','leon']},
 {k:'MON 14 / NIGHT 2 · LEÓN',title:'Slide down a volcano.',desc:'Cerro Negro boarding with the group, then back to León to recover.',note:'Hostel night 2 of 2 · tour still to confirm',photo:'boarding',caption:'Cerro Negro',day:'mon',routes:['cerro'],places:['leon','negro']},
 {k:'TUE 15 / NIGHT 3 · OMETEPE',title:'The long way round.',desc:'Shuttle to San Jorge, the ferry across the lake, then on to Santa Cruz.',note:'The big travel day · nothing booked yet',photo:'ferry',caption:'The ferry to Ometepe',day:'tue',routes:['toSanJorge','ferry','island'],places:['leon','sanjorge','ome']},
 {k:'WED 16 / NIGHT 4 · OMETEPE',title:'Wet Wednesday.',desc:'One nature morning, then the pool party at Raindance from 3pm.',note:'Kayak, waterfall or springs: still to choose',photo:'sunset',caption:'Concepción at sunset',day:'wed',routes:[],places:['ome']},
 {k:'THU 17 / NIGHT 5 · GRANADA',title:'Back across the lake.',desc:'Ferry to San Jorge, shuttle to Granada, one last night on your own.',note:'The group leaves today · bed still to book',photo:'calzada_day',caption:'La Calzada, Granada',day:'thu',routes:['island','ferry','toGranada'],places:['ome','sanjorge','granada']},
 {k:'FRI 18 / HOMEWARD',title:'One last walk.',desc:'A short morning in Granada, a shuttle to the airport, then fly at 15:40.',note:'JFK arrival 00:10 Saturday · flight booked',photo:null,day:'fri',routes:['toAirport'],places:['granada','airport']}
];
const ROUTE_OVERVIEW={k:'13–18 DEC / YOUR THREE BASES',title:'City. Island. Colonial town.',desc:'León for two nights, Ometepe for two around Wet Wednesday, then one night in Granada.',note:'5 paid nights · only the flights are booked',photo:'fields',caption:'Ometepe'};

function routeMap(root){
 const P=ROUTE_POINTS,G=ROUTE_GEO,NS='http://www.w3.org/2000/svg';
 const svg=root.querySelector('.nr-map'),wrap=root.querySelector('.nr-map-wrap');
 const detail=root.querySelector('.nr-detail'),pic=root.querySelector('.nr-photo'),flight=root.querySelector('.nr-flight'),openDay=root.querySelector('.nr-open-day');
 const line=c=>({type:'LineString',coordinates:c});
 const ROUTES=[
  {id:'arrival',g:G.route_airport_leon},
  {id:'cerro',g:line([P.leon,P.negro]),camp:true},
  {id:'toSanJorge',g:line([P.leon,[-86.56,12.27],[-86.27,12.13],[-86.1,11.98],[-86.04,11.76],[-85.88,11.5],P.sanjorge])},
  {id:'ferry',g:line([P.sanjorge,P.moyo]),camp:true},
  {id:'island',g:line([P.moyo,[-85.66,11.5],P.ome])},
  {id:'toGranada',g:line([P.sanjorge,[-85.88,11.5],[-86.04,11.76],P.granada])},
  {id:'toAirport',g:line([P.granada,[-86.095,11.974],P.airport])}];
 let selected=-1,routeEls=[],rings=[],labels=[],drawn='';
 const el=(tag,attrs={},parent)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);(parent||svg).appendChild(n);return n;};
 const text=(parent,x,y,cls,str,anchor='start')=>{const t=el('text',{x,y,class:cls,'text-anchor':anchor},parent);t.textContent=str;return t;};
 /* Mercator, fitted to the box. */
 function projection(w,h){
  const R=Math.PI/180,m=([lon,lat])=>[lon*R,Math.log(Math.tan(Math.PI/4+lat*R/2))];
  const a=m([-87.02,11.4]),b=m([-85.42,12.6]),pad=[14,40];
  const k=Math.min((w-2*pad[0])/(b[0]-a[0]),(h-2*pad[1])/(b[1]-a[1]));
  const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;
  return p=>{const q=m(p);return [w/2+(q[0]-cx)*k,h/2-(q[1]-cy)*k];};
 }
 function pathOf(geom,pr){
  const ring=(pts,close)=>pts.map((p,i)=>{const [x,y]=pr(p);return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);}).join('')+(close?'Z':'');
  switch(geom.type){
   case 'FeatureCollection':return geom.features.map(f=>pathOf(f.geometry,pr)).join('');
   case 'Feature':return pathOf(geom.geometry,pr);
   case 'LineString':return ring(geom.coordinates,false);
   case 'MultiLineString':return geom.coordinates.map(c=>ring(c,false)).join('');
   case 'Polygon':return geom.coordinates.map(c=>ring(c,true)).join('');
   case 'MultiPolygon':return geom.coordinates.map(p=>p.map(c=>ring(c,true)).join('')).join('');
   default:return '';}
 }
 function draw(){
  const w=Math.round(svg.clientWidth),h=Math.round(svg.clientHeight);if(!w||!h||drawn===w+'x'+h)return;drawn=w+'x'+h;
  svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.replaceChildren();routeEls=[];rings=[];labels=[];
  const pr=projection(w,h);
  let grid='';for(let lon=-87;lon<=-85.5;lon+=.25)grid+=pathOf(line([[lon,11.4],[lon,12.6]]),pr);for(let lat=11.5;lat<=12.6;lat+=.25)grid+=pathOf(line([[-87.02,lat],[-85.42,lat]]),pr);
  el('path',{d:grid,class:'nr-grid'});
  el('path',{d:pathOf(G.land,pr),class:'nr-land'});
  el('path',{d:pathOf(G.lakes,pr),class:'nr-lake'});
  el('path',{d:pathOf(G.roads,pr),class:'nr-road'});
  const tracks=el('g');
  ROUTES.forEach(r=>{const d=pathOf(r.g,pr);el('path',{d,class:'nr-route-under',opacity:r.camp?.65:.8},tracks);routeEls.push({...r,el:el('path',{d,class:'nr-route'+(r.camp?' nr-camp-route':'')},tracks)});});
  const wl=(lon,lat,lines)=>{const q=pr([lon,lat]);const t=el('text',{x:q[0],y:q[1],class:'nr-water-label','text-anchor':'middle'});lines.forEach((s,i)=>{const sp=el('tspan',i?{x:q[0],dy:15}:{x:q[0]},t);sp.textContent=s;});};
  wl(-86.37,12.3,['Lake','Managua']);wl(-85.57,11.8,['Lake','Nicaragua']);
  const marks=el('g');
  const mark=(id,num,fill)=>{const [x,y]=pr(P[id]);const g=el('g',{transform:`translate(${x} ${y})`},marks);rings.push({id,el:el('circle',{r:19,class:'nr-active-ring'},g)});el('circle',{r:num?12:5,fill,stroke:'var(--paper)','stroke-width':2.7},g);if(num)text(g,0,0,'nr-pin-number',num,'middle');return [x,y];};
  const leon=mark('leon','1','var(--forest)'),ome=mark('ome','2','var(--red)'),granada=mark('granada','3','var(--forest)'),airport=mark('airport',null,'var(--ink)'),sj=mark('sanjorge',null,'var(--blue)');
  const neg=pr(P.negro);el('circle',{cx:neg[0],cy:neg[1],r:3.4,class:'nr-mini'},marks);
  const label=(id,x,y,lines,anchor='start',leader)=>{const g=el('g');if(leader){const [px,py]=pr(P[id]);el('path',{d:`M${px} ${py}L${leader[0]} ${leader[1]}L${x+(anchor==='end'?-3:3)} ${y+3}`,class:'nr-leader'},g);}text(g,x,y,'nr-callout',lines[0],anchor);lines.slice(1).forEach((s,i)=>text(g,x,y+15+i*14,'nr-label-note',s,anchor));labels.push({id,el:g});};
  label('leon',leon[0]-6,leon[1]-24,['LEÓN','Sun + Mon'],'start');
  text(null,neg[0]+8,neg[1]+18,'nr-label-note','Cerro Negro');
  label('ome',ome[0]+6,ome[1]-24,['OMETEPE','Tue + Wed'],'end');
  label('granada',granada[0]+18,granada[1]-8,['GRANADA','Thu'],'start');
  label('airport',airport[0]-14,airport[1]+4,['MGA AIRPORT','Arrive Sun · leave Fri'],'end');
  label('sanjorge',sj[0]-18,sj[1]+30,['SAN JORGE','ferry'],'end');
  const pc=pr([-86.9,11.65]);text(null,pc[0],pc[1],'nr-water-label','Pacific Ocean','middle');
  const km=Math.abs(pr([-87,12.2])[0]-pr([-87+20/(111.32*Math.cos(12.2*Math.PI/180)),12.2])[0]);
  el('path',{d:`M12 ${h-22}v5h${km}v-5`,fill:'none',stroke:'#386350','stroke-width':1.3});
  text(null,12,h-28,'nr-subtle','20 km');text(null,12+km+10,h-17,'nr-subtle','↑ N');
  select(selected);
 }
 function select(day){
  selected=day;
  root.querySelectorAll('.nr-day').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.mapDay)===day)));
  const a=day<0?ROUTE_OVERVIEW:ROUTE_DAYS[day];
  detail.querySelector('.nr-detail-kicker').textContent=a.k;detail.querySelector('.nr-detail-title').textContent=a.title;
  detail.querySelector('.nr-detail-desc').textContent=a.desc;detail.querySelector('.nr-detail-note').textContent=a.note;
  pic.hidden=!a.photo;flight.hidden=!!a.photo;
  if(a.photo){const img=pic.querySelector('img');delete img.dataset.failed;delete img.dataset.fellBack;img.classList.remove('img-failed');pic.querySelector('.img-missing')?.remove();
   img.dataset.id=a.photo;if(isRemote(a.photo))img.referrerPolicy='no-referrer';else img.removeAttribute('referrerpolicy');img.src=imgSrc(a.photo);img.alt=PHOTOS[a.photo].alt;
   pic.dataset.photo=a.photo;pic.dataset.caption=PHOTOS[a.photo].caption;pic.querySelector('.nr-figcaption').textContent=a.caption;pic.setAttribute('aria-label','Enlarge photo: '+PHOTOS[a.photo].alt);}
  openDay.hidden=day<0;if(day>=0){openDay.dataset.day=a.day;openDay.textContent=`Open ${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'][day]} ›`;}
  const active=day<0?[]:a.routes;
  routeEls.forEach(x=>{x.el.setAttribute('opacity',day<0?.95:(active.includes(x.id)?1:.12));x.el.style.strokeWidth=day>=0&&active.includes(x.id)?3.6:(x.camp?2:2.5);});
  rings.forEach(x=>x.el.classList.toggle('active',day>=0&&a.places.includes(x.id)));
  labels.forEach(x=>x.el.setAttribute('opacity',day<0||a.places.includes(x.id)?1:.5));
  root.querySelector('.nr-map-desc').textContent=(day<0?'Overview of all six days. North is up.':a.k+'. '+a.desc)+' The Sunday airport line follows mapped roads; the other transfers are schematic lines, and dotted lines are ferries and excursions.';
 }
 root.addEventListener('click',e=>{const b=e.target.closest('[data-map-day]');if(b){e.stopPropagation();select(Number(b.dataset.mapDay));}});
 new ResizeObserver(draw).observe(wrap);select(-1);draw();
}
