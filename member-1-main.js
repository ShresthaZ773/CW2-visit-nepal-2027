

 
(function(){
'use strict';
 
const jq = window.jQuery;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const main = $('#main');
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dest = id => NE.DESTINATIONS.find(d => d.id === id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => n.toLocaleString('en-GB');
const CATS = { heritage:'Heritage', culture:'Culture', nature:'Nature', wildlife:'Wildlife', adventure:'Adventure', food:'Food' };
const ICON = {
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.3 4.5 7 4.5c2 0 3.4 1 5 2.8 1.6-1.8 3-2.8 5-2.8 3.7 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>',
 save:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
 eye:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
};
const JOURNEYS = [
 ['Everest Base Camp','12–14 days on foot','everest','The classic Khumbu trek. Fly to Lukla, climb through Sherpa villages and monasteries, and stand beneath the highest mountain on Earth, 8,849 m.'],
 ['Annapurna Circuit','10–14 days on foot','annapurna','A loop around the Annapurna massif that crosses Thorong La at 5,416 m. Rice terraces give way to high desert along the way.'],
 ['Langtang Valley','7–9 days on foot','langtang','The closest big trek to Kathmandu: Tamang villages, yak pastures and glaciers below Langtang Lirung.'],
 ['Upper Mustang','8–10 days · May–Oct','mustang','A rain-shadow kingdom of red cliffs, sky caves and the walled town of Lo Manthang. A restricted-area permit is required, booked through a registered agency.'],
 ['Chitwan & Bardia','2–4 days each · Oct–Mar','chitwan','Jeep, walking and canoe safaris through grassland and sal forest, home to one-horned rhinos and Bengal tigers.'],
 ['Pokhara adventure base','2–5 days · year-round','pokhara','Paragliding from Sarangkot, kayaking on Phewa, and white-water rafting on the Seti and Kali Gandaki nearby.']
];

 
function toast(msg, link){
  const t = $('#toast'); t.innerHTML = esc(msg) + (link ? ' <a href="'+link[1]+'">'+esc(link[0])+'</a>' : '');
  jq(t).addClass('on'); clearTimeout(toast.t); toast.t = setTimeout(() => jq(t).removeClass('on'), 4200);
}
const ph = (item, cls) => '<div class="ph '+(cls||'')+'" data-photo="'+esc(item.q)+'" data-id="'+esc(item.id)+'" data-alt="'+esc(item.n||item.title)+'" role="img" aria-label="'+esc(item.n||item.title)+'"></div>';
const favBtn = (type, id, name) => '<button class="icon-btn fav" data-fav="'+type+':'+id+'" aria-pressed="false" aria-label="Favourite '+esc(name)+'" title="Favourite">'+ICON.heart+'</button>';
const saveBtn = (id, name, label) => '<button class="btn ghost sm" data-save="'+id+'" aria-pressed="false" aria-label="Save '+esc(name)+'">'+ICON.save+'<span>'+(label||'Save')+'</span></button>';
const head = (eyebrow, title, lede, photo) => '<header class="page-head'+(photo?' has-photo':'')+'">'+(photo?'<div class="ph hero-ph" data-photo="'+esc(photo.q)+'" data-id="'+esc(photo.id)+'" aria-hidden="true"></div>':'')+'<div class="wrap"><span class="eyebrow">'+eyebrow+'</span><h1>'+title+'</h1>'+(lede?'<p class="lede">'+lede+'</p>':'')+'</div></header>';
const detailURL = (type,id) => '#/detail/'+encodeURIComponent(id)+'?type='+encodeURIComponent(type);
const titleLink = (type,it) => '<a class="card-title-link" href="'+detailURL(type,it.id)+'">'+esc(it.n||it.title)+'</a>';
 
function cardPreview(it,type){
  const history=ORIGINS[it.id], facts=CULTURE_GUIDE[it.id];
  const labels=type==='food'?['Speciality','Ingredients','Celebrations','Language']:['Speciality','Local food','Celebrations','Language'];
  const rows=facts?facts.map((f,i)=>'<dt>'+labels[i]+'</dt><dd>'+esc(f)+'</dd>').join(''):'';
  return '<details class="card-preview"><summary><span class="preview-label">Quick details</span><span class="preview-chevron" aria-hidden="true"></span></summary><div class="preview-content">'+(history?'<h4>How it began</h4><p>'+esc(history)+'</p>':'')+(rows?'<dl>'+rows+'</dl>':'')+'<a class="more" href="'+detailURL(type,it.id)+'"><span aria-hidden="true">▶</span> Read &amp; Watch →</a></div></details>';
}
const card = (it, type, meta, body, extra) => '<article class="card reveal linked-card" data-detail="'+detailURL(type,it.id)+'"><a class="card-photo-link" href="'+detailURL(type,it.id)+'" tabindex="-1" aria-hidden="true">'+ph(it)+'</a><div class="card-b"><div class="card-top"><span class="eyebrow">'+meta+'</span>'+favBtn(type, it.id, it.n)+'</div><h3>'+titleLink(type,it)+'</h3><p>'+body+'</p><a class="more card-cta" href="'+detailURL(type,it.id)+'"><span aria-hidden="true">▶</span> Read &amp; Watch <span aria-hidden="true">→</span></a>'+(extra||'')+cardPreview(it,type)+'</div></article>';

async function syncMarks(root){
  const u = NE.auth.user(); root = root || document;
  const favs = u ? await NE.db.favorites.list() : [], saved = u ? await NE.db.saved.list() : [];
  const F = new Set(favs.map(f => f.itemType+':'+f.itemId)), S = new Set(saved.map(s => s.destId));
  $$('[data-fav]', root).forEach(b => b.setAttribute('aria-pressed', F.has(b.dataset.fav)));
  $$('[data-save]', root).forEach(b => { const on = S.has(b.dataset.save); b.setAttribute('aria-pressed', on); const l = $('span', b); if (l) l.textContent = on ? 'Saved' : 'Save'; });
}
function needLogin(what){ toast('Log in to ' + what + '.', ['Log in', '#/login?next=' + encodeURIComponent(location.hash.slice(1))]); }

 
jq(document).on('click.neShared', async e => {
  const linked=e.target.closest('[data-detail],.dest-tile,.related-card,.fest-mini'); const imageLink=e.target.closest('.card-photo-link,.dest-card,.related-link'); if(linked && !e.target.closest('a,button,input,select,textarea,video,iframe,label,details,summary')){const preview=linked.querySelector('.card-preview');if(preview){e.preventDefault();preview.open=!preview.open;return;}if(linked.dataset.detail)location.hash=linked.dataset.detail;return;}
  if(e.target.closest('.scroll-cue')) { e.preventDefault(); document.getElementById('pillars')?.scrollIntoView({behavior:reduce?'auto':'smooth'}); return; }
  const f = e.target.closest('[data-fav]'), s = e.target.closest('[data-save]');
  if (f) { if (!NE.auth.user()) return needLogin('save favourites'); const [t, id] = f.dataset.fav.split(':'); const on = await NE.db.favorites.toggle(t, id); f.setAttribute('aria-pressed', on); toast(on ? 'Added to favourites' : 'Removed from favourites'); }
  if (s) { if (!NE.auth.user()) return needLogin('save destinations'); const on = await NE.db.saved.toggle(s.dataset.save); await syncMarks(); toast(on ? 'Saved to your destinations' : 'Removed from saved', on ? ['View', '#/dashboard/saved'] : null); }
});

const revealIO = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { threshold: .12 }) : null;
function after(root){ root.querySelectorAll('.card-preview').forEach(d=>{if(d.dataset.toggleBound)return;d.dataset.toggleBound='1';const sync=()=>{const card=d.closest('article');card?.classList.toggle('card-selected',d.open);const label=d.querySelector('.preview-label');if(label)label.textContent=d.open?'Hide quick details':'Quick details';};d.addEventListener('toggle',()=>{sync();if(d.open&&!reduce)d.querySelector('.preview-content')?.animate([{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});});sync();}); NE.api.hydratePhotos(root); NE.guide?.paint(root); syncMarks(root); $$('.reveal', root).forEach(el => revealIO ? revealIO.observe(el) : el.classList.add('in')); }

function upcomingFestivals(n){
  const m = new Date().getMonth() + 1, order = k => (k - m + 12) % 12;
  return NE.FESTIVALS.map(f => ({ f, k: Math.min(...f.m.map(order)) })).sort((a,b) => a.k - b.k).slice(0, n).map(x => x.f);
}
function monthsBetween(a, b){
  if (!a) return []; const s = new Date(a), e = new Date(b || a), out = new Set(); const d = new Date(s.getFullYear(), s.getMonth(), 1);
  while (d <= e && out.size < 12) { out.add(d.getMonth() + 1); d.setMonth(d.getMonth() + 1); } return Array.from(out);
}
const festivalsIn = months => NE.FESTIVALS.filter(f => f.m.some(x => months.includes(x)));

 
const V = {};

V[''] = { title: 'Nepal Explorer', render(){
  const up = upcomingFestivals(4);
  return '<section class="hero"><div class="ph hero-ph" data-photo="Himalaya prayer flags Nepal sunrise" data-id="hero" aria-hidden="true"></div><div class="hero-in wrap">'
   + '<span class="eyebrow">Discover Nepal</span><h1>Eight of the world’s fourteen highest peaks. Thousands of years of living culture.</h1>'
   + '<p class="lede">Explore heritage cities, festivals, food and wildlife on a 3D globe. Then plan the trip and keep it in your own travel journal.</p>'
   + '<div class="cta"><a class="btn" href="#/discover">Explore Nepal ▶</a><a class="btn ghost" href="#/explore">Open satellite map</a><a class="btn ghost" href="#/plan">Plan a trip</a></div></div>'
   + '<a class="scroll-cue" href="#pillars" aria-label="Scroll to content">Scroll</a></section>'
   + '<section class="wrap sect" id="pillars"><div class="sect-h"><span class="eyebrow">Ways into Nepal</span><h2>Culture first, mountains always</h2></div><div class="pillars">'
   + [['heritage','UNESCO heritage','Four World Heritage inscriptions, from Kathmandu’s Durbar Squares to Lumbini.',NE.UNESCO[0]],
      ['festivals','Festivals','A lunar calendar of jatras, lights, colour and masked dances.',NE.FESTIVALS[1]],
      ['food','Traditional food','Dal bhat, momo, samay baji and the Thakali kitchen.',NE.FOODS[2]],
      ['communities','Ethnic communities','More than 140 castes and ethnic groups, each with its own festivals and food.',NE.COMMUNITIES[0]],
      ['adventure','Wildlife & adventure','Rhinos in Chitwan, tigers in Bardia, trails to Everest Base Camp.',dest('chitwan')]]
     .map(p => '<a class="pillar reveal" href="#/'+p[0]+'">'+ph(p[3])+'<div><h3>'+p[1]+'</h3><p>'+p[2]+'</p><span class="more">Discover →</span></div></a>').join('')
   + '</div></section>'
   + '<section class="band"><div class="wrap"><div class="sect-h"><span class="eyebrow">Coming up</span><h2>Festivals in the next few months</h2></div><div class="fest-strip">'
   + up.map(f => '<article class="fest-mini glass reveal"><a class="festival-title" href="'+detailURL('festival',f.id)+'"><span class="when">'+f.when+'</span><h3>'+f.n+'</h3><p>'+f.where+'</p></a>'+cardPreview(f,'festival')+'</article>').join('')
   + '</div><p class="note">Festival dates follow the lunar calendar and move each year. Check them before you book flights.</p></div></section>'
   + '<section class="wrap sect"><div class="sect-h row"><div><span class="eyebrow">Destinations</span><h2>Where to go</h2></div><a class="btn ghost" href="#/explore">See all on the globe</a></div><div class="grid g3">'
   + NE.DESTINATIONS.map(d => '<article class="dest-tile card reveal"><a class="dest-card" href="'+detailURL('destination',d.id)+'">'+ph(d)+'<div class="dest-b"><span class="eyebrow">'+esc(d.r)+'</span><h3>'+d.n+'</h3></div></a>'+cardPreview(d,'destination')+'</article>').join('')
   + '</div></section>'
   + '<section class="band"><div class="wrap stat-row">' + NE.STATS.facts.map(f => '<div class="stat reveal"><b>'+f[0]+'</b><span>'+f[1]+'</span></div>').join('') + '<div class="stat reveal"><b>'+(NE.STATS.arrivals.at(-1)[1]/1e6).toFixed(2)+' m</b><span>Visitors in '+NE.STATS.arrivals.at(-1)[0]+'</span></div></div><div class="wrap"><a class="more" href="#/stats">Tourism statistics →</a></div></section>'
   + '<section class="wrap sect cta-final glass reveal"><h2>Keep your Nepal in one place</h2><p>Save destinations, plan trips day by day, and write a travel journal you can share.</p><div class="cta">'+(NE.auth.user()?'<a class="btn" href="#/dashboard">Open your dashboard</a>':'<a class="btn" href="#/signup">Create a free account</a><a class="btn ghost" href="#/login">Log in</a>')+'</div></section>';
}};


 
const cultureViews = NE.installCulture({V,$,$$,esc,main,MONTHS,JOURNEYS,dest,head,ph,card,detailURL,titleLink,favBtn,saveBtn,cardPreview,after,hotelLinks:(...args)=>mapViews.hotelLinks(...args)});
const {DETAIL_GROUPS,VIDEOS,ORIGINS,CULTURE_GUIDE,getDetail,videoSection,bindVideo,setupVideoPlayers}=cultureViews;
const mapViews = NE.installMaps({V,$,$$,esc,dest,CATS,ph,titleLink,detailURL,saveBtn,favBtn,ICON,videoSection,bindVideo,setupVideoPlayers,syncMarks,head,needLogin,toast,monthsBetween,festivalsIn,reduce,after});
function lineChart(rows){
  const W = 720, H = 300, L = 64, R = 24, T = 28, B = 40, max = 1.3e6;
  const x = i => L + i * (W - L - R) / (rows.length - 1), y = v => T + (1 - v / max) * (H - T - B);
  const pts = rows.map((r,i) => x(i)+','+y(r[1])).join(' ');
  const ticks = [0, 4e5, 8e5, 1.2e6];
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="International tourist arrivals in Nepal, '+rows[0][0]+' to '+rows.at(-1)[0]+'"><defs><linearGradient id="ar" x2="0" y2="1"><stop offset="0" stop-color="#f4c36b" stop-opacity=".35"/><stop offset="1" stop-color="#f4c36b" stop-opacity="0"/></linearGradient></defs>'
   + ticks.map(t => '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(t)+'" y2="'+y(t)+'" class="grid"/><text x="'+(L-10)+'" y="'+(y(t)+4)+'" text-anchor="end" class="ax">'+(t/1e6).toFixed(1)+' m</text>').join('')
   + '<polygon points="'+x(0)+','+y(0)+' '+pts+' '+x(rows.length-1)+','+y(0)+'" fill="url(#ar)"/><polyline points="'+pts+'" fill="none" stroke="#f4c36b" stroke-width="2.5"/>'
   + rows.map((r,i) => '<circle cx="'+x(i)+'" cy="'+y(r[1])+'" r="4" fill="#0b0f1a" stroke="#f4c36b" stroke-width="2"><title>'+r[0]+': '+fmt(r[1])+'</title></circle><text x="'+x(i)+'" y="'+(H-14)+'" text-anchor="middle" class="ax">'+r[0]+'</text><text x="'+x(i)+'" y="'+(y(r[1])-12)+'" text-anchor="middle" class="val">'+(r[1]/1e6).toFixed(2)+'</text>').join('')
   + '<text x="'+x(2)+'" y="'+(y(230085)+34)+'" text-anchor="middle" class="note-t">COVID-19</text></svg>';
}
function barChart(rows){
  const W = 720, rowH = 30, L = 130, R = 90, H = rows.length * rowH + 10, max = rows[0][1];
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Top source markets for Nepal in 2025">'
   + rows.map((r,i) => { const w = (W - L - R) * r[1] / max, yy = 6 + i * rowH; return '<text x="'+(L-12)+'" y="'+(yy+16)+'" text-anchor="end" class="ax">'+r[0]+'</text><rect x="'+L+'" y="'+yy+'" width="'+w+'" height="20" rx="4" fill="'+(i===0?'#c8102e':'#f4c36b')+'" fill-opacity="'+(i===0?1:.75)+'"/><text x="'+(L+w+8)+'" y="'+(yy+15)+'" class="val">'+fmt(r[1])+'</text>'; }).join('') + '</svg>';
}
V.stats = { title: 'Tourism statistics', render(){
  const a = NE.STATS.arrivals, last = a.at(-1), peak = a.find(r => r[0] === 2019);
  return head('Data', 'Tourism statistics', 'Arrivals reached '+fmt(last[1])+' in '+last[0]+', '+Math.round(last[1]/peak[1]*1000)/10+'% of the 2019 record of '+fmt(peak[1])+'.')
   + '<section class="wrap sect"><div class="stat-row">'+NE.STATS.facts.map(f => '<div class="stat glass"><b>'+f[0]+'</b><span>'+f[1]+'</span></div>').join('')+'</div>'
   + '<figure class="chart glass reveal"><figcaption><h2>International arrivals by year</h2><p>Millions of foreign visitors. Arrivals fell more than 80% in 2020 and took until 2025 to come close to the 2019 record.</p></figcaption>'+lineChart(a)+'</figure>'
   + '<figure class="chart glass reveal"><figcaption><h2>Top source markets, 2025</h2><p>India sends about a quarter of all visitors, followed by the United States.</p></figcaption>'+barChart(NE.STATS.markets2025)+'</figure>'
   + '<p class="note">Source: '+NE.STATS.source+'. 2022 is the revised NTB figure; first reports gave 614,148. Update js/data.js each January.</p></section>';
}};

V['404'] = { title: 'Not found', render: () => '<section class="wrap sect"><h1>Page not found</h1><p><a class="btn" href="#/">Back to home</a></p></section>' };

 
let currentView = null;

 
const railGlyph={home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z M9 3v15M15 6v15"/>',message:'<path d="M3 4h18v13H9l-6 4Z M7 9h10M7 13h7"/>',projects:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12h18"/>',team:'<circle cx="9" cy="8" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5v2"/>',premium:'<path d="m3 8 4-5h10l4 5-9 13Z M3 8h18M7 3l5 18 5-18"/>',billing:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',campaign:'<path d="m3 9 10-2 7-4v18l-7-4-10-2Z M6 16l2 5h4l-2-5"/>',analytics:'<path d="M3 3v18h18M7 16l4-6 4 3 6-8"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/>',logout:'<path d="M11 4H4v16h7M9 12h13m-5-5 5 5-5 5"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',toggle:'<path d="M4 4v16M8 12h12m-5-5 5 5-5 5"/>'};
Object.assign(railGlyph,{"mountain": "<path d=\"m2 19 7-12 4 6 3-5 6 11Z M6 12l3 2 3-2\"/>", "temple": "<path d=\"m2 9 10-6 10 6H2ZM4 20h16M6 10v7m6-7v7m6-7v7M3 17h18\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5Z\"/>", "festival": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 3v4m10-4v4M3 10h18m-14 5h2m3 0h2m3 0h1\"/>", "food": "<path d=\"M4 3v6a3 3 0 0 0 6 0V3M7 3v18M20 3c-4 1-5 5-5 9h5m0-9v18\"/>", "shirt": "<path d=\"m8 4-5 3 2 5 3-1v10h8V11l3 1 2-5-5-3a4 4 0 0 1-8 0Z\"/>", "wildlife": "<path d=\"M12 20c-4 0-6-2-6-4s3-5 6-5 6 3 6 5-2 4-6 4Z\"/><ellipse cx=\"4\" cy=\"10\" rx=\"2\" ry=\"3\"/><ellipse cx=\"9\" cy=\"6\" rx=\"2\" ry=\"3\"/><ellipse cx=\"15\" cy=\"6\" rx=\"2\" ry=\"3\"/><ellipse cx=\"20\" cy=\"10\" rx=\"2\" ry=\"3\"/>", "book": "<path d=\"M12 5v15M3 4h4c2 0 4 1 5 3 1-2 3-3 5-3h4v15h-4c-2 0-4 1-5 2-1-1-3-2-5-2H3Z\"/>", "bookmark": "<path d=\"M6 3h12v18l-6-4-6 4Z\"/>", "moon": "<path d=\"M20 15a8 8 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>", "chevron": "<path d=\"m9 6 6 6-6 6\"/>"});
const railIcon=n=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+railGlyph[n]+'</svg>';
const railGroups=[['Discover',[['home','Home','#/'],['map','Interactive map','#/explore'],['mountain','Destinations','#/destinations'],['temple','UNESCO heritage','#/heritage'],['compass','Explore Nepal','#/discover']]],['Living culture',[['festival','Festivals','#/festivals'],['food','Traditional foods','#/food'],['team','Ethnic communities','#/communities'],['shirt','Traditional clothing','#/clothing'],['wildlife','Wildlife & adventure','#/adventure'],['book','Travel stories','#/stories']]],['Travel essentials',[['map','Stays & routes','#/tourist-guide'],['billing','Currency converter','#/currency'],['compass','International flights','#/flights'],['book','Travel information','#/travel-info']]],['Your journey',[['home','My dashboard','#/dashboard/overview'],['projects','Plan a trip','#/plan'],['bookmark','Saved places','#/dashboard/saved'],['projects','My trips','#/dashboard/trips'],['book','Travel journal','#/dashboard/journal'],['analytics','Tourism statistics','#/stats']]]];
const brandMark='<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#a20e2c"/><circle cx="34" cy="12" r="5" fill="#e8ba75"/><path d="M5 34 18 12 27 25 33 18 43 34Z" fill="#fff6e7"/><path d="m13 21 5-9 6 9-6-3z" fill="#e8ba75"/><path d="M9 38h30" stroke="#e8ba75" stroke-width="2" stroke-linecap="round"/></svg>';

const {closeShutters,openShutters}=NE.installAccounts({V,$,$$,esc,main,ICON,brandMark,reduce,toast,dest,ph,favBtn,saveBtn,festivalsIn,monthsBetween,upcomingFestivals,after,parse});
const railLink=([i,n,h])=>'<a href="'+h+'" title="'+n+'" aria-label="'+n+'">'+'<span class="rail-icon">'+railIcon(i)+'</span><span class="rail-label">'+n+'</span><span class="rail-arrow" aria-hidden="true">'+railIcon('chevron')+'</span></a>';
const rail=document.createElement('aside');rail.hidden=true;rail.className='ne-rail';rail.setAttribute('aria-label','Nepal Explorer navigation');rail.innerHTML='<div class="rail-brand-row"><a class="rail-brand" href="#/" aria-label="Nepal Explorer home">'+brandMark+'<span class="rail-label"><strong>NEPAL</strong><b>EXPLORER</b><small>Discover the Himalayas</small></span></a><button class="rail-toggle" aria-label="Toggle sidebar" aria-expanded="false">'+railIcon('toggle')+'</button></div><div class="rail-person"><span class="rail-avatar" aria-hidden="true">N<i></i></span><span class="rail-label"><strong id="rail-name">Traveller</strong><small>Traveller account</small></span></div><nav aria-label="Explore Nepal sections">'+railGroups.map(([label,links])=>'<section class="rail-group"><h2 class="rail-label">'+label+'</h2>'+links.map(railLink).join('')+'</section>').join('')+'</nav><div class="rail-bottom"><button id="rail-theme" type="button" title="Switch theme" aria-label="Switch theme">'+railIcon('moon')+'<span class="rail-label">Appearance</span></button>'+railLink(['settings','Account settings','#/dashboard/profile'])+'<button id="rail-logout" title="Sign out" aria-label="Sign out">'+railIcon('logout')+'<span class="rail-label">Sign out</span></button></div>';
rail.id='site-sidebar';document.body.append(rail);
const mobileNav=document.createElement('nav');mobileNav.className='mobile-nav';mobileNav.hidden=true;mobileNav.setAttribute('aria-label','Mobile navigation');
mobileNav.innerHTML=[['home','Home','#/'],['map','Map','#/explore'],['mountain','Places','#/destinations'],['team','Culture','#/communities'],['food','Food','#/food'],['shirt','Dress','#/clothing']].map(([i,n,h])=>'<a href="'+h+'">'+railIcon(i)+'<span>'+n+'</span></a>').join('')+'<button type="button" id="mobile-browse" aria-expanded="false" aria-controls="site-sidebar">'+railIcon('compass')+'<span>Browse</span></button><a href="#/dashboard/overview">'+railIcon('team')+'<span>Account</span></a>';
document.body.append(mobileNav);const mobileBrowse=mobileNav.querySelector('#mobile-browse');
const dockAccount=mobileNav.querySelector('a:last-child');
const accountLinks=document.createElement('div');accountLinks.className='rail-auth-links';accountLinks.innerHTML='<a class="btn sm" href="#/login">Sign in</a><a class="btn ghost sm" href="#/signup">Sign up</a>';rail.querySelector('.rail-bottom').prepend(accountLinks);
const headerSidebar=$('#headerSidebar');
const railMedia=matchMedia('(min-width: 1100px)');let railPreference=null;try{railPreference=localStorage.getItem('ne:rail34');}catch(e){}
function railExpanded(open,remember=false){rail.classList.toggle('expanded',open);document.body.classList.remove('rail-wide');const b=rail.querySelector('.rail-toggle');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Collapse sidebar':'Expand sidebar');mobileBrowse.setAttribute('aria-expanded',String(open));jq(headerSidebar).attr({'aria-expanded':String(open),title:open?'Collapse sidebar':'Open sidebar'});if(remember&&railMedia.matches){railPreference=open?'open':'closed';try{localStorage.setItem('ne:rail34',railPreference);}catch(e){}}}
function defaultRail(){railExpanded(false);}railMedia.addEventListener('change',defaultRail);defaultRail();
jq(headerSidebar).on('click.neHeaderSidebar',()=>railExpanded(!jq(rail).hasClass('expanded'),true));
jq(rail).on('click.neRail','.rail-toggle',()=>railExpanded(!jq(rail).hasClass('expanded'),true));
rail.querySelector('#rail-theme').onclick=()=>document.getElementById('themeToggle').click();
rail.querySelector('#rail-logout').onclick=async()=>{railExpanded(false);await NE.auth.logout();location.hash='#/login';};
rail.addEventListener('click',e=>{if(e.target.closest('a'))railExpanded(false);});
jq(mobileBrowse).on('click.neBrowse',()=>railExpanded(!jq(rail).hasClass('expanded')));mobileNav.addEventListener('click',e=>{if(e.target.closest('a'))railExpanded(false);});document.addEventListener('pointerdown',e=>{if(!rail.contains(e.target)&&!mobileNav.contains(e.target)&&!headerSidebar.contains(e.target))railExpanded(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&rail.classList.contains('expanded')){railExpanded(false);mobileBrowse.focus();}});
function updateRail(r){const u=V[r.name]?.guestOnly?null:NE.auth.user(),wasHidden=rail.hidden;rail.hidden=!u;mobileNav.hidden=!u;jq(headerSidebar).prop('hidden',true);document.body.classList.toggle('has-rail',!!u);if(!u){document.body.classList.remove('rail-wide');return;}if(wasHidden)defaultRail();document.body.classList.remove('rail-wide');rail.querySelector('.rail-avatar').firstChild.textContent=(u.name||'N').charAt(0).toUpperCase();rail.querySelector('#rail-name').textContent=u.name||'Traveller';rail.querySelector('.rail-person small').textContent=u.provider==='guest'?'Guest session':'Your travel account';const detailRoutes={destination:'destinations',unesco:'heritage',festival:'festivals',food:'food',community:'communities',clothing:'clothing',story:'stories'};let active=r.name==='detail'?detailRoutes[r.params.get('type')]:r.name;const path=active==='dashboard'?'#/dashboard/'+(r.arg||'overview'):'#/'+(active||'');rail.querySelectorAll('nav a,.rail-bottom a').forEach(a=>{const exact=a.getAttribute('href')===path;a.toggleAttribute('aria-current',exact);if(exact)a.setAttribute('aria-current','page');});mobileNav.querySelectorAll('a').forEach(a=>{const h=a.getAttribute('href');const exact=h===path||(active==='dashboard'&&h==='#/dashboard/overview');a.toggleAttribute('aria-current',exact);if(exact)a.setAttribute('aria-current','page');});mobileBrowse.classList.toggle('section-active',!mobileNav.querySelector('a[aria-current]'));}
const oldHome=V[''];
const homeCounts=async()=>{const a=await Promise.all([NE.db.saved.list(),NE.db.trips.list(),NE.db.favorites.list()].map(p=>Promise.resolve(p).catch(()=>[])));return a.map(x=>Array.isArray(x)?x.length:0);};
function countMarkup(v){return v.some(Boolean)?v.map((n,i)=>'<article class="ne-panel ne-kpi"><span>'+['Saved destinations','Planned trips','Favourite places'][i]+'</span><strong>'+n+'</strong></article>').join(''):'<div class="home-starter"><h3>Your journey starts here</h3><p>Save a destination or start a trip to build your personal collection.</p><a href="#/destinations">Destinations</a> · <a href="#/festivals">Festivals</a></div>';}
async function refreshHomeCounts(){const el=$('#homeCounts');if(el){const v=await homeCounts();if(el.isConnected)el.innerHTML=countMarkup(v);}}
addEventListener('storage',refreshHomeCounts);addEventListener('ne:state',refreshHomeCounts);
V['']={title:'Nepal Explorer',render:async()=>{const u=NE.auth.user();const date=new Intl.DateTimeFormat('en-GB',{dateStyle:'full',timeZone:'Asia/Kathmandu'}).format(new Date());return '<section class="home-primary"><div class="wrap"><p class="eyebrow">'+esc(date)+' · Nepal Time</p><p class="home-greeting">Namaste, '+esc(u?.provider==='guest'?'Guest':(u?.name||'Guest').split(' ')[0])+' 🙏</p><h1>Every journey begins with Namaste.</h1><p class="home-subtitle">Discover Nepal’s living heritage and Himalayan landscapes. Find your next destination and plan a memorable trip.</p><form id="ne-find" class="home-search"><label class="sr" for="ne-search">Search Nepal</label><input id="ne-search" placeholder="Find a place or culture" autocomplete="off"><button class="btn" type="submit">Search</button></form><div id="ne-results" hidden></div><div class="acts home-acts"><a class="btn" href="#/explore">Open satellite map</a><a class="btn ghost" href="#/plan">Plan a trip</a></div>'+((u?.provider==='guest'||!u)?'<div class="acts home-acts" style="margin-top:1rem"><a class="btn ghost" href="#/login">Sign in</a><a class="btn ghost" href="#/signup">Create account</a></div>':'')+'</div></section><section class="wrap sect home-summary"><h2>Your travel dashboard</h2><div id="homeCounts" class="home-grid" aria-live="polite">'+countMarkup(await homeCounts())+'</div><a class="more" href="#/dashboard">Open personal dashboard →</a><div class="tg-shortcuts"><a href="#/tourist-guide">Stays &amp; routes</a><a href="#/currency">Currency converter</a><a href="#/flights">International flights</a><a href="#/travel-info">Travel information</a></div></section><section class="band home-stat"><div class="wrap home-grid">'+NE.STATS.facts.map(f=>'<div class="stat"><b>'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>').join('')+'<div class="stat"><b>'+(NE.STATS.arrivals.at(-1)[1]/1e6).toFixed(2)+'M</b><span>Visitors in '+NE.STATS.arrivals.at(-1)[0]+'</span></div><a href="#/stats">Tourism statistics →</a></div></section><section class="wrap sect"><div class="sect-h row"><h2>Destinations</h2><a href="#/destinations">View all</a></div><div class="grid g3">'+NE.DESTINATIONS.map(d=>card(d,'destination',esc(d.r),esc(d.see.slice(0,2).join(' · ')))).join('')+'</div></section><section class="wrap sect"><h2>Festivals</h2><div class="grid g3">'+NE.FESTIVALS.map(f=>card(f,'festival',esc(f.when),esc(f.where))).join('')+'</div></section><section class="wrap sect"><h2>Living culture</h2><div class="acts"><a class="btn ghost" href="#/communities">Communities</a><a class="btn ghost" href="#/food">Traditional food</a><a class="btn ghost" href="#/clothing">Traditional clothing</a></div></section>';},mount(){const form=$('#ne-find'),input=$('#ne-search'),out=$('#ne-results');form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim().toLowerCase();const results=q?Object.entries(DETAIL_GROUPS).flatMap(([type,g])=>g[2].filter(x=>(x.n||x.title||'').toLowerCase().includes(q)).map(x=>[type,x])):[];out.hidden=false;out.innerHTML='<strong>Search results</strong>'+ (results.length?results.map(([type,x])=>'<a href="#/detail/'+encodeURIComponent(x.id)+'?type='+type+'">'+esc(x.n||x.title)+'</a>').join(''):'<p>No matching pages. Try Pokhara or Chhetri.</p>');});}};

V['tourist-guide']={title:'Stays & routes',render:r=>NE.guide.touristMarkup(r),mount:r=>NE.guide.mountTourist(r,main)};
V.currency={title:'Currency converter',render:()=>'<section class="wrap sect tg-guide"><h1>Currency converter</h1>'+NE.guide.currencyMarkup()+'</section>',mount:()=>NE.guide.mountCurrency(main)};
V.flights={title:'International flights',render:()=>NE.guide.flightsMarkup(),mount:()=>NE.guide.mountFlights(main)};
V['travel-info']={title:'Travel information',render:()=>NE.guide.infoMarkup(),mount:()=>NE.guide.mountCurrency(main)};
const historyBar=$('#journeyHistory'), backBtn=$('#journeyBack'), forwardBtn=$('#journeyForward');
let journeyEntries=[],journeyIndex=-1,journeyPending=null,journeyDirection=0,routing=false,reroute=false;
function historyControls(){const active=!!NE.auth.user();historyBar.hidden=!active;backBtn.disabled=!active||journeyIndex<=0||journeyPending!==null;forwardBtn.disabled=!active||journeyIndex>=journeyEntries.length-1||journeyPending!==null;}
function trackJourney(){if(!NE.auth.user()){journeyEntries=[];journeyIndex=-1;journeyPending=null;historyControls();return;}const hash=location.hash||'#/';if(journeyPending!==null){journeyIndex=journeyPending;journeyPending=null;journeyEntries[journeyIndex]=hash;}else if(journeyEntries[journeyIndex]!==hash){journeyEntries.splice(journeyIndex+1);journeyEntries.push(hash);journeyIndex=journeyEntries.length-1;}historyControls();}
function moveJourney(direction){const target=journeyIndex+direction;if(!NE.auth.user()||journeyPending!==null||target<0||target>=journeyEntries.length)return;journeyPending=target;journeyDirection=direction;historyControls();location.hash=journeyEntries[target];}
backBtn.addEventListener('click',()=>moveJourney(-1));forwardBtn.addEventListener('click',()=>moveJourney(1));
addEventListener('ne:map-selection',()=>{if(!routing&&journeyPending===null&&currentView==='explore')trackJourney();});
function parse(){
  let h = location.hash.replace(/^#/, '');
  const legacy = { map: '/explore', journeys: '/adventure', 'visit-2027': '/festivals', plan: '/plan' };  
  if (legacy[h]) h = legacy[h];
  h = h.replace(/^\//, ''); const [path, query] = h.split('?'); const parts = path.split('/');
  return { name: parts[0] || '', arg: parts[1] ? decodeURIComponent(parts[1]) : '', params: new URLSearchParams(query || '') };
}
function mountSliders(root,r){
 const allowed=['','destinations','communities','food','clothing'];if(!allowed.includes(r.name))return;
 const grids=[...root.querySelectorAll('.grid.g3, .culture-grid')].filter(g=>g.children.length>1 && [...g.children].every(c=>c.matches('article')) && (r.name!==''||g.querySelector('[data-detail*="type=destination"]')));
 grids.forEach((track,index)=>{
  const frame=document.createElement('section');frame.className='ne-slider';frame.setAttribute('aria-label','Browse '+(r.name||'destinations'));track.before(frame);
  const controls=document.createElement('div');controls.className='ne-slider-controls';controls.innerHTML='<span class="ne-slide-count" aria-live="polite"></span><div><button type="button" class="ne-prev" aria-label="Previous cards">←</button><button type="button" class="ne-next" aria-label="Next cards">→</button></div>';
  frame.append(controls,track);track.classList.add('ne-slide-track');track.tabIndex=0;track.setAttribute('aria-label','Scrollable cards');
  const prev=controls.querySelector('.ne-prev'),next=controls.querySelector('.ne-next'),count=controls.querySelector('.ne-slide-count');
  const cards=()=>[...track.children].filter(c=>!c.hidden);
  const limit=()=>Math.max(0,track.scrollWidth-track.clientWidth);
  const points=()=>{const c=cards();return c.map(x=>Math.min(limit(),Math.max(0,x.offsetLeft-(c[0]?.offsetLeft||0))));};
  let animation=0,target=null,start=null,dragged=false,suppressUntil=0,wheelTimer=0;
  function stop(){cancelAnimationFrame(animation);animation=0;target=null;track.classList.remove('animating');}
  function sync(){const p=points(),n=p.length;let at=0;for(let i=1;i<n;i++)if(Math.abs(p[i]-track.scrollLeft)<Math.abs(p[at]-track.scrollLeft))at=i;count.textContent=n?`${at+1} / ${n}`:'No matching cards';prev.disabled=track.scrollLeft<2&&target===null;next.disabled=track.scrollLeft>=limit()-2&&target===null;}
  function nearestPoint(x){const p=points();return !p.length?0:p.reduce((a,b)=>Math.abs(a-x)<Math.abs(b-x)?a:b);}
  function go(x){x=Math.min(limit(),Math.max(0,x));stop();const from=track.scrollLeft;if(reduce||Math.abs(x-from)<2){track.scrollLeft=x;sync();return;}target=x;track.classList.add('animating');const t0=performance.now(),duration=Math.min(520,Math.max(220,Math.abs(x-from)*.55));function tick(t){if(!track.isConnected){stop();return;}const k=Math.min(1,(t-t0)/duration);const eased=1-Math.pow(1-k,4);track.scrollLeft=from+(x-from)*eased;if(k<1)animation=requestAnimationFrame(tick);else{track.scrollLeft=x;stop();sync();}}animation=requestAnimationFrame(tick);}
  function move(dir){const x=target??track.scrollLeft,p=[...new Set(points())];go(dir>0?(p.find(v=>v>x+3)??limit()):([...p].reverse().find(v=>v<x-3)??0));}
  function snapAfterInput(){clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{if(track.classList.contains('dragging'))return;go(nearestPoint(track.scrollLeft));},130);}
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);track.addEventListener('scroll',sync,{passive:true});track.addEventListener('keydown',e=>{if(e.target===track&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}});
  const observer=new MutationObserver(records=>{if(records.some(m=>m.target.parentElement===track)){stop();track.scrollLeft=0;sync();}});observer.observe(track,{subtree:true,attributes:true,attributeFilter:['hidden']});
  track.addEventListener('pointerdown',e=>{stop();dragged=false;if((e.pointerType==='mouse'&&e.button!==0)||e.target.closest('button,input,summary,select,textarea,a'))return;start={x:e.clientX,left:track.scrollLeft,id:e.pointerId};});
  track.addEventListener('pointermove',e=>{if(!start)return;if(dragged||Math.abs(e.clientX-start.x)>6){if(!dragged){dragged=true;track.setPointerCapture(e.pointerId);track.classList.add('dragging');}e.preventDefault();track.scrollLeft=start.left+start.x-e.clientX;}});
  function end(){if(!start)return;start=null;track.classList.remove('dragging');if(dragged){suppressUntil=performance.now()+350;track.dataset.suppressUntil=String(suppressUntil);go(nearestPoint(track.scrollLeft));}dragged=false;}
  track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);track.addEventListener('lostpointercapture',end);track.addEventListener('pointerleave',()=>{if(!dragged)start=null;});
  track.addEventListener('wheel',e=>{const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!delta)return;stop();if(limit()<=0)return;if(!e.ctrlKey&&((delta>0&&track.scrollLeft<limit()-1)||(delta<0&&track.scrollLeft>1))){e.preventDefault();const amount=delta*(e.deltaMode===1?16:e.deltaMode===2?track.clientWidth:1);track.scrollTo({left:track.scrollLeft+amount,behavior:'instant'});snapAfterInput();}},{passive:false});
  track.addEventListener('dragstart',e=>e.preventDefault());track.addEventListener('click',e=>{if(performance.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();}},true);requestAnimationFrame(sync);
  if('ResizeObserver' in window){const ro=new ResizeObserver(sync);ro.observe(track);const cleanup=new MutationObserver(()=>{if(!track.isConnected){ro.disconnect();observer.disconnect();cleanup.disconnect();stop();}});cleanup.observe(root,{childList:true});}
 });
}
async function route(){
 if(routing){reroute=true;return;}routing=true;try{
  const r = parse(); let v = V[r.name] || V['404'];
  const user=NE.auth.user(); const isGuest=!!user && user.provider==='guest'; const loggedIn=!!user && !isGuest;document.body.dataset.locked=v.guestOnly?'true':'false';
  if(!user){journeyEntries=[];journeyIndex=-1;journeyPending=null;historyControls();}
  if(!user && !v.guestOnly){const requested=location.hash.slice(1);location.replace('#/login'+(requested&&requested!=='/'?'?next='+encodeURIComponent(requested):''));return;}
  if(v.guestOnly && loggedIn){location.replace('#/');return;}
  if (r.name === 'explore' && currentView === 'explore' && $('#detail')) { if (r.arg && r.arg !== mapViews.curDest) mapViews.selectDest(r.arg); trackJourney();journeyDirection=0;return; }
  if (currentView === 'explore' && mapViews.stage && mapViews.stage.parentNode) mapViews.stage.remove();  
  const swap = async () => {
    main.innerHTML = await v.render(r); currentView = r.name;
    document.title = (r.name==='detail' ? (getDetail(r)?.n || getDetail(r)?.title || v.title) : v.title) + ' · Nepal Explorer';
    document.body.dataset.view = r.name || 'home';
    if (v.mount) v.mount(r); after(main); mountSliders(main,r); setupVideoPlayers(main); updateRail(r); trackJourney();
  };
  if (['login','signup'].includes(currentView) && ['login','signup'].includes(r.name) && !reduce) {await closeShutters($('.auth-frame'));await swap();const fresh=$('.auth-frame');if(fresh){fresh.classList.add('shutter-instant','shutter-closed');void fresh.offsetWidth;fresh.classList.remove('shutter-instant');await openShutters(fresh);}} else if(journeyDirection && !reduce){const direction=journeyDirection;await swap();main.animate([{opacity:0,transform:'translateX('+(direction*22)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,easing:'cubic-bezier(.2,.7,.3,1)'});} else if (document.startViewTransition && !reduce) { const vt = document.startViewTransition(swap); vt.ready.catch(() => {}); vt.finished.catch(() => {}); await vt.updateCallbackDone.catch(() => {}); } else await swap();
  journeyDirection=0; railExpanded(false); scrollTo(0, 0);
  const h1 = $('h1', main); if (h1 && route.ran) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  route.ran = true;
  }catch(e){journeyPending=null;journeyDirection=0;historyControls();console.error(e);toast('Could not open this page. Try again.');}finally{routing=false;if(reroute){reroute=false;queueMicrotask(route);}}
}
addEventListener('hashchange', route);
main.addEventListener('click', e => {
  const a=e.target.closest('a[href^="#/detail/"]');
  const slider=e.target.closest('.ne-slide-track');if(slider&&(slider.classList.contains('dragging')||Number(slider.dataset.suppressUntil)>performance.now())){e.preventDefault();e.stopPropagation();return;}
  if(!a || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); e.stopPropagation();
  const target=a.getAttribute('href');
  if(location.hash===target) route(); else location.hash=target;
}, true);

 
function renderAuthSlot(u){
  const guest = !!u && u.provider==='guest';
  accountLinks.hidden=!!u&&!guest;dockAccount.href=guest||!u?'#/login':'#/dashboard/overview';dockAccount.querySelector('span').textContent=guest||!u?'Sign in':'Account';
  $('#authSlot').innerHTML = (u && !guest)
    ? '<a class="btn sm" href="#/dashboard"><span class="av" aria-hidden="true">'+esc(u.name.slice(0,1).toUpperCase())+'</span>Dashboard</a>'
    : '<a class="btn ghost sm" href="#/login">Sign in</a><a class="btn sm" href="#/signup">Sign up</a>';
}
const themeBtn=$('#themeToggle');
function applyTheme(value){document.documentElement.dataset.theme=value;jq(themeBtn).attr({'aria-pressed':String(value==='dark'),title:value==='dark'?'Switch to light mode':'Switch to dark mode'}).text(value==='dark'?'☀ Light':'☾ Dark');try{localStorage.setItem('ne:theme',value);}catch(e){}}
let savedTheme='light';try{if(localStorage.getItem('ne:theme')==='dark')savedTheme='dark';}catch{}applyTheme(savedTheme);jq(themeBtn).on('click.neTheme',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$('.skip').onclick = e => { e.preventDefault(); main.focus(); };
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 30), { passive: true });

 
(async function boot(){
  const first = !sessionStorage.getItem('ne:seen'); sessionStorage.setItem('ne:seen', '1');
  const pre = $('#pre'), D = !first || reduce ? 0 : 1400, t0 = performance.now();
  await NE.auth.restore();
  if(!NE.auth.user() && (!location.hash || !/^#\/(login|signup|forgot)(?:[/?]|$)/.test(location.hash))) await NE.auth.guest();
  NE.auth.onChange(u => { renderAuthSlot(u); if (route.ran) { const v = V[parse().name]; if (!u && !v?.guestOnly) {document.body.dataset.locked='true';route();} else {syncMarks();NE.guide.paint();} } });
  await route();
  NE.guide.refreshRates();setInterval(()=>{if(!document.hidden&&NE.auth.user())NE.guide.refreshRates();},3600000);
  if (!D) { pre.remove(); return; }
  (function tick(t){ const k = Math.min(1, (t - t0) / D); $('#cnt').textContent = String(Math.round(k*100)).padStart(3, '0'); $('#bar').style.width = k*100 + '%';
    if (k < 1) requestAnimationFrame(tick); else { pre.classList.add('done'); setTimeout(() => pre.remove(), 800); } })(t0);
})();
})();


