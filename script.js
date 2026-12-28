(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();
  const menu = $('.menu'), nav = $('#nav');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); menu.textContent = open ? '×' : '☰'; });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
  const brands = {
    scholar: ['Google Scholar','https://cdn.simpleicons.org/googlescholar/4285F4'],
    researchgate: ['ResearchGate','https://cdn.simpleicons.org/researchgate/00CCBB'],
    orcid: ['ORCID','https://cdn.simpleicons.org/orcid/A6CE39'],
    scopus: ['Scopus','https://cdn.simpleicons.org/scopus/E9711C'],
    linkedin: ['LinkedIn','https://cdn.simpleicons.org/linkedin/0A66C2'],
    github: ['GitHub','https://cdn.simpleicons.org/github/181717'],
    huggingface: ['Hugging Face','https://cdn.simpleicons.org/huggingface/FFD21E']
  };
  const profileRoot = $('#profile-links');
  Object.entries(brands).forEach(([key,[label,icon]]) => { const url = window.SITE_PROFILES?.[key]; const el = url ? document.createElement('a') : document.createElement('span'); el.className = 'profile-chip' + (url ? '' : ' unavailable'); if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer';} el.title = url ? `Open ${label} profile in a new tab` : `${label} profile URL needs to be added`; el.innerHTML = `<img src="${icon}" alt="" loading="lazy"><span>${label}</span>`; profileRoot.append(el); });
  const blog = window.SITE_PROFILES?.blog; if(blog){$('#blog-link').href=blog;$('#blog-link').hidden=false;}
  const filterButtons = $$('.tabs button[data-filter]'), pubs = $$('#pub-list article'), search = $('#pub-search'); let filter='all';
  function filterPubs(){let q=search.value.toLowerCase();let count=0;pubs.forEach(p=>{let show=(filter==='all'||p.dataset.type===filter)&&p.textContent.toLowerCase().includes(q);p.hidden=!show;if(show)count++;});$('#empty-pubs').hidden=count>0;}
  filterButtons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;filterButtons.forEach(x=>x.classList.toggle('active',x===b));filterPubs();}));search.addEventListener('input',filterPubs);
  const certButtons=$$('.cert-tabs button'), certs=$$('#cert-grid article');certButtons.forEach(b=>b.addEventListener('click',()=>{certButtons.forEach(x=>x.classList.toggle('active',x===b));certs.forEach(c=>c.hidden=b.dataset.certFilter!=='all'&&c.dataset.category!==b.dataset.certFilter);}));
  const lightbox=$('#lightbox');$$('.cert-image').forEach(b=>b.addEventListener('click',()=>{const img=$('img',lightbox);img.src=b.dataset.full;img.alt=$('img',b).alt;lightbox.classList.add('show');lightbox.setAttribute('aria-hidden','false');}));function closeLightbox(){lightbox.classList.remove('show');lightbox.setAttribute('aria-hidden','true');}$('.lightbox-close').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
  fetch('assets/gallery/gallery.json').then(r=>r.json()).then(items=>{const root=$('#photo-grid');items.forEach(item=>{const figure=document.createElement('figure');figure.innerHTML=`<img loading="lazy" src="assets/gallery/${encodeURIComponent(item.file)}" alt="${String(item.alt||'Personal photograph').replace(/[&<>"']/g,'')}"/><figcaption>${String(item.caption||'').replace(/[&<>"']/g,'')}</figcaption>`;root.append(figure);});if(!items.length)root.innerHTML='<p class="gallery-empty">Personal photographs will appear here.</p>';}).catch(()=>{$('#photo-grid').innerHTML='<p class="gallery-empty">Add images and filenames to gallery.json to populate this gallery.</p>';});
})();
