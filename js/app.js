const regions = [
  {id:'tashkent', name:'Toshkent', coords:[41.2995,69.2401]},
  {id:'samarqand', name:'Samarqand', coords:[39.6542,66.9597]},
  {id:'bukhara', name:'Buxoro', coords:[39.7671,64.4236]},
  {id:'namangan', name:'Namangan', coords:[41.0096,71.6451]},
  {id:'fergana', name:'Fargʻona', coords:[40.3894,71.7841]},
  {id:'xorazm', name:'Xorazm', coords:[41.5671,60.6136]},
  {id:'navoi', name:'Navoiy', coords:[40.1000,65.3667]},
  {id:'jizzakh', name:'Jizzax', coords:[40.1157,67.8307]},
  {id:'qashqadaryo', name:'Qashqadaryo', coords:[38.8970,66.8381]},
  {id:'surxondaryo', name:'Surxondaryo', coords:[37.8333,67.7833]},
  {id:'sirdaryo', name:'Sirdaryo', coords:[40.3833,68.7667]},
  {id:'andijon', name:'Andijon', coords:[40.7822,72.3442]},
  {id:'karakalpak', name:'Qoraqalpog‘iston', coords:[42.8436,59.6190]}
];

const ambassadors = [
  {id:'a1', name:'Aziza (Samarkand)', region:'samarqand', photo:'https://picsum.photos/seed/aziza/800/600', bio:'Guide & photographer — samarkand heritage', phone:'+998901234561', social:{instagram:'@aziza'}},
  {id:'a2', name:'Diyor (Buxoro)', region:'bukhara', photo:'https://picsum.photos/seed/diyor/800/600', bio:'Local history specialist', phone:'+998901234562', social:{telegram:'@diyor'}},
  {id:'a3', name:'Nilufar (Toshkent)', region:'tashkent', photo:'https://picsum.photos/seed/nilufar/800/600', bio:'Food & cafes curator', phone:'+998901234563'},
  {id:'a4', name:'Bek (Namangan)', region:'namangan', photo:'https://picsum.photos/seed/bek/800/600', bio:'Hiking & mountain trips', phone:'+998901234564'},
  {id:'a5', name:'Gulnoza (Andijon)', region:'andijon', photo:'https://picsum.photos/seed/gulnoza/800/600', bio:'Cultural tours', phone:'+998901234565'},
  {id:'a6', name:'Samandar (Fargʻona)', region:'fergana', photo:'https://picsum.photos/seed/sam/800/600', bio:'Artisan & silk contacts', phone:'+998901234566'},
  {id:'a7', name:'Madina (Navoiy)', region:'navoi', photo:'https://picsum.photos/seed/madina/800/600', bio:'Desert & eco trips', phone:'+998901234567'},
  {id:'a8', name:'Rustam (Xorazm)', region:'xorazm', photo:'https://picsum.photos/seed/rustam/800/600', bio:'Museum specialist', phone:'+998901234568'}
];
const businesses = [
  {id:'b1', name:'Choyxona Samarkand', category:'restaurant', region:'samarqand', photo:'https://picsum.photos/seed/b1/800/600', phone:'+998901111111', price:'€', info:'Traditional tea house with local sweets', apps:['Telegram']},
  {id:'b2', name:'Artisan Buxoro', category:'local shop', region:'bukhara', photo:'https://picsum.photos/seed/b2/800/600', phone:'+998902222222', price:'$$', info:'Handmade suvenirs & ceramics'},
  {id:'b3', name:'Xorazm Museum', category:'entertainment', region:'xorazm', photo:'https://picsum.photos/seed/b3/800/600', phone:'+998903333333', price:'€', info:'Regional history museum'},
  {id:'b4', name:'Tashkent Metro Info', category:'transport', region:'tashkent', photo:'https://picsum.photos/seed/b4/800/600', phone:'+998904444444', price:'—', info:'Metro lines, timings; card payments accepted'},
  {id:'b5', name:'Fergana Silk Shop', category:'local shop', region:'fergana', photo:'https://picsum.photos/seed/b5/800/600', phone:'+998905555555', price:'$$', info:'Silk scarves & fabrics'},
  {id:'b6', name:'Samarkand Museum Cafe', category:'restaurant', region:'samarqand', photo:'https://picsum.photos/seed/b6/800/600', phone:'+998906666666', price:'€', info:'Cafe inside museum complex'},
  {id:'b7', name:'Andijon Tram Info', category:'transport', region:'andijon', photo:'https://picsum.photos/seed/b7/800/600', phone:'+998907777777', price:'—', info:'Local tram & bus routes'},
  {id:'b8', name:'Navoi Desert Tours', category:'entertainment', region:'navoi', photo:'https://picsum.photos/seed/b8/800/600', phone:'+998908888888', price:'$$$', info:'4x4 desert excursions'},
  {id:'b9', name:'Tashkent Bus Info', category:'transport', region:'tashkent', photo:'https://picsum.photos/seed/bus/800/600', phone:'+998901212121', price:'—', info:'City bus routes and fares', apps:['Website']},
  {id:'b10', name:'Yandex Taxi (Tashkent)', category:'transport', region:'tashkent', photo:'https://picsum.photos/seed/taxi/800/600', phone:'+998901010101', price:'€€', info:'Taxi booking via app', apps:['Yandex Go','Telegram']},
  {id:'b11', name:'Museum of Applied Arts', category:'entertainment', region:'tashkent', photo:'https://picsum.photos/seed/museum/800/600', phone:'+998901313131', price:'€€', info:'Decorative arts museum'},
  {id:'b12', name:'Khiva Craft Workshop', category:'local shop', region:'xorazm', photo:'https://picsum.photos/seed/khiva/800/600', phone:'+998909090909', price:'$$', info:'Wood carving & crafts', apps:['Instagram']}
];

/* ---------- Init UI ---------- */
document.getElementById('year').innerText = new Date().getFullYear();

/* Populate region filter */
const regionSelect = document.getElementById('filter-region');
regions.forEach(r=>{
  const opt = document.createElement('option'); opt.value=r.id; opt.textContent=r.name; regionSelect.appendChild(opt);
});

/* Initialize Leaflet map */
const map = L.map('map', {zoomControl:true, attributionControl:true}).setView([41.0,64.6], 5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:18, attribution:'© OpenStreetMap'}).addTo(map);

/* Add region markers */
regions.forEach(r=>{
  const marker = L.marker(r.coords).addTo(map);
  marker.bindPopup(`<strong>${r.name}</strong><br><button onclick="openRegion('${r.id}')">Explore region</button>`);
});

/* Render items */
function renderAmbassadors(filterRegion=''){
  const grid = document.getElementById('amb-grid'); grid.innerHTML='';
  const list = ambassadors.filter(a=> filterRegion? a.region===filterRegion : true);
  list.forEach(a=>{
    const el = document.createElement('div'); el.className='card';
    el.innerHTML = `<img src="${a.photo}" alt="${a.name}"><div class="card-body"><h3 style="margin:6px 0">${a.name}</h3><div class="small">${regions.find(r=>r.id===a.region)?.name || a.region} · ${a.bio}</div><div style="margin-top:8px"><strong>Tel:</strong> ${a.phone || '—'}</div></div>`;
    grid.appendChild(el);
  });
}

function renderBusinesses(region='', category=''){
  const grid = document.getElementById('biz-grid'); grid.innerHTML='';
  const list = businesses.filter(b=>{
    return (region ? b.region===region : true) && (category ? b.category===category : true);
  });
  if(list.length===0){
    grid.innerHTML = `<div class="card" style="padding:18px">Hech narsa topilmadi.</div>`;
    return;
  }
  list.forEach(b=>{
    const el = document.createElement('div'); el.className='card';
    const appsHtml = b.apps && b.apps.length ? `<div class="badges">${b.apps.map(a=>`<span class=\"pill\">${a}</span>`).join('')}</div>` : '';
    el.innerHTML = `<img src="${b.photo}" alt="${b.name}"><div class="card-body"><h3 style="margin:6px 0">${b.name} <span class="pill" style="float:right">${b.price}</span></h3><div class="small">${b.category} · ${regions.find(r=>r.id===b.region)?.name || b.region}</div><div style="margin-top:8px"><strong>Tel:</strong> ${b.phone}</div><p class="small" style="margin-top:8px">${b.info}</p>${appsHtml}</div>`;
    grid.appendChild(el);
  });
}

function renderShops(filterRegion=''){
  const grid = document.getElementById('shops-grid'); if(!grid) return; grid.innerHTML='';
  const list = businesses.filter(b=> b.category==='local shop' && (filterRegion? b.region===filterRegion : true));
  if(list.length===0){
    grid.innerHTML = `<div class="card" style="padding:18px">Hech qanday do‘kon topilmadi.</div>`;
    return;
  }
  list.forEach(b=>{
    const el = document.createElement('div'); el.className='card';
    const appsHtml = b.apps && b.apps.length ? `<div class="badges">${b.apps.map(a=>`<span class=\"pill\">${a}</span>`).join('')}</div>` : '';
    el.innerHTML = `<img src="${b.photo}" alt="${b.name}"><div class="card-body"><h3 style="margin:6px 0">${b.name} <span class="pill" style="float:right">${b.price}</span></h3><div class="small">Local shop · ${regions.find(r=>r.id===b.region)?.name || b.region}</div><div style="margin-top:8px"><strong>Tel:</strong> ${b.phone}</div><p class="small" style="margin-top:8px">${b.info}</p>${appsHtml}</div>`;
    grid.appendChild(el);
  });
}

/* Initial render */
renderAmbassadors();
renderBusinesses();
renderShops();

/* Filters behavior */
document.getElementById('filter-region').addEventListener('change', (e)=>{
  const val = e.target.value;
  const cat = document.getElementById('filter-cat').value;
  renderAmbassadors(val);
  renderBusinesses(val, cat);
  renderShops(val);
});
document.getElementById('filter-cat').addEventListener('change', (e)=>{
  const cat = e.target.value;
  const reg = document.getElementById('filter-region').value;
  renderBusinesses(reg, cat);
  renderShops(reg);
});
document.getElementById('clear-filters').addEventListener('click', ()=>{
  document.getElementById('filter-region').value='';
  document.getElementById('filter-cat').value='';
  renderAmbassadors();
  renderBusinesses();
  renderShops();
});

/* openRegion used by popup button */
function openRegion(id){
  const r = regions.find(x=>x.id===id);
  if(!r) return;
  map.setView(r.coords, 8, {animate:true});
  document.getElementById('filter-region').value = id;
  renderAmbassadors(id);
  renderBusinesses(id, document.getElementById('filter-cat').value);
  renderShops(id);
}

/* Gallery modal + Uploads */
const galleryItems = [
  'https://picsum.photos/seed/g1/1200/800',
  'https://picsum.photos/seed/g2/1200/800',
  'https://picsum.photos/seed/g3/1200/800',
  'https://picsum.photos/seed/g4/1200/800',
  'https://picsum.photos/seed/g5/1200/800',
  'https://picsum.photos/seed/g6/1200/800',
  'https://picsum.photos/seed/g7/1200/800',
  'https://picsum.photos/seed/g8/1200/800',
  'https://picsum.photos/seed/g9/1200/800',
  'https://picsum.photos/seed/g10/1200/800',
  'https://picsum.photos/seed/g11/1200/800',
  'https://picsum.photos/seed/g12/1200/800'
];
const galleryGrid = document.getElementById('gallery-grid');
const modal = document.getElementById('modal');

function renderGallery(){
  galleryGrid.innerHTML = '';
  const uploads = JSON.parse(localStorage.getItem('eu_gallery_uploads')||'[]');
  const all = [...uploads, ...galleryItems];
  all.forEach(item=>{
    const wrap = document.createElement('div');
    if(typeof item === 'string'){
      const i = document.createElement('img'); i.src=item; i.style.width='100%'; i.style.height='180px'; i.style.objectFit='cover';
      wrap.appendChild(i);
    } else {
      // item: {type:'image'|'video', src: dataUrl}
      if(item.type==='video'){
        const v = document.createElement('video'); v.src=item.src; v.controls=true; v.style.width='100%'; v.style.height='180px'; v.style.objectFit='cover';
        wrap.appendChild(v);
      } else {
        const i = document.createElement('img'); i.src=item.src; i.style.width='100%'; i.style.height='180px'; i.style.objectFit='cover';
        wrap.appendChild(i);
      }
    }
    galleryGrid.appendChild(wrap);
  });
}

renderGallery();

document.getElementById('open-gallery').addEventListener('click', ()=> modal.classList.add('open'));
document.getElementById('close-modal').addEventListener('click', ()=> modal.classList.remove('open'));
modal.addEventListener('click', (e)=> { if(e.target===modal) modal.classList.remove('open'); });

// Gallery upload handling (localStorage, client-only)
const galleryInput = document.getElementById('gallery-input');
const galleryUploadBtn = document.getElementById('upload-gallery-btn');
if(galleryUploadBtn && galleryInput){
  galleryUploadBtn.addEventListener('click', ()=> galleryInput.click());
  galleryInput.addEventListener('change', async ()=>{
    const files = Array.from(galleryInput.files||[]);
    if(files.length===0) return;
    const existing = JSON.parse(localStorage.getItem('eu_gallery_uploads')||'[]');
    for(const file of files){
      const dataUrl = await fileToDataUrl(file);
      const type = file.type.startsWith('video') ? 'video' : 'image';
      existing.unshift({type, src:dataUrl, ts: Date.now()});
    }
    localStorage.setItem('eu_gallery_uploads', JSON.stringify(existing.slice(0,60)));
    galleryInput.value = '';
    renderGallery();
  });
}

/* Stories (client-only) */
const storiesStrip = document.getElementById('stories-strip');
const addStoryBtn = document.getElementById('add-story-btn');
const storyInput = document.getElementById('story-input');
const storyModal = document.getElementById('story-modal');
const storyViewer = document.getElementById('story-viewer');
const closeStoryModal = document.getElementById('close-story-modal');

function renderStories(){
  if(!storiesStrip) return;
  storiesStrip.innerHTML = '';
  const stories = JSON.parse(localStorage.getItem('eu_stories')||'[]');
  if(stories.length===0){
    const placeholder = document.createElement('div');
    placeholder.className='small';
    placeholder.textContent = 'Hozircha story yo\'q — birinchi bo\'ling!';
    storiesStrip.appendChild(placeholder);
    return;
  }
  stories.forEach((s, idx)=>{
    const avatar = document.createElement('div'); avatar.className='story-avatar'; avatar.title = 'Ko\'rish';
    if(s.type==='video'){
      const v = document.createElement('video'); v.src=s.src; v.muted=true; v.playsInline=true; avatar.appendChild(v);
    } else {
      const i = document.createElement('img'); i.src=s.src; avatar.appendChild(i);
    }
    const b = document.createElement('div'); b.className='badge'; b.textContent = new Date(s.ts).toLocaleDateString(); avatar.appendChild(b);
    avatar.addEventListener('click', ()=> openStory(idx));
    storiesStrip.appendChild(avatar);
  });
}

function openStory(index){
  const stories = JSON.parse(localStorage.getItem('eu_stories')||'[]');
  const s = stories[index]; if(!s) return;
  storyViewer.innerHTML='';
  if(s.type==='video'){
    const v = document.createElement('video'); v.src=s.src; v.controls=true; v.autoplay=true; v.playsInline=true; storyViewer.appendChild(v);
  } else {
    const i = document.createElement('img'); i.src=s.src; storyViewer.appendChild(i);
  }
  storyModal.classList.add('open');
}

if(addStoryBtn && storyInput){
  addStoryBtn.addEventListener('click', ()=> storyInput.click());
  storyInput.addEventListener('change', async ()=>{
    const files = Array.from(storyInput.files||[]);
    if(files.length===0) return;
    const existing = JSON.parse(localStorage.getItem('eu_stories')||'[]');
    for(const file of files){
      const dataUrl = await fileToDataUrl(file);
      const type = file.type.startsWith('video') ? 'video' : 'image';
      existing.unshift({type, src:dataUrl, ts: Date.now()});
    }
    localStorage.setItem('eu_stories', JSON.stringify(existing.slice(0,50)));
    storyInput.value = '';
    renderStories();
  });
}

if(closeStoryModal){
  closeStoryModal.addEventListener('click', ()=> storyModal.classList.remove('open'));
  storyModal.addEventListener('click', (e)=> { if(e.target===storyModal) storyModal.classList.remove('open'); });
}

renderStories();

async function fileToDataUrl(file){
  return await new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onload = ()=> resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* Feedback (localStorage) */
const form = document.getElementById('feedback-form');
const reviewsList = document.getElementById('reviews-list');

function loadReviews(){
  const data = JSON.parse(localStorage.getItem('eu_reviews')||'[]');
  reviewsList.innerHTML = '';
  if(data.length===0){ reviewsList.innerHTML = '<div class="card" style="padding:12px">Hech qanday fikr yo‘q — birinchi bo‘ling!</div>'; return;}
  data.slice().reverse().forEach(r=>{
    const el = document.createElement('div'); el.className='card'; el.style.padding='10px';
    el.innerHTML = `<strong>${escapeHtml(r.name||'Anonymous')}</strong><div class="small" style="margin-top:6px">${escapeHtml(r.message)}</div><div class="small" style="margin-top:8px;color:var(--muted)">Tel: ${escapeHtml(r.tel||'—')} · ${new Date(r.ts).toLocaleString()}</div>`;
    reviewsList.appendChild(el);
  });
  }
function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, (m)=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m] || m)); }

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(form);
  const name = fd.get('name'), tel = fd.get('tel'), message = fd.get('message');
  const arr = JSON.parse(localStorage.getItem('eu_reviews')||'[]');
  arr.push({name, tel, message, ts: Date.now()});
  localStorage.setItem('eu_reviews', JSON.stringify(arr));
  form.reset();
  loadReviews();
  alert('Rahmat! Fikringiz saqlandi (demo).');
});
loadReviews();

/* Keyboard accessibility: close modals on Escape */
document.addEventListener('keydown', (e)=> {
  if(e.key==='Escape'){
    modal.classList.remove('open');
    if(storyModal) storyModal.classList.remove('open');
  }
});

