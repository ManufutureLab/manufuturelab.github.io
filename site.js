tailwind.config={theme:{extend:{fontFamily:{sans:['Inter','system-ui','sans-serif']},colors:{navy:'#0F172A',brand:'#2563EB',soft:'#F8FAFC'}}}};

/* ===== EDIT LAB DETAILS HERE (used on every page: footer, email/Scholar/LinkedIn/CV buttons, Join Us form) ===== */
const LAB={
  email:'abbas.hussain@pnec.nust.edu.pk',        // placeholder: confirm the official address
  scholar:'https://scholar.google.com/',          // paste Dr. Abbas's Google Scholar profile link
  linkedin:'https://www.linkedin.com/',           // paste LinkedIn profile link
  cv:'#',                                         // e.g. 'papers/CV.pdf' after uploading the file
  form:'https://forms.gle/YOUR-FORM-ID',          // paste the Google Form link for FYP / internship applications
  place:'NUST PNEC, Karachi, Pakistan'
};

/* ===== EDIT MENU HERE (the same links show in the header on every page) ===== */
const NAV=[['Home','index.html'],['Research','research.html'],['Facilities','research.html#facilities'],['People','team.html'],['Publications','publications.html']];

document.addEventListener('DOMContentLoaded',()=>{
  const here=location.pathname.split('/').pop()||'index.html';
  const links=NAV.map(([t,h])=>`<a href="${h}" class="hover:text-brand ${h===here?'text-brand':''}">${t}</a>`).join('');
  document.getElementById('site-header').innerHTML=`
  <div class="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
      <a href="index.html" class="flex items-center gap-2 text-lg font-bold text-navy"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white"><i data-lucide="cog" class="h-5 w-5"></i></span>Manufuture <span class="text-brand">Lab</span></a>
      <div class="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">${links}<a href="index.html#join" class="btn btn-blue !py-2">Join Us</a></div>
      <button id="menuBtn" class="p-2 text-navy lg:hidden" aria-label="Menu"><i data-lucide="menu" class="h-6 w-6"></i></button>
    </nav>
    <div id="mobileMenu" class="hidden border-t border-slate-200 bg-white lg:hidden"><div class="flex flex-col gap-3 px-6 py-4 text-sm font-medium text-slate-600">${links}<a href="index.html#join" class="btn btn-blue">Join Us</a></div></div>
  </div>`;
  document.getElementById('site-footer').innerHTML=`
  <div class="bg-navy text-slate-400"><div class="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 text-sm">
    <div><p class="text-lg font-bold text-white">Manufuture <span class="text-blue-400">Lab</span></p><p class="mt-2">Smart manufacturing, additive processes and digital twins.<br>${LAB.place}</p></div>
    <div><p class="font-semibold text-white">Quick links</p><div class="mt-2 flex flex-col gap-1">${links}</div></div>
    <div><p class="font-semibold text-white">Contact</p><div class="mt-2 flex flex-col gap-1"><a class="hover:text-white" href="mailto:${LAB.email}">${LAB.email}</a><a class="hover:text-white" href="${LAB.scholar}" target="_blank" rel="noopener">Google Scholar</a></div></div>
  </div><p class="border-t border-slate-800 py-5 text-center text-xs">&copy; ${new Date().getFullYear()} Manufuture Lab, NUST PNEC. All rights reserved.</p></div>`;

  // Fill links from LAB:  <a data-lab="scholar">  (add data-text to also show the value as text)
  document.querySelectorAll('[data-lab]').forEach(a=>{const k=a.dataset.lab;a.href=k==='email'?'mailto:'+LAB.email:LAB[k];if(String(LAB[k]).startsWith('http'))a.target='_blank';if('text' in a.dataset)a.textContent=LAB[k];});
  document.getElementById('menuBtn').onclick=()=>document.getElementById('mobileMenu').classList.toggle('hidden');
  // Publication filter + BibTeX toggle
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');
    document.querySelectorAll('[data-type]').forEach(i=>i.classList.toggle('hidden-item',b.dataset.filter!=='all'&&i.dataset.type!==b.dataset.filter));});
  document.querySelectorAll('[data-bib]').forEach(b=>b.onclick=()=>b.closest('article').querySelector('.bib').classList.toggle('hidden'));
  document.querySelectorAll('.year').forEach(y=>y.textContent=new Date().getFullYear());
  lucide.createIcons();
});
