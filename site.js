if(window.tailwind)tailwind.config={theme:{extend:{fontFamily:{sans:['Inter','system-ui','sans-serif']},colors:{navy:'#0F172A',brand:'#2563EB',soft:'#F8FAFC'}}}};

/* Menu links (edit here to add a page) */
const NAV=[['Home','index.html'],['Research','research.html'],['Facilities','research.html#facilities'],['People','team.html'],['Publications','publications.html']];

const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ph=(src,t,w,h)=>src||`https://placehold.co/${w}x${h}/E2E8F0/475569?text=${encodeURIComponent(t||'Photo')}`;
const doi=d=>/^https?:/.test(d)?d:'https://doi.org/'+d;
const get=n=>fetch('content/'+n+'.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(n);return r.json()});
const TYPES={journal:'Journal',conference:'Conference',student:'Student Project'};

/* How each list is drawn (layout lives here; the words live in /content/*.json) */
const R={
  news:l=>l.map(n=>`<li class="card flex gap-4 p-4"><span class="tag h-fit shrink-0">${esc(n.date)}</span><span>${esc(n.text)}</span></li>`).join(''),
  education:l=>(l||[]).map(e=>`<li>${esc(e)}</li>`).join(''),
  chips:l=>l.map(a=>`<a href="research.html" class="pill">${esc(a.title)}</a>`).join(''),
  research:l=>l.map(a=>`<article class="card grid overflow-hidden md:grid-cols-[360px_1fr]"><img src="${esc(ph(a.image,a.title,720,540))}" alt="${esc(a.title)}" class="aspect-[4/3] h-full w-full object-cover" loading="lazy"><div class="p-7"><h3 class="flex items-center gap-2 text-xl font-semibold text-navy"><i data-lucide="${esc(a.icon||'layers')}" class="h-5 w-5 shrink-0 text-brand"></i>${esc(a.title)}</h3><p class="mt-3 text-sm leading-relaxed">${esc(a.description)}</p><div class="mt-4 flex flex-wrap gap-2">${(a.links||[]).filter(k=>k.url).map(k=>`<a href="${esc(k.url)}" target="_blank" rel="noopener" class="pill">${esc(k.label||'Paper')}</a>`).join('')}</div></div></article>`).join(''),
  facilities:l=>l.map(f=>`<article class="card overflow-hidden"><img src="${esc(ph(f.image,f.title,800,600))}" alt="${esc(f.title)}" class="aspect-[4/3] w-full object-cover" loading="lazy"><div class="p-6"><h3 class="font-semibold text-navy">${esc(f.title)}</h3><p class="mt-2 text-sm">${esc(f.description)}</p></div></article>`).join(''),
  students:l=>l.map(s=>`<div class="card p-6"><img src="${esc(ph(s.photo,'Photo',200,200))}" alt="" class="h-16 w-16 rounded-full object-cover"><h4 class="mt-4 font-semibold text-navy">${esc(s.name)}</h4><span class="tag">${esc(s.role)}</span><p class="mt-2 text-sm">${esc(s.details)}${s.project?'<br>Project: '+esc(s.project):''}</p></div>`).join(''),
  alumni:l=>l.map(a=>`<tr><td class="p-4">${esc(a.name)}</td><td class="p-4">${esc(a.duration)}</td><td class="p-4">${esc(a.position)}</td></tr>`).join(''),
  publications:l=>[...l].sort((a,b)=>String(b.year).localeCompare(String(a.year))).map(p=>`<article class="card p-6" data-type="${esc(p.type)}"><div class="flex items-center gap-2"><span class="tag">${esc(p.year)}</span><span class="text-xs font-semibold uppercase text-slate-400">${esc(TYPES[p.type]||p.type)}</span></div><h3 class="mt-2 font-semibold text-navy">${esc(p.title)}</h3><p class="mt-1 text-sm">${esc(p.authors)}</p><p class="text-sm italic text-slate-500">${esc(p.venue)}</p><div class="mt-3 flex gap-2">${p.pdf?`<a href="${esc(p.pdf)}" target="_blank" rel="noopener" class="pill">PDF</a>`:''}${p.doi?`<a href="${esc(doi(p.doi))}" target="_blank" rel="noopener" class="pill">DOI</a>`:''}${p.bibtex?'<button class="pill" data-bib>BIB</button>':''}</div>${p.bibtex?`<pre class="bib hidden">${esc(p.bibtex)}</pre>`:''}</article>`).join('')
};

document.addEventListener('DOMContentLoaded',async()=>{
  let S={};try{S=await get('site')}catch(e){console.error('Could not load content/site.json',e)}
  const here=location.pathname.split('/').pop()||'index.html';
  const links=NAV.map(([t,h])=>`<a href="${h}" class="hover:text-brand ${h===here?'text-brand':''}">${t}</a>`).join('');
  document.getElementById('site-header').innerHTML=`<div class="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur"><nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"><a href="index.html" class="flex items-center gap-2 text-lg font-bold text-navy"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white"><i data-lucide="cog" class="h-5 w-5"></i></span>Manufuture <span class="text-brand">Lab</span></a><div class="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">${links}<a href="index.html#join" class="btn btn-blue !py-2">Join Us</a></div><button id="menuBtn" class="p-2 text-navy lg:hidden" aria-label="Menu"><i data-lucide="menu" class="h-6 w-6"></i></button></nav><div id="mobileMenu" class="hidden border-t border-slate-200 bg-white lg:hidden"><div class="flex flex-col gap-3 px-6 py-4 text-sm font-medium text-slate-600">${links}<a href="index.html#join" class="btn btn-blue">Join Us</a></div></div></div>`;
  document.getElementById('site-footer').innerHTML=`<div class="bg-navy text-slate-400"><div class="mx-auto grid max-w-7xl gap-8 px-5 py-12 text-sm sm:px-8 md:grid-cols-3"><div><p class="text-lg font-bold text-white">Manufuture <span class="text-blue-400">Lab</span></p><p class="mt-2">${esc(S.location)}</p></div><div><p class="font-semibold text-white">Quick links</p><div class="mt-2 flex flex-col gap-1">${links}</div></div><div><p class="font-semibold text-white">Contact</p><div class="mt-2 flex flex-col gap-1"><a class="hover:text-white" href="mailto:${esc(S.email)}">${esc(S.email)}</a><a class="hover:text-white" href="${esc(S.scholar)}" target="_blank" rel="noopener">Google Scholar</a></div></div></div><p class="border-t border-slate-800 py-5 text-center text-xs">&copy; ${new Date().getFullYear()} Manufuture Lab, NUST PNEC. All rights reserved.</p></div>`;

  document.querySelectorAll('[data-site]').forEach(el=>{const v=S[el.dataset.site];if(v){el.textContent=v;if('hl' in el.dataset){const w=v.split(' ');el.innerHTML=esc(w.slice(0,-2).join(' '))+' <span class="text-brand">'+esc(w.slice(-2).join(' '))+'</span>'}}});
  document.querySelectorAll('[data-img]').forEach(el=>el.src=ph(S[el.dataset.img],'Photo',400,400));
  document.querySelectorAll('[data-href]').forEach(a=>{const k=a.dataset.href,v=S[k];if(!v){a.classList.add('hidden-item');return}a.href=k==='email'?'mailto:'+v:v;if(/^http/.test(v)){a.target='_blank';a.rel='noopener'}});

  for(const el of document.querySelectorAll('[data-render]')){const n=el.dataset.render;
    try{el.innerHTML=R[n](n==='education'?S.education:await get(n==='chips'?'research':n))}
    catch(e){el.innerHTML='<p class="text-sm text-red-600">Could not load '+n+' content.</p>';console.error(e)}}

  document.getElementById('menuBtn').onclick=()=>document.getElementById('mobileMenu').classList.toggle('hidden');
  document.addEventListener('click',e=>{
    const f=e.target.closest('[data-filter]');
    if(f){document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));f.classList.add('active');
      document.querySelectorAll('[data-type]').forEach(i=>i.classList.toggle('hidden-item',f.dataset.filter!=='all'&&i.dataset.type!==f.dataset.filter))}
    const b=e.target.closest('[data-bib]');if(b)b.closest('article').querySelector('.bib').classList.toggle('hidden');});
  lucide.createIcons();
});
