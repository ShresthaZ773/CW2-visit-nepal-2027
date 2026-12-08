(function(){
const NS = 'ne:v1:';
const read = k => { try { const v=JSON.parse(localStorage.getItem(NS+k));return Array.isArray(v)?v:[]; } catch(e){ return []; } };
const write = (k,v) => { try { localStorage.setItem(NS+k, JSON.stringify(v)); window.dispatchEvent(new Event('ne:state')); } catch(e){} };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-'+Date.now().toString(36)+Math.random().toString(36).slice(2));
const now = () => new Date().toISOString();

async function hash(text, salt){
  const data = new TextEncoder().encode(salt + ':' + text);
  if (window.crypto && crypto.subtle) {
     
    let buf = data;
    for (let i = 0; i < 10000; i += 1) buf = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
    return Array.from(buf, b => b.toString(16).padStart(2,'0')).join('');
  }
  let h = 2166136261; for (const b of data) { h ^= b; h = Math.imul(h, 16777619); } return 'fnv' + (h>>>0).toString(16);
}

 
const table = name => ({
  all: async (where = {}) => read(name).filter(r => Object.keys(where).every(k => r[k] === where[k])),
  get: async id => read(name).find(r => r.id === id) || null,
  insert: async row => { const rows = read(name); const r = { id: uid(), createdAt: now(), ...row }; rows.push(r); write(name, rows); return r; },
  update: async (id, patch) => { const rows = read(name); const i = rows.findIndex(r => r.id === id); if (i < 0) return null; rows[i] = { ...rows[i], ...patch, updatedAt: now() }; write(name, rows); return rows[i]; },
  remove: async id => { write(name, read(name).filter(r => r.id !== id)); }
});

const T = {
  users: table('users'), sessions: table('sessions'), saved: table('saved_destinations'),
  favorites: table('favorites'), trips: table('trips'), journal: table('journal_entries'), resets: table('password_resets')
};

 
const listeners = new Set();
let current = null;
const SESSION_KEY = NS + 'session';
const attempts = {};

function emit(){ listeners.forEach(fn => fn(current)); }
function getToken(){ return sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY); }
function publicUser(u){ if (!u) return null; const { passHash, salt, ...rest } = u; return rest; }
const COUNTRIES = Object.freeze(["Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua & Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia & Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "British Virgin Islands", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Caribbean Netherlands", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo - Brazzaville", "Congo - Kinshasa", "Cook Islands", "Costa Rica", "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Côte d’Ivoire", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Falkland Islands", "Faroe Islands", "Fiji", "Finland", "France", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard & McDonald Islands", "Honduras", "Hong Kong SAR China", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macao SAR China", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco", "Mozambique", "Myanmar (Burma)", "Namibia", "Nauru", "Nepal", "Netherlands", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Korea", "North Macedonia", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Palestinian Territories", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn Islands", "Poland", "Portugal", "Puerto Rico", "Qatar", "Romania", "Russia", "Rwanda", "Réunion", "Samoa", "San Marino", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Sint Maarten", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia & South Sandwich Islands", "South Korea", "South Sudan", "Spain", "Sri Lanka", "St. Barthélemy", "St. Helena", "St. Kitts & Nevis", "St. Lucia", "St. Martin", "St. Pierre & Miquelon", "St. Vincent & Grenadines", "Sudan", "Suriname", "Svalbard & Jan Mayen", "Sweden", "Switzerland", "Syria", "São Tomé & Príncipe", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tokelau", "Tonga", "Trinidad & Tobago", "Tunisia", "Turkmenistan", "Turks & Caicos Islands", "Tuvalu", "Türkiye", "U.S. Outlying Islands", "U.S. Virgin Islands", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Wallis & Futuna", "Western Sahara", "Yemen", "Zambia", "Zimbabwe", "Åland Islands"]);
NE.COUNTRIES=COUNTRIES;
const nameProblem = n => {n=String(n||'').trim();return n.length<2||n.length>60||!/[\p{L}]/u.test(n)||/[\p{N}\p{C}]/u.test(n)?'Enter a name of 2–60 characters, without numbers.':'';};
const countryProblem = c => COUNTRIES.includes(c)?'':'Select a country or territory from the list.';
const emailOk = e => typeof e==='string' && e.length<=254 && /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(e) && !e.includes('..');
const passwordProblem = p => p.length < 8 ? 'Use at least 8 characters.' : p.length > 128 ? 'Use no more than 128 characters.' : !/\p{L}/u.test(p) || !/\d/.test(p) ? 'Use at least one letter and one number.' : '';

const auth = {
  onChange(fn){ listeners.add(fn); fn(current); return () => listeners.delete(fn); },
  user(){ return current; },
  async restore(){
    const token = getToken(); if (!token) return null;
    const s = (await T.sessions.all({ token }))[0];
    if (!s || Date.parse(s.expires) < Date.now()) { await auth.logout(); return null; }
    current = publicUser(await T.users.get(s.userId));
    if(current?.provider==='google'){await auth.logout();return null;}
    emit(); return current;
  },
  async guest(){
    const u=await T.users.insert({name:'Guest traveller',email:'',country:'',role:'traveller',provider:'guest'});
    return auth._startSession(u,false);
  },
  async signup({ name, email, password, country, confirm, terms }){
    email = (email||'').trim().toLowerCase(); name = (name||'').trim();
    const np=nameProblem(name); if(np) throw new Error(np);
    const cp=countryProblem(country); if(cp) throw new Error(cp);
    if(password!==confirm) throw new Error('The passwords don’t match.');
    if(!terms) throw new Error('Please acknowledge the demo data notice.');
    if (!emailOk(email)) throw new Error('Enter a valid email address.');
    const pp = passwordProblem(password||''); if (pp) throw new Error(pp);
    if ((await T.users.all({ email })).some(x=>x.passHash)) throw new Error('An account with this email already exists. Try logging in.');
    const salt = uid();
    const u = await T.users.insert({ name, email, country: country||'', salt, passHash: await hash(password, salt), role: 'traveller' });
    return auth._startSession(u, true);
  },
  async login({ email, password, remember }){
    email = (email||'').trim().toLowerCase();
    const a = attempts[email] || { n: 0, until: 0 };
    if (a.until > Date.now()) throw new Error('Too many attempts. Try again in ' + Math.ceil((a.until - Date.now())/1000) + ' seconds.');
    const u = (await T.users.all({ email })).find(x=>x.passHash);
    if (!u || !u.passHash || u.passHash !== await hash(password||'', u.salt)) {
      a.n += 1; if (a.n >= 5) { a.until = Date.now() + 30000; a.n = 0; } attempts[email] = a;
      throw new Error('That email and password don’t match.');
    }
    delete attempts[email];
    return auth._startSession(u, !!remember);
  },
  async _startSession(u, remember){
    const token = uid() + uid();
    await T.sessions.insert({ token, userId: u.id, expires: new Date(Date.now() + (remember ? 30 : 1) * 864e5).toISOString() });
    localStorage.removeItem(SESSION_KEY);sessionStorage.removeItem(SESSION_KEY);
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, token);
    current = publicUser(u); emit(); return current;
  },
  async logout(){
    const token = getToken();
    if (token) { const s = (await T.sessions.all({ token }))[0]; if (s) await T.sessions.remove(s.id); }
    localStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(SESSION_KEY);
    current = null; emit();
  },
  

  async requestReset(email){
    email = (email||'').trim().toLowerCase();
    if (!emailOk(email)) throw new Error('Enter a valid email address.');
    const u = (await T.users.all({ email })).find(x=>x.passHash);
    if (!u || !u.passHash) return { sent: true, demoCode: null };  
    const code = String(Math.floor(100000 + Math.random()*900000));
    (await T.resets.all({ email })).forEach(r => T.resets.remove(r.id));
    await T.resets.insert({ email, codeHash: await hash(code, email), expires: new Date(Date.now() + 15*60000).toISOString() });
    return { sent: true, demoCode: code };
  },
  async resetPassword({ email, code, password }){
    email = (email||'').trim().toLowerCase();
    const r = (await T.resets.all({ email }))[0];
    if (!r || Date.parse(r.expires) < Date.now() || r.codeHash !== await hash((code||'').trim(), email)) throw new Error('That code is wrong or has expired.');
    const pp = passwordProblem(password||''); if (pp) throw new Error(pp);
    const u = (await T.users.all({ email }))[0]; const salt = uid();
    await T.users.update(u.id, { salt, passHash: await hash(password, salt) });
    await T.resets.remove(r.id);
    (await T.sessions.all({ userId: u.id })).forEach(s => T.sessions.remove(s.id));  
    return true;
  },
  async updateProfile(patch){
    if (!current) throw new Error('Log in first.');
    const u = await T.users.update(current.id, { name: patch.name, country: patch.country });
    current = publicUser(u); emit(); return current;
  }
};

 
const need = () => { if (!current) throw new Error('AUTH_REQUIRED'); return current.id; };
const db = {
  saved: {
    list: async () => current ? T.saved.all({ userId: current.id }) : [],
    has: async destId => current ? (await T.saved.all({ userId: current.id, destId })).length > 0 : false,
    toggle: async destId => { const userId = need(); const ex = (await T.saved.all({ userId, destId }))[0];
      if (ex) { await T.saved.remove(ex.id); return false; } await T.saved.insert({ userId, destId }); return true; }
  },
  favorites: {
    list: async () => current ? T.favorites.all({ userId: current.id }) : [],
    has: async (itemType, itemId) => current ? (await T.favorites.all({ userId: current.id, itemType, itemId })).length > 0 : false,
    toggle: async (itemType, itemId) => { const userId = need(); const ex = (await T.favorites.all({ userId, itemType, itemId }))[0];
      if (ex) { await T.favorites.remove(ex.id); return false; } await T.favorites.insert({ userId, itemType, itemId }); return true; }
  },
  trips: {
    list: async () => current ? (await T.trips.all({ userId: current.id })).sort((a,b) => (a.start||'').localeCompare(b.start||'')) : [],
    create: async t => T.trips.insert({ userId: need(), title: t.title, start: t.start||'', end: t.end||'', travellers: +t.travellers||1, stops: t.stops||[], notes: t.notes||'', days:t.days||7, style:t.style||'standard', transport:t.transport||'mixed', extra:t.extra||0, preset:t.preset||null }),
    update: async (id, p) => { need(); return T.trips.update(id, p); },
    remove: async id => { need(); return T.trips.remove(id); }
  },
  journal: {
    list: async () => current ? (await T.journal.all({ userId: current.id })).sort((a,b) => b.date.localeCompare(a.date)) : [],
    publicStories: async () => (await T.journal.all({ isPublic: true })).sort((a,b) => b.date.localeCompare(a.date)),
    create: async e => T.journal.insert({ userId: need(), author: current.name, title: e.title, body: e.body, destId: e.destId||'', date: e.date || now().slice(0,10), isPublic: !!e.isPublic }),
    update: async (id, p) => { need(); return T.journal.update(id, p); },
    remove: async id => { need(); return T.journal.remove(id); }
  }
};

NE.auth = auth; NE.db = db; NE.validate = { emailOk, passwordProblem, nameProblem, countryProblem };
})();

;

 
NE.installAccounts = function(ctx){
 const {V, $, $$, esc, main, ICON, brandMark, reduce, toast, dest, ph, favBtn, saveBtn, festivalsIn, monthsBetween, upcomingFestivals, after, parse} = ctx;
 
const authShell = (title, lede, form, photoQ) => '<section class="auth modern-auth"><div class="auth-frame"><aside class="auth-story"><div class="auth-story-content"><a class="auth-story-brand" href="#/" aria-label="Nepal Explorer">'+brandMark+'<span>NEPAL <b>EXPLORER</b></span></a><span class="auth-story-kicker">THE HIMALAYAN EXPERIENCE</span><h2>Every journey<br>begins with<br><em>Namaste.</em></h2><p>From ancient courtyards to the quiet peaks of the Himalayas, discover the stories, flavours and people that make Nepal unforgettable.</p><div class="auth-story-foot"><span>01 / DISCOVER NEPAL</span><span lang="ne">स्वागतम्</span></div></div></aside><div class="auth-form glass"><span class="auth-brand">NEPAL <b>EXPLORER</b></span><p class="namaste-word">Namaste 🙏 <span lang="ne">नमस्ते</span></p><h1>'+title+'</h1><p class="lede">'+lede+'</p>'+form+'<small class="auth-demo">University prototype · local demo accounts only. Do not use a real password or personal email.</small></div><div class="auth-shutters" aria-hidden="true"><i></i><i></i><i></i><i></i><span class="shutter-seal"><b>✦</b><strong lang="ne">नमस्ते</strong><small>NEPAL EXPLORER</small></span></div></div></section>';
const field = (name, label, type, attrs) => '<label class="fld">'+label+'<input name="'+name+'" type="'+type+'" '+(attrs||'')+' aria-describedby="'+name+'-e"><span class="fe" id="'+name+'-e"></span></label>';
const countryField = (value='',optional=false) => '<label class="fld">Country or territory<select name="country" autocomplete="country-name" '+(optional?'':'required')+' aria-describedby="country-e"><option value="">'+(optional?'Not selected':'Choose your country')+'</option>'+NE.COUNTRIES.map(c=>'<option value="'+esc(c)+'"'+(value===c?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select><span class="fe" id="country-e"></span></label>';
const pw = (name, label, ac) => '<label class="fld">'+label+'<span class="pw"><input name="'+name+'" type="password" autocomplete="'+ac+'" required aria-describedby="'+name+'-e"><button type="button" class="pw-t" aria-label="Show password">'+ICON.eye+'</button></span><span class="fe" id="'+name+'-e"></span></label>';
function bindPw(root){ $$('.pw-t', root).forEach(b => b.onclick = () => { const i = b.previousElementSibling, show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); }); }
function setErr(f, name, msg){ const i = f[name], e = $('#'+name+'-e', f); if (i) i.setAttribute('aria-invalid', !!msg); if (e) e.textContent = msg || ''; }
async function busy(btn, fn){ btn.disabled = true; const t = btn.textContent; btn.textContent = 'Please wait…'; try { return await fn(); } finally { btn.disabled = false; btn.textContent = t; } }
const nextHash = r => { const n = r.params.get('next'); return n && /^\/(?!\/)/.test(n) && !/^\/(login|signup|forgot)(?:[/?]|$)/.test(n) ? '#' + n : '#/'; };

V.login = { title: 'Log in', guestOnly: true, render: r => authShell('Sign in', 'Log in to see your saved places, trips and journal.',
  '<form id="f" novalidate>'+field('email','Email','email','autocomplete="email" required')+pw('password','Password','current-password')
  +'<div class="f-line"><label class="check"><input type="checkbox" name="remember" role="switch"> Remember me</label><a href="#/forgot">Forgot password?</a></div>'
  +'<p class="err" role="alert" id="formErr"></p><button class="btn wide" type="submit">Sign in</button><p class="alt">New here? <a href="#/signup'+(r.params.get('next')?'?next='+encodeURIComponent(r.params.get('next')):'')+'">Create an account</a></p></form>', 'Himalaya prayer flags dawn'),
 mount(r){ const f = $('#f'); bindPw(f); f.onsubmit = e => { e.preventDefault(); $('#formErr').textContent = '';
   busy($('button[type=submit]', f), async () => { try { await NE.auth.login({ email: f.email.value, password: f.password.value, remember: f.remember.checked }); toast('Welcome back, ' + NE.auth.user().name.split(' ')[0]); location.hash = nextHash(r); } catch(x){ $('#formErr').textContent = x.message; } }); }; } };

V.signup = { title: 'Sign up', guestOnly: true, render: r => authShell('Sign up', 'Free. Save destinations, plan trips and keep a travel journal.',
  '<form id="f" novalidate>'+field('name','Username / full name','text','autocomplete="name" required maxlength="60"')+field('email','Email','email','autocomplete="email" required')+countryField()
  +pw('password','Password','new-password')+'<div class="meter" aria-hidden="true"><i id="meter"></i></div><small class="muted" id="pwHint">At least 8 characters, with a letter and a number.</small>'+pw('confirm','Confirm password','new-password')
  +'<label class="check"><input type="checkbox" name="terms" required> I understand this prototype stores demo account data in this browser only</label><span class="fe" id="terms-e"></span>'
  +'<p class="err" role="alert" id="formErr"></p><button class="btn wide" type="submit">Create account</button><p class="alt">Already have an account? <a href="#/login">Log in</a></p></form>', 'Annapurna sunrise'),
 mount(r){ const f = $('#f'); bindPw(f);
  const checks={name:()=>NE.validate.nameProblem(f.name.value),email:()=>NE.validate.emailOk(f.email.value.trim())?'':'Enter a valid email address.',country:()=>NE.validate.countryProblem(f.country.value),password:()=>NE.validate.passwordProblem(f.password.value),confirm:()=>!f.confirm.value?'Confirm your password.':f.confirm.value!==f.password.value?'The passwords don’t match.':'',terms:()=>f.terms.checked?'':'Please acknowledge the demo data notice to continue.'};
  const validateField=n=>{const message=checks[n]();setErr(f,n,message);return !message;};
  Object.keys(checks).forEach(n=>{f[n].addEventListener('blur',()=>validateField(n));f[n].addEventListener(n==='country'||n==='terms'?'change':'input',()=>{if(f[n].hasAttribute('aria-invalid'))validateField(n);});});
  f.password.addEventListener('input',()=>{const p=f.password.value;const score=Number(p.length>=8)+Number(/[A-Z]/.test(p)&&/[a-z]/.test(p))+Number(/\d/.test(p))+Number(/[^A-Za-z0-9]/.test(p))+Number(p.length>=12);$('#meter').style.width=score*20+'%';$('#meter').dataset.s=score;$('#pwHint').textContent=NE.validate.passwordProblem(p)||'Password meets the demo requirements.';if(f.confirm.value)validateField('confirm');});
  f.onsubmit=e=>{e.preventDefault();$('#formErr').textContent='';let first=null;for(const n of Object.keys(checks)){if(!validateField(n)&&!first)first=n;}if(first){$('#formErr').textContent='Please correct the highlighted fields.';f[first].focus();return;}
   busy($('button[type=submit]',f),async()=>{try{await NE.auth.signup({name:f.name.value,email:f.email.value,password:f.password.value,country:f.country.value,confirm:f.confirm.value,terms:f.terms.checked});await NE.auth.logout();toast('Account created. Sign in to continue.');location.hash='#/login'+(r.params.get('next')?'?next='+encodeURIComponent(r.params.get('next')):'');}catch(x){$('#formErr').textContent=x.message;if(/already exists/i.test(x.message)){setErr(f,'email',x.message);f.email.focus();}}});};} };

V.forgot = { title: 'Reset password', guestOnly: true, render: () => authShell('Reset your password', 'Enter your email and we’ll send you a 6-digit code.',
  '<form id="f1" novalidate>'+field('email','Email','email','autocomplete="email" required')+'<p class="err" role="alert" id="e1"></p><button class="btn wide" type="submit">Send code</button><p class="alt"><a href="#/login">Back to log in</a></p></form>'
  +'<form id="f2" novalidate hidden><div class="demo" id="demo" role="status"></div>'+field('code','6-digit code','text','inputmode="numeric" autocomplete="one-time-code" maxlength="6" required')+pw('password','New password','new-password')+'<p class="err" role="alert" id="e2"></p><button class="btn wide" type="submit">Set new password</button></form>', 'Kathmandu valley mist'),
 mount(){ const f1 = $('#f1'), f2 = $('#f2'); bindPw(f2); let email = '';
  f1.onsubmit = e => { e.preventDefault(); $('#e1').textContent = ''; busy($('button', f1), async () => { try { email = f1.email.value; const r = await NE.auth.requestReset(email);
    f1.hidden = true; f2.hidden = false;
    $('#demo').innerHTML = 'If an account exists for <b>'+esc(email)+'</b>, a code is on its way. It expires in 15 minutes.' + (r.demoCode ? '<br><span class="eyebrow">Demo mode · no email service connected</span> Your code is <b>'+r.demoCode+'</b>' : '');
    f2.code.focus(); } catch(x){ $('#e1').textContent = x.message; } }); };
  f2.onsubmit = e => { e.preventDefault(); $('#e2').textContent = ''; busy($('button[type=submit]', f2), async () => { try { await NE.auth.resetPassword({ email, code: f2.code.value, password: f2.password.value }); toast('Password updated. Log in with your new password.'); location.hash = '#/login'; } catch(x){ $('#e2').textContent = x.message; } }); }; } };

 
const loginFormView=V.login,signupFormView=V.signup;
function accountMarkup(r,mode){return (mode==='signup'?signupFormView:loginFormView).render(r).replace('<small class="auth-demo">','<div class="quick-auth"><button type="button" class="btn ghost wide" data-quick-auth="guest">Continue as guest</button><p class="small" role="status" data-quick-status>Guest access needs no personal information.</p></div><small class="auth-demo">');}
const shutterDelay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function closeShutters(frame){if(!frame||reduce)return;frame.classList.add('shutter-busy','shutter-closed');await shutterDelay(680);}
async function openShutters(frame){if(!frame||reduce)return;frame.classList.remove('shutter-closed');await shutterDelay(680);frame.classList.remove('shutter-busy');}
function authView(mode,original){return {title:mode==='login'?'Sign in':'Sign up',guestOnly:true,render:r=>accountMarkup(r,mode),mount(r){original.mount(r);const b=$('[data-quick-auth]',main);b.onclick=async()=>{try{await busy(b,async()=>{if(NE.auth.user()?.provider!=='guest')await NE.auth.guest();location.hash=nextHash(r);});}catch(e){$('[data-quick-status]',main).textContent=e.message;}};}};}
V.login=authView('login',loginFormView);V.signup=authView('signup',signupFormView);
 
const TABS = [['overview','Overview'],['saved','Saved destinations'],['favorites','Favourite places'],['trips','Planned trips'],['journal','Travel journal'],['profile','Profile']];
const findItem = (type, id) => ({ destination: dest, festival: i => NE.FESTIVALS.find(x => x.id === i), food: i => NE.FOODS.find(x => x.id === i), community: i => NE.COMMUNITIES.find(x => x.id === i), clothing: i => NE.CLOTHING.find(x => x.id === i), unesco: i => NE.UNESCO.find(x => x.id === i) }[type] || (() => null))(id);
const TYPE_LABEL = { destination:'Destinations', unesco:'UNESCO sites', festival:'Festivals', food:'Foods', community:'Communities', clothing:'Clothing' };
const TYPE_LINK = { destination: i => '#/explore/'+i, unesco: () => '#/heritage', festival: () => '#/festivals', food: () => '#/food', community: () => '#/communities', clothing: () => '#/clothing' };

async function dashBody(tab){
  const u = NE.auth.user();
  if (tab === 'overview') {
    const [s, f, t, j] = await Promise.all([NE.db.saved.list(), NE.db.favorites.list(), NE.db.trips.list(), NE.db.journal.list()]);
    const today = new Date().toISOString().slice(0,10), next = t.find(x => x.start && x.start >= today);
    const days = next ? Math.ceil((Date.parse(next.start) - Date.now()) / 864e5) : 0;
    return '<div class="kpis">'+[[s.length,'Saved destinations','saved'],[f.length,'Favourites','favorites'],[t.length,'Planned trips','trips'],[j.length,'Journal entries','journal']].map(k => '<a class="stat glass" href="#/dashboard/'+k[2]+'"><b>'+k[0]+'</b><span>'+k[1]+'</span></a>').join('')+'</div>'
     + (next ? '<div class="next glass"><span class="eyebrow">Next trip</span><h3>'+esc(next.title)+'</h3><p><b>'+days+'</b> day'+(days===1?'':'s')+' to go · '+esc(next.start)+(next.end?' → '+esc(next.end):'')+'</p>'+(festivalsIn(monthsBetween(next.start, next.end)).length ? '<p class="muted">Festivals that may fall in your dates: '+festivalsIn(monthsBetween(next.start, next.end)).map(x => x.n).join(', ')+'</p>' : '')+'</div>'
             : '<div class="next glass"><h3>No trip dated yet</h3><p><a href="#/plan">Plan a trip</a> and add dates to see a countdown and the festivals you might catch.</p></div>')
     + '<div class="next glass"><span class="eyebrow">Suggested for you</span><p>'+upcomingFestivals(3).map(x => '<a href="#/festivals">'+x.n+'</a> ('+x.when+')').join(' · ')+'</p></div>';
  }
  if (tab === 'saved') {
    const s = await NE.db.saved.list();
    return s.length ? '<div class="grid g3">'+s.map(x => dest(x.destId)).filter(Boolean).map(d => '<article class="card">'+ph(d)+'<div class="card-b"><span class="eyebrow">'+esc(d.r)+'</span><h3>'+d.n+'</h3><div class="acts"><a class="btn sm" href="#/explore/'+d.id+'">Open</a>'+saveBtn(d.id, d.n)+'</div></div></article>').join('')+'</div><p><a class="btn ghost" href="#/dashboard/trips?from=saved">Plan a trip with these places</a></p>'
      : '<p class="empty glass">Nothing saved yet. Press <b>Save</b> on any destination on the <a href="#/explore">globe</a>.</p>';
  }
  if (tab === 'favorites') {
    const f = await NE.db.favorites.list(); if (!f.length) return '<p class="empty glass">Tap the heart on festivals, foods, places and more to collect them here.</p>';
    const groups = {}; f.forEach(x => (groups[x.itemType] = groups[x.itemType] || []).push(x));
    return Object.keys(groups).map(t => '<h3 class="g-h">'+(TYPE_LABEL[t]||t)+'</h3><div class="grid g4">'+groups[t].map(x => { const it = findItem(t, x.itemId); return it ? '<article class="card mini">'+ph(it)+'<div class="card-b"><div class="card-top"><a href="'+TYPE_LINK[t](it.id)+'"><h4>'+esc(it.n)+'</h4></a>'+favBtn(t, it.id, it.n)+'</div></div></article>' : ''; }).join('')+'</div>').join('');
  }
  if (tab === 'trips') {
    const t = await NE.db.trips.list();
    const tripCard=x=>{const stops=(x.stops||[]).map(dest).filter(Boolean),e=NE.tripTools.estimate(x);const cover=stops[0];return '<article class="trip glass saved-trip" data-trip="'+esc(x.id)+'"><div class="saved-trip-hero">'+(cover?ph(cover):'<div class="trip-cover-fallback">Nepal Explorer · Your journey</div>')+'<div class="saved-trip-title"><span class="eyebrow">'+(x.start?esc(x.start)+(x.end?' → '+esc(x.end):''):'Flexible dates')+' · '+e.duration+' days</span><h3>'+esc(x.title)+'</h3><strong>'+NE.tripTools.money(e.total)+' estimated total</strong><p>'+e.people+' traveller'+(e.people===1?'':'s')+' · '+esc(e.mode)+'</p></div></div><details class="saved-trip-details"><summary>View itinerary, destinations &amp; budget</summary><div class="saved-trip-content">'+NE.tripTools.budget(x)+'<h4>Selected destinations</h4>'+(stops.length?'<div class="trip-stop-grid">'+stops.map((d,i)=>'<article class="trip-stop"><a href="#/detail/'+encodeURIComponent(d.id)+'?type=destination">'+ph(d)+'</a><div><span class="eyebrow">Stop '+(i+1)+'</span><h4><a href="#/detail/'+encodeURIComponent(d.id)+'?type=destination">'+esc(d.n)+'</a></h4><p>'+esc(d.r)+'</p><p>'+esc((d.see||[]).slice(0,3).join(' · '))+'</p><p><b>Getting there:</b> '+esc(NE.tripTools.transport(d.id))+'</p><a class="more" href="#/detail/'+encodeURIComponent(d.id)+'?type=destination">Read &amp; watch →</a></div></article>').join('')+'</div>':'<p>No stops were stored for this older plan. Edit the trip to choose destinations.</p>')+(x.preset&&NE.TRIPS[x.preset]?'<h4>Suggested schedule</h4><ol class="trip-schedule">'+NE.TRIPS[x.preset].map(v=>'<li><b>'+esc(v[0])+'</b> · '+esc(v[1])+'</li>').join('')+'</ol>':'<p class="small muted">Stops are shown in selection order, not an optimized day-by-day route. Confirm transfers and travel time before booking.</p>')+(x.notes?'<h4>Trip notes</h4><p class="pre">'+esc(x.notes)+'</p>':'')+NE.guide.tripLink(stops.map(d=>d.id))+NE.tripTools.links()+'</div></details><div class="acts"><button class="btn ghost sm" data-edit-trip="'+esc(x.id)+'">Edit</button><button class="btn ghost sm danger" data-del-trip="'+esc(x.id)+'">Delete</button></div></article>';};
    return '<form class="planner glass" id="tripForm" novalidate><h3 id="tripFormH">New trip</h3><input type="hidden" name="id"><div class="f-row"><label>Trip name<input name="title" required maxlength="80"></label><label>Travellers<input name="travellers" type="number" min="1" max="30" value="1"></label></div><div class="f-row"><label>Start<input name="start" type="date"></label><label>End<input name="end" type="date"></label></div><fieldset><legend>Places</legend><div class="chips">'+NE.DESTINATIONS.map(d => '<label class="chip check"><input type="checkbox" name="stops" value="'+d.id+'"><span>'+d.n+'</span></label>').join('')+'</div></fieldset>'+NE.tripTools.fields()+'<label>Notes<textarea name="notes" rows="3" maxlength="2000"></textarea></label><p class="err" role="alert" id="tripErr"></p><div class="acts"><button class="btn" type="submit">Save trip</button><button class="btn ghost" type="reset">Clear</button></div></form>'
     + (t.length ? '<div class="trips">'+t.map(tripCard).join('')+'</div>'
       : '<p class="empty glass">No trips yet. Create one above, or start from a <a href="#/plan">suggested route</a>.</p>');
  }
  if (tab === 'journal') {
    const j = await NE.db.journal.list();
    return '<form class="planner glass" id="jForm" novalidate><h3 id="jFormH">New entry</h3><input type="hidden" name="id"><div class="f-row"><label>Title<input name="title" required maxlength="100"></label><label>Date<input name="date" type="date" value="'+new Date().toISOString().slice(0,10)+'"></label></div><label>Place<select name="destId"><option value="">Not tied to a place</option>'+NE.DESTINATIONS.map(d => '<option value="'+d.id+'">'+d.n+'</option>').join('')+'</select></label><label>Entry<textarea name="body" rows="6" required maxlength="8000" placeholder="What did you see, eat, hear?"></textarea></label><label class="check"><input type="checkbox" name="isPublic"> Share as a travel story (your first name appears on the Stories page)</label><p class="err" role="alert" id="jErr"></p><div class="acts"><button class="btn" type="submit">Save entry</button><button class="btn ghost" type="reset">Clear</button></div></form>'
     + (j.length ? '<div class="journal">'+j.map(x => '<article class="entry glass"><span class="eyebrow">'+esc(x.date)+(x.destId&&dest(x.destId)?' · '+dest(x.destId).n:'')+(x.isPublic?' · Shared':' · Private')+'</span><h3>'+esc(x.title)+'</h3><p class="pre">'+esc(x.body)+'</p><div class="acts"><button class="btn ghost sm" data-edit-j="'+x.id+'">Edit</button><button class="btn ghost sm danger" data-del-j="'+x.id+'">Delete</button></div></article>').join('')+'</div>'
       : '<p class="empty glass">Your journal is empty. Write your first entry above.</p>');
  }
  if (tab === 'profile') {
    return '<form class="planner glass narrow" id="pForm" novalidate><h3>Your details</h3><label>Name<input name="name" value="'+esc(u.name)+'" required maxlength="60"></label>'+countryField(u.country,true)+'<label>Email<input value="'+esc(u.email)+'" disabled></label><p class="err" role="alert" id="pErr"></p><div class="acts"><button class="btn" type="submit">Save changes</button><button class="btn ghost" type="button" id="logout">Log out</button></div><p class="muted small">Member since '+esc((u.createdAt||'').slice(0,10))+'. This demo stores your data in this browser only.</p></form>';
  }
  return '';
}
V.dashboard = { title: 'Dashboard', auth: true, render: async r => {
  const tab = TABS.some(t => t[0] === r.arg) ? r.arg : 'overview', u = NE.auth.user();
  return '<section class="wrap dash"><header class="dash-h"><span class="eyebrow">Dashboard</span><h1>Namaste, '+esc(u.name.split(' ')[0])+'</h1></header><nav class="dtabs" aria-label="Dashboard sections">'
   + TABS.map(t => '<a href="#/dashboard/'+t[0]+'"'+(t[0]===tab?' aria-current="page"':'')+'>'+t[1]+'</a>').join('') + '</nav><div id="dbody">'+await dashBody(tab)+'</div></section>';
 }, mount(r){
  const body = $('#dbody'), tab = r.arg || 'overview', refresh = async () => { body.innerHTML = await dashBody(tab); after(body); bindDash(); };
  function fill(f, x){ Object.entries(x).forEach(([k,v]) => { if (!f[k] || k === 'stops') return; f[k].type === 'checkbox' ? f[k].checked = !!v : f[k].value = v; }); }
  function bindDash(){
    const tf = $('#tripForm');
    if (tf) {
      NE.tripTools.preview(tf);
      if (r.params.get('from') === 'saved') NE.db.saved.list().then(s => s.forEach(x => { const c = $('input[name=stops][value="'+x.destId+'"]', tf); if (c) c.checked = true; })).then(()=>NE.tripTools.preview(tf));
      tf.onsubmit = async e => { e.preventDefault(); const err = $('#tripErr'); err.textContent = '';
        if (!tf.title.value.trim()) { err.textContent = 'Give your trip a name.'; return tf.title.focus(); }
        if (tf.start.value && tf.end.value && tf.end.value < tf.start.value) { err.textContent = 'The end date is before the start date.'; return tf.end.focus(); }
        const stops=$$('input[name=stops]:checked',tf).map(i=>i.value);if(!stops.length){err.textContent='Choose at least one destination.';return;}if(!tf.checkValidity()){tf.reportValidity();return;}const data = { title: tf.title.value.trim(), start: tf.start.value, end: tf.end.value, travellers: tf.travellers.value, stops, notes: tf.notes.value, ...NE.tripTools.fromForm(tf), preset:null };
        tf.id.value ? await NE.db.trips.update(tf.id.value, data) : await NE.db.trips.create(data); toast('Trip saved'); refresh(); };
      tf.onreset = () => { $('#tripFormH').textContent = 'New trip'; tf.id.value = ''; };
    }
    const jf = $('#jForm');
    if (jf) { jf.onsubmit = async e => { e.preventDefault(); const err = $('#jErr'); err.textContent = '';
        if (!jf.title.value.trim() || !jf.body.value.trim()) { err.textContent = 'Add a title and some words.'; return (jf.title.value.trim() ? jf.body : jf.title).focus(); }
        const data = { title: jf.title.value.trim(), body: jf.body.value, date: jf.date.value, destId: jf.destId.value, isPublic: jf.isPublic.checked };
        jf.id.value ? await NE.db.journal.update(jf.id.value, data) : await NE.db.journal.create(data); toast(data.isPublic ? 'Entry saved and shared on Stories' : 'Entry saved'); refresh(); };
      jf.onreset = () => { $('#jFormH').textContent = 'New entry'; jf.id.value = ''; }; }
    const pf = $('#pForm');
    if (pf) { pf.onsubmit = async e => { e.preventDefault(); if (pf.name.value.trim().length < 2) { $('#pErr').textContent = 'Enter your name.'; return; } await NE.auth.updateProfile({ name: pf.name.value.trim(), country: pf.country.value.trim() }); toast('Profile updated'); };
      $('#logout').onclick = async () => { await NE.auth.logout(); toast('You’re logged out.'); location.hash = '#/'; }; }
  }
  body.onclick = async e => {
    const hero=e.target.closest('.saved-trip-hero');if(hero){const d=hero.closest('.saved-trip').querySelector('.saved-trip-details');d.open=!d.open;return;}
    const dt = e.target.closest('[data-del-trip]'), et = e.target.closest('[data-edit-trip]'), dj = e.target.closest('[data-del-j]'), ej = e.target.closest('[data-edit-j]');
    if (dt && confirm('Delete this trip? This can’t be undone.')) { await NE.db.trips.remove(dt.dataset.delTrip); toast('Trip deleted'); refresh(); }
    if (dj && confirm('Delete this journal entry? This can’t be undone.')) { await NE.db.journal.remove(dj.dataset.delJ); toast('Entry deleted'); refresh(); }
    if (et) { const x = (await NE.db.trips.list()).find(t => t.id === et.dataset.editTrip), f = $('#tripForm'); fill(f,{days:7,style:'standard',transport:'mixed',extra:0,...x}); $$('input[name=stops]', f).forEach(c => c.checked = (x.stops||[]).includes(c.value));NE.tripTools.preview(f); $('#tripFormH').textContent = 'Edit trip'; f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); f.title.focus(); }
    if (ej) { const x = (await NE.db.journal.list()).find(t => t.id === ej.dataset.editJ), f = $('#jForm'); fill(f, x); $('#jFormH').textContent = 'Edit entry'; f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); f.title.focus(); }
  };
  bindDash();
 }};

 return {closeShutters, openShutters};
};

