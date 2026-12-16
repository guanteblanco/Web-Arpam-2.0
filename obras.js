(()=>{const C=window.ARPAM;if(!C||C.url.includes('TU-PROYECTO'))return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yt=u=>(String(u).match(/(?:shorts\/|youtu\.be\/|v=|embed\/)([\w-]{11})/)||[])[1];
function card(o){const im=o.imagenes||[],n=im.length,reels=(o.reels||[]).map(yt).filter(Boolean);
const el=document.createElement('div');el.className='project-card visible';
el.dataset.category=o.categoria+' '+(o.tipo||'').toLowerCase();
el.innerHTML=`<div class="project-gallery"><div class="gallery-slides">${im.map(u=>`<div class="gallery-slide"><img src="${esc(u)}" alt="${esc(o.titulo)}" loading="lazy"></div>`).join('')}</div><div class="gallery-nav"><button class="gallery-btn" data-d="-1">‹</button><button class="gallery-btn" data-d="1">›</button></div><div class="gallery-dots"></div>${o.potencia?`<span class="project-badge">${esc(o.potencia)}</span>`:''}</div><div class="project-meta"><span class="project-type">${o.categoria=='cargadores'?'Cargador EV':esc(o.tipo)}</span>${o.potencia?`<span class="project-power">${esc(o.potencia)}</span>`:''}</div><h3>${esc(o.titulo)}</h3><p>${esc(o.descripcion)}</p><div class="project-tags">${(o.etiquetas||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>${reels.map((id,i)=>`<button class="reel-btn" data-id="${id}">▶ Ver reel${reels.length>1?' '+(i+1):''}</button> `).join('')}`;
const s=el.querySelector('.gallery-slides'),dots=el.querySelector('.gallery-dots');let i=0;
const go=k=>{i=(k+n)%n;s.style.transform=`translateX(-${i*100}%)`;[...dots.children].forEach((d,j)=>d.classList.toggle('active',j==i))};
for(let j=0;j<n;j++){const d=document.createElement('div');d.className='dot'+(j?'':' active');d.onclick=()=>go(j);dots.appendChild(d)}
if(n<2)el.querySelector('.gallery-nav').style.display=dots.style.display='none';
el.querySelectorAll('.gallery-btn').forEach(b=>b.onclick=()=>go(i+ +b.dataset.d));return el}
fetch(`${C.url}/rest/v1/obras?select=*&order=creado.desc`,{headers:{apikey:C.key}}).then(r=>r.ok?r.json():[]).then(l=>{const g=document.getElementById('projectsGrid');l.forEach(o=>g.appendChild(card(o)))}).catch(()=>{});})();
// Reels: modal (funciona también con botones .reel-btn escritos a mano)
(()=>{const m=document.createElement('div');m.className='reel-modal';m.innerHTML='<div class="reel-box"><button class="reel-close">×</button><div id="reelFrame" style="width:100%;height:100%"></div></div>';document.body.appendChild(m);
const f=m.querySelector('#reelFrame'),close=()=>{m.classList.remove('open');f.innerHTML=''};
m.onclick=e=>{if(e.target==m||e.target.className=='reel-close')close()};
document.addEventListener('keydown',e=>e.key=='Escape'&&close());
document.addEventListener('click',e=>{const b=e.target.closest('.reel-btn');if(!b)return;f.innerHTML=`<iframe src="https://www.youtube.com/embed/${b.dataset.id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;m.classList.add('open')})})();
// Reels en proyectos escritos a mano: <div class="project-card" data-reel="enlace de YouTube Shorts">
document.querySelectorAll('.project-card[data-reel]').forEach(c=>{const ids=c.dataset.reel.split(/[\s,]+/).map(u=>(u.match(/(?:shorts\/|youtu\.be\/|v=|embed\/)([\w-]{11})/)||[])[1]).filter(Boolean);
ids.forEach((id,i)=>{const b=document.createElement('button');b.className='reel-btn';b.dataset.id=id;b.textContent='▶ Ver reel'+(ids.length>1?' '+(i+1):'');c.appendChild(b)})});
