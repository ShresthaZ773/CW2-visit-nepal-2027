window.NE_CONFIG = {
  CESIUM_ION_TOKEN: '',       
  CESIUM_VERSION: '1.120',    
  GOOGLE_MAPS_KEY: '',        
  OPENWEATHER_KEY: '',        
  UNSPLASH_ACCESS_KEY: '',    
  PEXELS_KEY: '',             
  YOUTUBE_KEY: '',            
   
   
  BACKEND: 'local',
   
  FIREBASE_CONFIG: null,

   
   
  LOCAL_IMAGES: {
  "dhikri": "images/dhikri.jpg",
  "chatamari": "images/chatamari.jpg",
  "ghandruk": "images/ghandruk.jpg",
  "ilam": "images/ilam.jpg",
  "tansen": "images/tansen.jpg",
  "hero": "images/hero.jpg",
  "chhetri": "images/chhetri.jpg",
  "auth": "images/auth.jpg",
  "kathmandu": "images/kathmandu.jpg",
  "patan": "images/patan.jpg",
  "bhaktapur": "images/bhaktapur.jpg",
  "everest": "images/everest.jpg",
  "pokhara": "images/pokhara.jpg",
  "annapurna": "images/annapurna.jpg",
  "mustang": "images/mustang.jpg",
  "muktinath": "images/muktinath.jpg",
  "langtang": "images/langtang.jpg",
  "chitwan": "images/chitwan.jpg",
  "bardia": "images/bardia.jpg",
  "lumbini": "images/lumbini.jpg",
  "janakpur": "images/janakpur.jpg",
  "rara": "images/rara.jpg",
  "bandipur": "images/bandipur.jpg",
  "u-kv": "images/u-kv.jpg",
  "u-sag": "images/u-sag.jpg",
  "u-chi": "images/u-chi.jpg",
  "u-lum": "images/u-lum.jpg",
  "dashain": "images/dashain.jpg",
  "tihar": "images/tihar.jpg",
  "holi": "images/holi.jpg",
  "indra": "images/indra.jpg",
  "bisket": "images/bisket.jpg",
  "losar": "images/losar.jpg",
  "buddha": "images/buddha.jpg",
  "teej": "images/teej.jpg",
  "chhath": "images/chhath.jpg",
  "mani": "images/mani.jpg",
  "tiji": "images/tiji.jpg",
  "shivaratri": "images/shivaratri.jpg",
  "dalbhat": "images/dalbhat.jpg",
  "momo": "images/momo.jpg",
  "samaybaji": "images/samaybaji.jpg",
  "yomari": "images/yomari.jpg",
  "selroti": "images/selroti.jpg",
  "thakali": "images/thakali.jpg",
  "thakali-people": "images/thakali-people.jpg",
  "dhindo": "images/dhindo.jpg",
  "jujudhau": "images/jujudhau.jpg",
  "thukpa": "images/thukpa.jpg",
  "chiya": "images/chiya.jpg",
  "newar": "images/newar.jpg",
  "sherpa": "images/sherpa.jpg",
  "gurung": "images/gurung.jpg",
  "magar": "images/magar.jpg",
  "tharu": "images/tharu.jpg",
  "tamang": "images/tamang.jpg",
  "rai": "images/rai.jpg",
  "limbu": "images/limbu.jpg",
  "maithil": "images/maithil.jpg",
  "daura": "images/daura.jpg",
  "gunyu": "images/gunyu.jpg",
  "haku": "images/haku.jpg",
  "bakkhu": "images/bakkhu.jpg",
  "dhaka": "images/dhaka.jpg",
  "tharudress": "images/tharudress.jpg",
  "ed-1": "images/ed-1.jpg",
  "ed-2": "images/ed-2.jpg",
  "ed-3": "images/ed-3.jpg"
}
};

;





(function(){
const C = window.NE_CONFIG || {};
const CK = 'ne:cache:';
const DAY = 864e5;
const cacheGet = k => { try { const v = JSON.parse(localStorage.getItem(CK+k)); return v && v.t > Date.now() - DAY ? v.d : null; } catch(e){ return null; } };
const cacheSet = (k,d) => { try { localStorage.setItem(CK+k, JSON.stringify({ t: Date.now(), d })); } catch(e){} };
const inflight = {};

async function cached(key, fn){
  const hit = cacheGet(key); if (hit !== null) return hit;
  if (inflight[key]) return inflight[key];
  inflight[key] = fn().then(d => { if (d) cacheSet(key, d); delete inflight[key]; return d; }).catch(() => { delete inflight[key]; return null; });
  return inflight[key];
}

const loaded = {};
function loadScript(src){
  if (!loaded[src]) loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.async = true; const timer=setTimeout(()=>{s.remove();delete loaded[src];rej(new Error('Timed out loading '+src));},12000);s.onload=()=>{clearTimeout(timer);res();}; s.onerror=()=>{clearTimeout(timer);delete loaded[src];rej(new Error('Failed to load '+src));}; document.head.appendChild(s); });
  return loaded[src];
}
function loadCSS(href){ if (document.querySelector('link[href="'+href+'"]')) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); }

 
async function photo(query, id){
  const local = id && (C.LOCAL_IMAGES || {})[id]; if (local) return { url: local, credit: '', link: '' };
  if (!query) return null;
  if (C.UNSPLASH_ACCESS_KEY) return cached('un:'+query, async () => {
    const r = await fetch('https://api.unsplash.com/search/photos?per_page=1&orientation=landscape&content_filter=high&query=' + encodeURIComponent(query), { headers: { Authorization: 'Client-ID ' + C.UNSPLASH_ACCESS_KEY, 'Accept-Version': 'v1' } });
    if (!r.ok) return null; const j = await r.json(); const p = j.results && j.results[0]; if (!p) return null;
     
    return { url: p.urls.regular, thumb: p.urls.small, credit: p.user.name, link: p.user.links.html + '?utm_source=nepal_explorer&utm_medium=referral', source: 'Unsplash', alt: p.alt_description || query };
  });
  if (C.PEXELS_KEY) return cached('px:'+query, async () => {
    const r = await fetch('https://api.pexels.com/v1/search?per_page=1&orientation=landscape&query=' + encodeURIComponent(query), { headers: { Authorization: C.PEXELS_KEY } });
    if (!r.ok) return null; const j = await r.json(); const p = j.photos && j.photos[0]; if (!p) return null;
    return { url: p.src.large2x, thumb: p.src.medium, credit: p.photographer, link: p.photographer_url, source: 'Pexels', alt: p.alt || query };
  });
  return null;
}

const destinationPhotos = {};
 
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fill(e.target); } }), { rootMargin: '300px' }) : null;
async function fill(el){
  const local = (C.LOCAL_IMAGES || {})[el.dataset.id];
  const load = (url, alt) => new Promise(resolve => { const img = new Image(); img.alt = alt || ''; img.decoding = 'async'; img.onload = () => { el.prepend(img); el.classList.add('has-img'); resolve(true); }; img.onerror = () => resolve(false); img.src = url; });
  if (local && await load(local, el.dataset.alt)) return;
  const p = destinationPhotos[el.dataset.id] || await photo(el.dataset.photo, null);
  if (p && await load(p.url, el.dataset.alt || p.alt)) { if(p.credit){ const c=document.createElement(el.closest('a')?'span':'a'); c.className='credit'; c.href=p.link; c.target='_blank'; c.rel='noopener noreferrer'; c.textContent='Photo: '+p.credit+' / '+p.source; el.appendChild(c); } return; }
  el.classList.add('photo-missing');
  if (!el.classList.contains('hero-ph') && !el.classList.contains('thumb')) { const s=document.createElement('span'); s.className='photo-note'; s.textContent=destinationPhotos[el.dataset.id]?'Destination photograph requires internet':'Photo coming soon'; el.appendChild(s); }

}
function hydratePhotos(root){ (root||document).querySelectorAll('[data-photo]:not([data-hydrated])').forEach(el => { el.dataset.hydrated = '1'; io ? io.observe(el) : fill(el); }); }

 
async function weather(lat, lon){
 return cached('meteo:'+lat+','+lon+':'+Math.floor(Date.now()/3600000), async()=>{
 const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m`); if(!r.ok)return null;
 const {current:w}=await r.json(); const c=w.weather_code;
 return {temp:Math.round(w.temperature_2m),feels:Math.round(w.apparent_temperature),wind:Math.round(w.wind_speed_10m),desc:c===0?'Clear':c<=3?'Cloudy':c<=48?'Fog':c<=67?'Rain or drizzle':c<=77?'Snow':c<=86?'Showers':'Thunderstorms'};
 });
}

 
async function video(query){
  if (!C.YOUTUBE_KEY) return null;
  return cached('yt:'+query, async () => {
    const r = await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&videoEmbeddable=true&safeSearch=strict&q='+encodeURIComponent(query)+'&key='+C.YOUTUBE_KEY);
    if (!r.ok) return null; const j = await r.json(); const v = j.items && j.items[0]; if (!v) return null;
    return { id: v.id.videoId, title: v.snippet.title, channel: v.snippet.channelTitle };
  });
}

 
let gReady = null;
function google(){
  if (!C.GOOGLE_MAPS_KEY) return Promise.reject(new Error('NO_KEY'));
  if (!gReady) gReady = new Promise((res, rej) => {
    window.__neGmaps = () => res(window.google);
    loadScript('https://maps.googleapis.com/maps/api/js?key='+C.GOOGLE_MAPS_KEY+'&v=weekly&loading=async&libraries=places,marker&callback=__neGmaps').catch(rej);
  });
  return gReady;
}
async function nearby(lat, lon, kind, force=false){
 const tag=/hotel/i.test(kind)?'["tourism"~"^(hotel|guest_house|hostel)$"]':/restaurant/i.test(kind)?'["amenity"~"^(restaurant|cafe)$"]':'["tourism"~"^(attraction|museum|viewpoint)$"]';
 const key='osm:'+lat+','+lon+':'+tag; if(force)try{localStorage.removeItem(CK+key);}catch{}
 return cached(key,async()=>{
 const query=`[out:json][timeout:15];nwr${tag}["name"](around:8000,${lat},${lon});out center 100;`;
 const r=await fetch('https://overpass-api.de/api/interpreter?data='+encodeURIComponent(query),{signal:AbortSignal.timeout(20000)}); if(!r.ok)return null;
 const j=await r.json(); return j.elements.map(e=>({name:e.tags.name,lat:e.lat??e.center?.lat,lon:e.lon??e.center?.lon,address:e.tags['addr:street']||'OpenStreetMap listing',fetchedAt:Date.now(),url:'https://www.openstreetmap.org/'+e.type+'/'+e.id})).filter(e=>Number.isFinite(e.lat)&&Number.isFinite(e.lon)).sort((a,b)=>Math.hypot(a.lat-lat,(a.lon-lon)*Math.cos(lat*Math.PI/180))-Math.hypot(b.lat-lat,(b.lon-lon)*Math.cos(lat*Math.PI/180))).slice(0,10);
 });
}

NE.api = { photo, hydratePhotos, weather, video, google, nearby, loadScript, loadCSS, config: C };
})();

;



(function(){
const C = window.NE_CONFIG || {};
const NEPAL = { w: 80.0, s: 26.3, e: 88.3, n: 30.5 };
let globeLoading = false, mapLoading = false, poiLayer = null, poiData = [], googlePOIs=[];
let els, onSelect, viewer = null, gmap = null, lmap = null, markers = {}, current = null, active = 'map', globeFailed = false;

function status(el, msg){ let s = el.querySelector('.map-status'); if (!s) { s = document.createElement('div'); s.className = 'map-status'; el.appendChild(s); } s.textContent = msg; s.hidden = !msg; }

 
async function initGlobe(){
  if (globeFailed) { mode('map'); return; }
  if (viewer || globeLoading) return; globeLoading = true;
  const base = 'https://cesium.com/downloads/cesiumjs/releases/' + (C.CESIUM_VERSION || '1.120') + '/Build/Cesium/';
  status(els.globe, 'Loading 3D globe…');
  try {
    window.CESIUM_BASE_URL = base;
    NE.api.loadCSS(base + 'Widgets/widgets.css');
    await NE.api.loadScript(base + 'Cesium.js');
    const Cs = window.Cesium;
    if (C.CESIUM_ION_TOKEN) Cs.Ion.defaultAccessToken = C.CESIUM_ION_TOKEN;
    const opts = { animation:false, timeline:false, baseLayerPicker:false, geocoder:false, homeButton:false, sceneModePicker:false,
      navigationHelpButton:false, fullscreenButton:false, infoBox:false, selectionIndicator:false, requestRenderMode:true, maximumRenderTimeChange: Infinity };
     
    opts.baseLayer = false;
    if (C.CESIUM_ION_TOKEN) opts.terrain = Cs.Terrain.fromWorldTerrain({ requestVertexNormals: true });
    viewer = new Cs.Viewer(els.globe, opts);
    const sc = viewer.scene;
    sc.globe.baseColor = Cs.Color.fromCssColorString('#376b91');
    const local = await Cs.SingleTileImageryProvider.fromUrl('images/world-map.jpg');
    viewer.imageryLayers.addImageryProvider(local);
    Cs.ArcGisMapServerImageryProvider.fromUrl('https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer').then(provider => {
      const layer = viewer.imageryLayers.addImageryProvider(provider);
      provider.errorEvent.addEventListener(() => { layer.show = false; sc.requestRender(); }); sc.requestRender();
    }).catch(() => {});
    sc.renderError.addEventListener(() => { globeFailed = true; mode('map'); }); sc.globe.enableLighting = false; sc.skyAtmosphere.show = true; sc.fog.enabled = true;
    if (sc.globe.depthTestAgainstTerrain !== undefined) sc.globe.depthTestAgainstTerrain = false;
    viewer.cesiumWidget.creditContainer.classList.add('cesium-credits');

    NE.DESTINATIONS.forEach(d => {
      viewer.entities.add({ id: d.id, name: d.n, position: Cs.Cartesian3.fromDegrees(d.lon, d.lat),
        point: { pixelSize: 11, color: Cs.Color.fromCssColorString('#f4c36b'), outlineColor: Cs.Color.fromCssColorString('#1a0e10'), outlineWidth: 2,
          heightReference: Cs.HeightReference.CLAMP_TO_GROUND, disableDepthTestDistance: Number.POSITIVE_INFINITY },
        label: { text: d.n, font: '600 14px Geist, sans-serif', fillColor: Cs.Color.WHITE, outlineColor: Cs.Color.fromCssColorString('#0b0f1a'), outlineWidth: 4,
          style: Cs.LabelStyle.FILL_AND_OUTLINE, pixelOffset: new Cs.Cartesian2(0, -20), heightReference: Cs.HeightReference.CLAMP_TO_GROUND,
          disableDepthTestDistance: Number.POSITIVE_INFINITY, distanceDisplayCondition: new Cs.DistanceDisplayCondition(0, 2.2e6) }
      });
    });
    new Cs.ScreenSpaceEventHandler(sc.canvas).setInputAction(m => {
      const p = sc.pick(m.position); if (p && p.id && p.id.id) onSelect(p.id.id);
    }, Cs.ScreenSpaceEventType.LEFT_CLICK);

     
    viewer.camera.setView({ destination: Cs.Cartesian3.fromDegrees(84, 20, 2.2e7) });
    status(els.globe, '');
    current ? focusGlobe(current, 3.2) : showAllGlobe(3.2);
  } catch(e) {
    globeFailed = true; status(els.globe, 'The 3D globe could not load (offline, or WebGL unavailable). Switching to the 2D map.');
    if (active === 'globe') mode('map');
  } finally { globeLoading = false; }
}
function focusGlobe(d, dur){
  if (!viewer) return; const Cs = window.Cesium; const e = viewer.entities.getById(d.id);
  const high = d.elev > 2500;
  viewer.flyTo(e, { duration: dur || 2.6, offset: new Cs.HeadingPitchRange(Cs.Math.toRadians(high ? 200 : 0), Cs.Math.toRadians(high ? -18 : -40), high ? 22000 : 9000) });
  viewer.scene.requestRender();
}
function showAllGlobe(dur){
  if (!viewer) return; const Cs = window.Cesium;
  viewer.camera.flyTo({ destination: Cs.Rectangle.fromDegrees(NEPAL.w, NEPAL.s - 1.2, NEPAL.e, NEPAL.n), orientation: { heading: 0, pitch: Cs.Math.toRadians(-70), roll: 0 }, duration: dur || 2 });
}

 
async function initMap(){
  if (gmap || lmap || mapLoading) return; mapLoading = true;
  if (C.GOOGLE_MAPS_KEY) {
    try {
      const g = await NE.api.google();
      const { Map } = await g.maps.importLibrary('maps'); const { AdvancedMarkerElement, PinElement } = await g.maps.importLibrary('marker');
      gmap = new Map(els.map, { center: { lat: 28.2, lng: 84.1 }, zoom: 7, mapId: 'DEMO_MAP_ID', mapTypeId: 'hybrid', streetViewControl: true, fullscreenControl: true, mapTypeControl: true });
      NE.DESTINATIONS.forEach(d => {
        const pin = new PinElement({ background: '#c8102e', borderColor: '#f4c36b', glyphColor: '#fff' });
        const m = new AdvancedMarkerElement({ map: gmap, position: { lat: d.lat, lng: d.lon }, title: d.n, content: pin.element, gmpClickable: true });
        m.addListener('click', () => onSelect(d.id)); markers[d.id] = m;
      });
      drawPOI(); current ? focusMap(current) : showAllMap(); mapLoading = false; return;
    } catch(e) {   }
  }
  status(els.map, 'Loading map…');
  try {
    NE.api.loadCSS('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
    await NE.api.loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');
    const L = window.L;
    lmap = L.map(els.map, { zoomControl: true, attributionControl: true });
    lmap.setView([28.2,84.1],7);
    const street = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' });
    const sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Imagery &copy; Esri' });
    const fallback = L.imageOverlay('images/world-map.jpg', [[-85,-180],[85,180]], {opacity: 0.85, interactive:false, attribution:'Offline overview: Natural Earth'}).addTo(lmap);
    L.control.scale().addTo(lmap);
    const layers = L.control.layers({'Satellite (Esri)':sat,'Street (OpenStreetMap)':street}).addTo(lmap);
    let loadedTiles=0, failedTiles=0;
    const watch = layer => { layer.on('tileload',()=>{if(lmap.hasLayer(layer)){loadedTiles++; status(els.map,'');}}); layer.on('tileerror',()=>{if(!lmap.hasLayer(layer))return; failedTiles++; if(failedTiles>=3 && loadedTiles===0){ if(layer===sat){lmap.removeLayer(sat); failedTiles=0; street.addTo(lmap); status(els.map,'Satellite unavailable · trying street map');}else{status(els.map,'Live tiles unavailable · offline overview and pins remain. Open Google Maps for more detail.');}}});};
    watch(sat);watch(street);lmap.on('baselayerchange',()=>{loadedTiles=0;failedTiles=0;status(els.map,'Loading map tiles…');});sat.addTo(lmap);
    NE.DESTINATIONS.forEach(d => {
      const m = L.circleMarker([d.lat, d.lon], { radius: 8, color: '#f4c36b', weight: 2, fillColor: '#c8102e', fillOpacity: 1 }).addTo(lmap)
        .bindTooltip(d.n, { direction: 'top', offset: [0, -8] }).on('click', () => onSelect(d.id));
      markers[d.id] = m;
    });
    status(els.map, ''); drawPOI();
    current ? focusMap(current) : showAllMap();
  } catch(e) { offlineMap(); } finally { mapLoading = false; }
}
function offlineMap(){
  els.map.innerHTML = '<div class="offline-world"><img src="images/world-map.jpg" alt="World map"><div class="offline-pins"></div></div><div class="map-status">Offline world map · select a destination from the list</div>';
  const pins=els.map.querySelector('.offline-pins');
  NE.DESTINATIONS.forEach(d=>{const b=document.createElement('button'); b.title=d.n; b.setAttribute('aria-label',d.n); b.style.left=((d.lon+180)/360*100)+'%'; b.style.top=((90-d.lat)/180*100)+'%'; b.onclick=()=>onSelect(d.id); pins.appendChild(b);});
}
function drawPOI(){
 if(gmap && window.google?.maps?.Marker){googlePOIs.forEach(m=>m.setMap(null));googlePOIs=poiData.map(p=>new google.maps.Marker({map:gmap,position:{lat:p.lat,lng:p.lon},title:p.name,icon:{path:google.maps.SymbolPath.CIRCLE,scale:7,fillColor:'#167b9b',fillOpacity:1,strokeColor:'#fff',strokeWeight:2}}));} if(!lmap)return; if(poiLayer)poiLayer.remove(); poiLayer=window.L.layerGroup().addTo(lmap);
 poiData.forEach(p=>{const label=document.createElement('span');label.textContent=p.name;window.L.circleMarker([p.lat,p.lon],{radius:6,color:'#fff',weight:2,fillColor:'#167b9b',fillOpacity:1}).bindTooltip(label).addTo(poiLayer);});
}
function focusMap(d){
  if (gmap) { gmap.panTo({ lat: d.lat, lng: d.lon }); gmap.setZoom(11); }
  if (lmap) { lmap.flyTo([d.lat, d.lon], 11, { duration: 1.4 }); Object.entries(markers).forEach(([id, m]) => m.setStyle && m.setStyle({ radius: id === d.id ? 12 : 8 })); }
}
function showAllMap(){
  if (gmap) gmap.fitBounds({ west: NEPAL.w, south: NEPAL.s, east: NEPAL.e, north: NEPAL.n });
  if (lmap) lmap.flyToBounds([[NEPAL.s, NEPAL.w], [NEPAL.n, NEPAL.e]], { duration: 1.2 });
}

 
function mode(m){
  active = m; els.globe.hidden = m !== 'globe'; els.map.hidden = m !== 'map';
  els.onMode && els.onMode(m);
  if (m === 'globe') { initGlobe(); requestAnimationFrame(()=>{if(viewer){viewer.resize();viewer.scene.requestRender();}}); } else { initMap().then(() => lmap && lmap.invalidateSize()); }
}
NE.maps = {
  init(e, cb){ els = e; onSelect = cb; mode(active); },
  focus(d){ current = d; active === 'globe' ? focusGlobe(d) : focusMap(d); },
  showAll(){ current = null; active === 'globe' ? showAllGlobe() : showAllMap(); },
  places(list){poiData=list||[];drawPOI();},
  mode, get mode_(){ return active; }
};
})();

;

 
NE.tripTools = (()=>{
 const rates={budget:[12,9,5],standard:[28,16,10],comfort:[55,25,18]};
 const modes={mixed:['Mixed: bus, car and local transfers',12,15],bus:['Tourist / local bus',6,8],car:['Taxi / private car',22,24],flight:['Domestic flights + ground transfers',14,95]};
 const presets={7:['kathmandu','pokhara','chitwan'],12:['kathmandu','patan','bhaktapur','pokhara','annapurna','chitwan','lumbini'],21:['kathmandu','everest','chitwan','lumbini']};
 const clamp=(v,min,max,fallback)=>Number.isFinite(Number(v))&&String(v).trim()!==''?Math.min(max,Math.max(min,Math.round(Number(v)))):fallback;
 const days=t=>{const d=(Date.parse(t.end)-Date.parse(t.start))/86400000+1;return Number.isFinite(d)&&d>0?Math.ceil(d):clamp(t.days,1,365,7);};
 const money=v=>NE.guide?NE.guide.money(v):new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(v);
 function estimate(t){const duration=days(t),people=clamp(t.travellers,1,30,1),style=rates[t.style]||rates.standard,mode=modes[t.transport]||modes.mixed,stops=(t.stops||[]).length,legs=Math.max(0,stops-1),nights=Math.max(0,duration-1);const items=[['Accommodation',nights*style[0]*people],['Food & drink',duration*style[1]*people],['Sightseeing allowance',duration*style[2]*people],['Local transport',duration*mode[1]*people],['Intercity transport allowance',legs*mode[2]*people],['Additional quoted expenses',clamp(t.extra,0,100000,0)*people]];const base=items.reduce((sum,x)=>sum+x[1],0),buffer=Math.ceil(base*.15),total=base+buffer;return {duration,people,items,buffer,total,perPerson:Math.ceil(total/people),mode:mode[0],legs};}
 function fields(){return '<div class="f-row trip-options"><label>Estimated days (if no dates)<input name="days" type="number" min="1" max="365" value="7" required></label><label>Travel style<select name="style"><option value="budget">Budget</option><option value="standard" selected>Mid-range</option><option value="comfort">Comfort</option></select></label></div><div class="f-row trip-options"><label>Preferred transport<select name="transport">'+Object.entries(modes).map(([k,v])=>'<option value="'+k+'">'+v[0]+'</option>').join('')+'</select></label><label>Extra quoted costs per person (£)<input name="extra" type="number" min="0" max="100000" value="0" step="1"></label></div><div class="trip-estimate" data-budget-preview aria-live="polite"></div>';}
 function fromForm(f){return {days:clamp(f.elements.days.value,1,365,7),style:f.elements.style.value,transport:f.elements.transport.value,extra:clamp(f.elements.extra.value,0,100000,0)};}
 function budget(t){const e=estimate(t);return '<div class="budget-summary"><span class="eyebrow">Estimated trip budget · <span data-currency-code>GBP</span></span><strong>'+money(e.total)+'</strong><p>'+e.duration+' days · '+e.people+' traveller'+(e.people===1?'':'s')+' · about '+money(e.perPerson)+' per person</p><details><summary>See cost breakdown</summary><dl>'+e.items.map(([k,v])=>'<dt>'+k+'</dt><dd>'+money(v)+'</dd>').join('')+'<dt>Contingency (15%)</dt><dd>'+money(e.buffer)+'</dd></dl></details><small>Illustrative planning allowances, not live prices. <span data-currency-status></span> Accommodation assumes a per-person nightly cost. Excludes international flights, visas, insurance, specialist guides, restricted-area permits, equipment and major tours unless added under extra costs. Check actual fares and quotes before booking.</small></div>';}
 function preview(f){const box=f.querySelector('[data-budget-preview]');if(!box)return;const update=()=>{box.innerHTML=budget({...fromForm(f),start:f.elements.start.value,end:f.elements.end.value,travellers:f.elements.travellers.value,stops:Array.from(f.querySelectorAll('[name=stops]:checked'),x=>x.value)});NE.guide?.paint(box);};if(!f.dataset.budgetBound){f.dataset.budgetBound='1';f.addEventListener('input',e=>{if(e.target.closest('[data-budget-preview]'))return;update();});f.addEventListener('change',e=>{if(e.target.closest('[data-budget-preview]'))return;update();});f.addEventListener('reset',()=>setTimeout(update,0));}update();}
 function transport(id){if(id==='everest')return 'Specialist local operator; mountain access varies with conditions. Obtain a separate quote.';if(['annapurna','langtang','mustang','muktinath','rara'].includes(id))return 'Road transfers or suitable domestic air links where available; confirm local access and any specialist requirements.';if(['kathmandu','patan','bhaktapur'].includes(id))return 'Local buses, licensed car/taxi and walking in accessible heritage areas.';if(['pokhara','chitwan','lumbini','janakpur','bardia'].includes(id))return 'Tourist or intercity bus, licensed car transfer; domestic flights to a suitable nearby airport where available.';return 'Intercity bus and licensed local car transfer; check current road access.';}
 function links(){return '<div class="trip-apps"><h4>Transport services &amp; apps</h4><div class="trip-app-grid">'+[['BusSewa','Bus ticket search','https://www.bussewa.com.np/'],['Pathao Car','Local car rides where supported','https://pathao.com/np/car/'],['inDrive','Local car rides where supported','https://indrive.com/en-np'],['Buddha Air','Domestic flight information','https://www.buddhaair.com/'],['Yeti Airlines','Domestic flight information','https://yetiairlines.com/']].map(([n,d,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer"><b>'+n+'</b><small>'+d+' ↗</small></a>').join('')+'</div><p class="small muted">Coverage, prices, booking conditions and eligibility vary. Use licensed providers, follow their age requirements, and check directly with them.</p></div>';}
 return {estimate,fields,fromForm,budget,preview,transport,links,presets,days,money};
})();
NE.installMaps = function(ctx){
 const {V, $, $$, esc, dest, CATS, ph, titleLink, detailURL, saveBtn, favBtn, ICON, videoSection, bindVideo, setupVideoPlayers, syncMarks, head, needLogin, toast, monthsBetween, festivalsIn, reduce, after} = ctx;
 
let stage = null, mapsReady = false, curDest = 'kathmandu', filt = { q: '', cat: '' };
function getStage(){
  if (!stage) { stage = document.createElement('div'); stage.className = 'stage'; stage.innerHTML = '<div class="globe" id="globe" role="application" aria-label="3D globe of Nepal. Drag to rotate, scroll to zoom, click a place to open it."></div><div class="map2d" id="map2d" hidden role="application" aria-label="2D map of Nepal"></div>'; }
  return stage;
}
function railList(){
  const q = filt.q.toLowerCase();
  const list = NE.DESTINATIONS.filter(d => (!filt.cat || d.cat.includes(filt.cat)) && (!q || (d.n + ' ' + d.r).toLowerCase().includes(q)));
  return list.length ? list.map(d => '<button class="rc'+(d.id===curDest?' on':'')+'" data-d="'+d.id+'" aria-current="'+(d.id===curDest)+'">'+ph(d,'thumb')+'<span><strong>'+d.n+'</strong><span class="eyebrow">'+esc(d.r.split(' · ')[0])+'</span></span></button>').join('') : '<p class="empty">No places match. Try another word.</p>';
}
function hotelLinks(d){
 const booking=d?'https://www.booking.com/searchresults.html?ss='+encodeURIComponent(d.n+', Nepal'):'https://www.booking.com/country/np.html';
 const links=[['Booking.com',booking],['Agoda','https://www.agoda.com/en-gb/country/nepal/popular-hotels.html'],['Expedia','https://www.expedia.com/Destinations-In-Nepal.d127.Hotel-Destinations'],['Trip.com','https://www.trip.com/hotels/country/nepal.html']];
 return '<div class="hotel-booking">'+(NE.guide?NE.guide.hotelLink(d):'')+'<span class="eyebrow">Compare accommodation</span><p class="muted">External booking sites · check dates, prices, age policies and availability directly.</p><div class="hotel-links">'+links.map(([n,u])=>'<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+n+' ↗</a>').join('')+'</div></div>';
}
function detailHTML(d){
  const mapsQ = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + ' near ' + d.n + ', Nepal');
  return '<span class="eyebrow">'+esc(d.r)+'</span><h2 id="detName">'+titleLink('destination',d)+'</h2><div class="vid" id="vid"></div>'+ph(d,'det-ph')+'<a class="more" href="'+detailURL('destination',d.id)+'">Full destination guide & video →</a>'
   + '<div class="acts">'+saveBtn(d.id, d.n)+favBtn('destination', d.id, d.n)+'<a class="btn ghost sm" href="#/plan?add='+d.id+'">'+ICON.plus+'<span>Add to trip</span></a></div>'
   + '<dl class="facts">'+d.f.map(x => '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl>'
   + '<div class="wx" id="wx" aria-live="polite"></div>'
   + '<div><span class="eyebrow">What you’ll see</span><ul class="see">'+d.see.map(s => '<li>'+s+'</li>').join('')+'</ul></div>'
   + '<div class="near"><span class="eyebrow">Nearby</span><div class="tabs" role="tablist">'
   + ['Hotels','Restaurants','Things to do'].map((k,i) => '<button role="tab" aria-selected="'+(i===0)+'" data-near="'+k+'">'+k+'</button>').join('')+'</div><div id="nearList"></div></div>'
   + '<div class="map-links"><a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/@?api=1&amp;map_action=map&amp;center='+d.lat+'%2C'+d.lon+'&amp;zoom=13&amp;basemap=satellite">Google satellite ↗</a><a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="'+mapsQ('Hotels')+'">Hotels on Google Maps ↗</a></div>'+hotelLinks(d);
}
async function loadExtras(d){
  const wx = $('#wx'); if (!wx) return;
  const vid = $('#vid'); if (vid && vid.isConnected) { vid.innerHTML = videoSection(d,'destination',true); bindVideo(vid,d,'destination'); setupVideoPlayers(vid); }
  const w = await NE.api.weather(d.lat, d.lon);
  if (!wx.isConnected) return;
  wx.innerHTML = w ? '<div><b>'+w.temp+'°C</b> <span>'+esc(w.desc)+'</span><small>Feels '+w.feels+'°C · wind '+w.wind+' km/h · Open-Meteo</small></div>'
                   : '<div><span class="eyebrow">Weather</span><small>Live weather unavailable. Check your connection.</small></div>';

}
async function near(d, kind){
  const box = $('#nearList'); if (!box) return;
  $$('[data-near]').forEach(b => b.setAttribute('aria-selected', b.dataset.near === kind));
  const link = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(kind + ' near ' + d.n + ', Nepal');
  NE.maps.places([]); const request = Symbol(); box.request = request;
  box.innerHTML = '<p class="muted">Searching nearby OpenStreetMap listings…</p>';
  const list = await NE.api.nearby(d.lat, d.lon, kind + ' in ' + d.n + ' Nepal');
  if(!box.isConnected || box.request!==request)return; NE.maps.places(list);
  box.innerHTML = list && list.length ? '<ul class="places">'+list.map(p => '<li><a target="_blank" rel="noopener" href="'+esc(p.url)+'">'+esc(p.name)+'</a>'+(p.rating?' <span class="muted">★ '+p.rating.toFixed(1)+'</span>':'')+'<small>'+esc(p.address)+'</small></li>').join('')+'</ul><small class="muted">Results from OpenStreetMap · blue map markers</small>'
    : '<a class="more" target="_blank" rel="noopener" href="'+link+'">Open in Google Maps ↗</a>';
}
function selectDest(id, fly){
  const d = dest(id); if (!d) return; curDest = id;
  $$('.rc').forEach(b => { const on = b.dataset.d === id; b.classList.toggle('on', on); b.setAttribute('aria-current', on); });
  const det = $('#detail'); if (!det) return;
  det.classList.remove('land'); void det.offsetWidth; det.classList.add('land');
  det.innerHTML = detailHTML(d); $('#tracking').textContent = d.n;
  after(det); loadExtras(d); near(d, 'Hotels');
  if (fly !== false && mapsReady) NE.maps.focus(d);
  history.replaceState(history.state, '', '#/explore/' + id); window.dispatchEvent(new Event('ne:map-selection'));
  document.title = d.n + ' · Nepal Explorer';
}
V.explore = { title: 'Explore', render(r){
  if (r.arg && dest(r.arg)) curDest = r.arg;
  return '<h1 class="sr">Explore Nepal on a 3D globe</h1><section class="explore">'
   + '<aside class="rail glass" aria-label="Places"><label class="search"><span class="sr">Search places</span><input id="q" type="search" placeholder="Search places" value="'+esc(filt.q)+'"></label>'
   + '<div class="chips" role="group" aria-label="Filter by theme"><button class="chip" aria-pressed="'+(!filt.cat)+'" data-cat="">All</button>'+Object.entries(CATS).map(([k,v]) => '<button class="chip" aria-pressed="'+(filt.cat===k)+'" data-cat="'+k+'">'+v+'</button>').join('')+'</div>'
   + '<div class="rail-list" id="railList">'+railList()+'</div></aside>'
   + '<section class="stage-wrap glass" aria-label="Globe and map"><div class="stage-top"><span class="eyebrow">Tracking · <span id="tracking">'+dest(curDest).n+'</span></span><div class="seg" role="group" aria-label="View"><button id="vGlobe" aria-pressed="true">Globe</button><button id="vMap" aria-pressed="false">Satellite / Map</button></div><button class="btn ghost sm" id="showAll">All of Nepal</button></div><div id="stageSlot" class="stage-slot"></div></section>'
   + '<aside class="detail glass" id="detail" aria-live="polite"></aside></section>';
 }, mount(){
  $('#stageSlot').appendChild(getStage());
  const setMode = m => { if (!$('#vGlobe')) return; $('#vGlobe').setAttribute('aria-pressed', m === 'globe'); $('#vMap').setAttribute('aria-pressed', m === 'map'); };
  if (!mapsReady) { NE.maps.init({ globe: $('#globe', stage), map: $('#map2d', stage), onMode: setMode }, id => selectDest(id)); mapsReady = true; }
  else { setMode(NE.maps.mode_); NE.maps.mode(NE.maps.mode_); }
  $('#vGlobe').onclick = () => { NE.maps.mode('globe'); NE.maps.focus(dest(curDest)); };
  $('#vMap').onclick = () => { NE.maps.mode('map'); setTimeout(() => NE.maps.focus(dest(curDest)), 300); };
  $('#showAll').onclick = () => { NE.maps.showAll(); $('#tracking').textContent = 'All of Nepal'; };
  $('#q').oninput = e => { filt.q = e.target.value; $('#railList').innerHTML = railList(); NE.api.hydratePhotos($('#railList')); };
  $('.chips').onclick = e => { const c = e.target.closest('[data-cat]'); if (!c) return; filt.cat = c.dataset.cat; $$('.chip').forEach(b => b.setAttribute('aria-pressed', b === c)); $('#railList').innerHTML = railList(); NE.api.hydratePhotos($('#railList')); };
  $('#railList').onclick = e => { const b = e.target.closest('[data-d]'); if (b) selectDest(b.dataset.d); };
  $('#detail').onclick = e => { const n = e.target.closest('[data-near]'); if (n) near(dest(curDest), n.dataset.near); };
  selectDest(curDest);
 }};

 
V.plan = { title: 'Plan a trip', render(r){
  const pre = r.params.get('add'), days = r.params.get('days') || '12';
  return head('Plan', 'Plan your 2027 trip', 'Start from a suggested route, or pick your own places and dates. Save it to your account to keep editing.')
   + '<section class="wrap sect"><div class="pick chips" role="group" aria-label="Suggested trip length">'+Object.keys(NE.TRIPS).map(k => '<button class="chip" data-days="'+k+'" aria-pressed="'+(k===days)+'">'+k+' days</button>').join('')+'</div><ol class="route" id="route"></ol></section>'
   + '<section class="wrap sect"><div class="glass hotel-panel"><h2>Find a place to stay</h2>'+hotelLinks(null)+'</div></section>'
   + '<section class="wrap sect"><form class="planner glass" id="planner" novalidate><h2>Build your own</h2><div class="f-row"><label>Trip name<input name="title" required maxlength="80" placeholder="Autumn in Nepal"></label><label>Travellers<input name="travellers" type="number" min="1" max="30" value="2"></label></div>'
   + '<div class="f-row"><label>Start date<input name="start" type="date" min="2026-01-01"></label><label>End date<input name="end" type="date" min="2026-01-01"></label></div>'
   + '<fieldset><legend>Places</legend><div class="chips">'+NE.DESTINATIONS.map(d => '<label class="chip check"><input type="checkbox" name="stops" value="'+d.id+'"'+(d.id===pre?' checked':'')+'><span>'+d.n+'</span></label>').join('')+'</div></fieldset>'
   + NE.tripTools.fields() + '<label>Notes<textarea name="notes" rows="3" maxlength="2000" placeholder="Permits to arrange, people to meet, food to try"></textarea></label>'
   + '<div class="fest-hint" id="festHint" aria-live="polite"></div><p class="err" role="alert" id="planErr"></p><button class="btn" type="submit">Save trip</button></form></section>';
 }, mount(r){
  const show = n => { $$('[data-days]').forEach(b => b.setAttribute('aria-pressed', b.dataset.days === n)); $('#route').innerHTML = NE.TRIPS[n].map(x => '<li class="glass"><b>'+x[0]+'</b><span>'+x[1]+'</span></li>').join('') + '<li class="route-act"><button class="btn ghost sm" id="usePreset" data-n="'+n+'">Save this route to my trips</button></li>'; };
  show(r.params.get('days') || '12');
  $('.pick').onclick = e => { const b = e.target.closest('[data-days]'); if (b) show(b.dataset.days); };
  $('#route').onclick = async e => { const b = e.target.closest('#usePreset'); if (!b) return; if (!NE.auth.user()) return needLogin('save trips');
    await NE.db.trips.create({ title: b.dataset.n + '-day Nepal highlights', stops: NE.tripTools.presets[b.dataset.n]||[], days:Number(b.dataset.n), preset:Number(b.dataset.n), travellers:1, style:'standard', transport:'mixed', notes: NE.TRIPS[b.dataset.n].map(x => x[0]+': '+x[1]).join('\n') }); toast('Trip saved', ['Open', '#/dashboard/trips']); };
  const f = $('#planner'); NE.tripTools.preview(f);
  const hint = () => { const ms = monthsBetween(f.start.value, f.end.value); const fs = festivalsIn(ms);
    $('#festHint').innerHTML = ms.length ? (fs.length ? '<span class="eyebrow">Festivals that may fall in your dates</span> ' + fs.map(x => '<span class="tag">'+x.n+'</span>').join(' ') : '<span class="muted">No major festivals listed for those months.</span>') : ''; };
  f.start.onchange = f.end.onchange = hint;
  f.onsubmit = async e => { e.preventDefault(); const err = $('#planErr'); err.textContent = '';
    if (!NE.auth.user()) return needLogin('save trips');
    const stops = $$('input[name=stops]:checked', f).map(i => i.value);
    if (!f.title.value.trim()) { err.textContent = 'Give your trip a name.'; f.title.focus(); return; }
    if (f.start.value && f.end.value && f.end.value < f.start.value) { err.textContent = 'The end date is before the start date.'; f.end.focus(); return; }
    if(!stops.length){err.textContent='Choose at least one destination.';return;}if(!f.checkValidity()){f.reportValidity();return;}
    await NE.db.trips.create({ title: f.title.value.trim(), start: f.start.value, end: f.end.value, travellers: f.travellers.value, stops, notes: f.notes.value, ...NE.tripTools.fromForm(f) });
    toast('Trip saved'); location.hash='#/dashboard/trips'; };
 }};

 return {hotelLinks, selectDest, get stage(){return stage;}, get curDest(){return curDest;}};
},