/* ===== ProgreX · moteur commun (icônes, interactions, motion) ===== */
(function(){
const A='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const I={
 bars:'<path d="M5 20v-6M12 20V8M19 20V4"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
 db:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
 rocket:'<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M9 15l-3-3c2-5 6-9 12-9 0 6-4 10-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
 sprout:'<path d="M12 21v-9M12 12C12 8 9 5 4 5c0 4 3 7 8 7zM12 14c0-3 2.5-6 7-6 0 3.5-2.5 6-7 6z"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .6 3 3 3 6"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',bolt:'<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
 flow:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a4 4 0 0 1 4 4v5.5"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',bot:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',stack:'<rect x="4" y="4" width="16" height="5" rx="1.5"/><rect x="4" y="11" width="16" height="5" rx="1.5"/><path d="M8 20h8"/>',
 hand:'<path d="M3 12l4-4 4 3 3-3 7 6-4 4-3-2-2 2-4-3-2 2z"/>',build:'<path d="M14 7l3-3 3 3-3 3M3 21l9-9M12 12l3 3-6 6H6v-3z"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
 factory:'<path d="M3 21V10l6 4V10l6 4V6h6v15z"/><path d="M7 17h2M12 17h2M17 17h2"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 down:'<path d="M6 9l6 6 6-6"/>'};
if(window.PXHI)Object.assign(I,window.PXHI); /* Hugeicons */

window.PX={A,I,ic:n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`};
document.querySelectorAll('[data-ar],[data-go]').forEach(e=>e.innerHTML=A+A);
document.querySelectorAll('[data-arr]').forEach(e=>e.outerHTML=A);
/* Icônes 3D ProgreX : tuile pétrole en relief, reflet, pictogramme blanc embossé */
let IC3=0;
PX.ic3=(n,v)=>{const k="i3"+(IC3++),g=I[n]||"";const light=v==="light";
 return `<svg viewBox="0 0 64 64" class="i3d"><defs>
 <linearGradient id="${k}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light?"#ffffff":"#1a6f8c"}"/><stop offset=".55" stop-color="${light?"#e9eef0":"#0a3442"}"/><stop offset="1" stop-color="${light?"#cfd8dc":"#041a22"}"/></linearGradient>
 <linearGradient id="${k}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${light?.9:.45}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <radialGradient id="${k}c" cx=".3" cy=".25" r=".8"><stop offset="0" stop-color="#2a9fc6" stop-opacity="${light?0:.55}"/><stop offset="1" stop-color="#2a9fc6" stop-opacity="0"/></radialGradient>
 <filter id="${k}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#062630" flood-opacity=".38"/></filter></defs>
 <g filter="url(#${k}s)"><rect x="6" y="6" width="52" height="52" rx="15" fill="url(#${k}a)"/><rect x="6" y="6" width="52" height="52" rx="15" fill="url(#${k}c)"/>
 <path d="M10 22 Q10 10 22 10 H42 Q54 10 54 22 V26 Q32 34 10 26Z" fill="url(#${k}b)"/>
 <rect x="6.6" y="6.6" width="50.8" height="50.8" rx="14.4" fill="none" stroke="#fff" stroke-opacity="${light?.9:.22}" stroke-width="1.2"/></g>
 <g transform="translate(18 18.6) scale(1.17)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${light?"#9fb3ba":"#02141a"}" stroke-opacity=".55" stroke-width="2.3" transform="translate(0 1.1)">${g}</g><g stroke="${light?"#0a3442":"#fff"}" stroke-width="2">${g}</g></g></svg>`};
document.querySelectorAll("[data-i]").forEach(e=>{if(e.matches(".fa-i,.ico,.pic,.dom .ico,.force .ico,.val .ico,.svc .ico,.sec .ico,.badge-r i,.need-pick i")){e.innerHTML=PX.ic(e.dataset.i);e.classList.add("icl")}else e.innerHTML=PX.ic(e.dataset.i)});

if(/verif/.test(location.search))document.body.classList.add('verif');

/* En-tête */
const hd=document.getElementById('hd');
if(hd){let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('hide',y>ly&&y>300&&!hd.classList.contains('open'));ly=y},{passive:true});
 const bg=hd.querySelector('.burger');if(bg)bg.onclick=()=>hd.classList.toggle('open');}

/* Accordéons (FAQ + programmes) */
document.querySelectorAll('.qa,.prog').forEach(el=>{const b=el.querySelector('button'),a=el.querySelector('.a');if(!b||!a)return;
 b.onclick=()=>{const o=el.classList.toggle('open');a.style.height=o?a.scrollHeight+'px':0;setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),750)}});

/* Filtres */
document.querySelectorAll('[data-filter-group]').forEach(g=>{
 const target=document.querySelector(g.dataset.filterGroup),key=g.dataset.key||'cat',count=document.querySelector(g.dataset.count||'#none');
 g.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{
  g.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));const v=c.dataset.v;let n=0;
  const items=[...target.children];
  items.forEach(it=>{const show=v==='*'||(it.dataset[key]||'').split(' ').includes(v);it.classList.toggle('is-out',!show);if(show)n++});
  if(count)count.textContent=n;
  if(window.gsap&&!document.body.classList.contains('still'))gsap.fromTo(items.filter(i=>!i.classList.contains('is-out')),{opacity:0,y:24,scale:.97},{opacity:1,y:0,scale:1,duration:.6,ease:'expo.out',stagger:.04});
  window.ScrollTrigger&&ScrollTrigger.refresh();
 });
});

/* Horloges */
function tick(){document.querySelectorAll('[data-tz]').forEach(e=>e.textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',timeZone:e.dataset.tz}))}tick();setInterval(tick,30000);

/* Formulaires → e-mail pré-rempli (à brancher à la mise en ligne) */
document.querySelectorAll('form[data-mail]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const b=[...new FormData(f)].map(([k,v])=>`${k} : ${v}`).join('\n');
 location.href=`mailto:info@progrex.fr?subject=${encodeURIComponent(f.dataset.mail)}&body=${encodeURIComponent(b)}`}));

/* Inclinaison au survol */
document.querySelectorAll('[data-tilt]').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});

/* Schémas : animation à l apparition (sans dépendance) */
const schemas=document.querySelectorAll(".schema");
if(/still/.test(location.search)||!("IntersectionObserver" in window))schemas.forEach(s=>s.classList.add("sch-on"));
else{const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("sch-on");so.unobserve(e.target)}}),{threshold:.25});schemas.forEach(s=>so.observe(s))}
document.querySelectorAll(".pband img,.psplit .ph img").forEach(i=>i.setAttribute("data-pimg",""));

/* Les experts parlent (voix ElevenLabs) : lecture à l'arrivée, sinon au premier clic */
document.querySelectorAll("[data-voice]").forEach(st=>{const au=new Audio(st.dataset.voice);au.preload="auto";
 const sec=st.closest("section"),box=sec&&sec.querySelector("[data-xtalk]"),bs=box?[...box.querySelectorAll(".bub")]:[],ps=box?[...box.querySelectorAll(".xprog i")]:[];
 const btn=st.querySelector(".vplay"),mute=st.querySelector(".vmute");let started=false;
 const sync=()=>{if(!au.duration)return;const k=Math.min(bs.length-1,Math.floor(au.currentTime/au.duration*bs.length));if(box)box.dataset.voiced="1";bs.forEach((b,i)=>{b.classList.toggle("on",i<=k);b.classList.toggle("cur",i===k)});ps.forEach((p,i)=>{p.classList.toggle("done",i<k);p.classList.remove("on")})};
 au.addEventListener("timeupdate",sync);
 au.addEventListener("play",()=>{st.classList.add("speaking");btn.querySelector(".vp-ic").textContent="❚❚";btn.querySelector(".vp-tx").textContent="L’expert vous parle";mute.hidden=false});
 au.addEventListener("pause",()=>{st.classList.remove("speaking");btn.querySelector(".vp-ic").textContent="▶";btn.querySelector(".vp-tx").textContent=au.ended?"Réécouter":"Reprendre"});
 const go=()=>{started=true;au.play().catch(()=>{})};
 btn.addEventListener("click",e=>{e.stopPropagation();au.paused?go():au.pause()});
 mute.addEventListener("click",e=>{e.stopPropagation();au.muted=!au.muted;mute.textContent=au.muted?"🔇":"🔊"});
 if(/still/.test(location.search))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!started){au.play().then(()=>{started=true}).catch(()=>{st.classList.add("ask");const once=()=>{if(!started)go();removeEventListener("pointerdown",once)};addEventListener("pointerdown",once)});io.disconnect()}}),{threshold:.35});io.observe(st);});
document.querySelectorAll("[data-fb]").forEach(el=>{if(/still/.test(location.search)){el.classList.add("is-on");return}const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){el.classList.add("is-on");o.disconnect()}}),{threshold:.35});o.observe(el)});
document.querySelectorAll("[data-wsel]").forEach(w=>{const t=[...w.querySelectorAll(".ws-tab")],p=[...w.querySelectorAll(".ws-pan")];t.forEach(b=>b.addEventListener("click",()=>{t.forEach(x=>x.classList.toggle("on",x===b));p.forEach(x=>x.classList.toggle("on",x.dataset.ws===b.dataset.ws))}))});
/* Simulateur de problématique */
document.querySelectorAll("[data-pb]").forEach(pb=>{const tabs=[...pb.querySelectorAll(".pb-tab")],pans=[...pb.querySelectorAll(".pb-panel")];let cur=0,tm;
 const show=i=>{cur=i;tabs.forEach((t,k)=>{t.classList.remove("on");if(k===i){void t.offsetWidth;t.classList.add("on")}});pans.forEach((p,k)=>{p.classList.remove("on");if(k===i){void p.offsetWidth;p.classList.add("on")}});clearTimeout(tm);if(!/still/.test(location.search))tm=setTimeout(()=>show((cur+1)%tabs.length),7000)};
 tabs.forEach((t,k)=>t.addEventListener("click",()=>show(k)));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(cur);io.disconnect()}}),{threshold:.25});io.observe(pb);});
/* Vitrine des réalisations */
document.querySelectorAll("[data-cs]").forEach(cs=>{const tabs=[...cs.querySelectorAll(".cs-tab")],pans=[...cs.querySelectorAll(".cs-pane")];
 tabs.forEach((t,k)=>t.addEventListener("click",()=>{tabs.forEach((x,j)=>x.classList.toggle("on",j===k));pans.forEach((p,j)=>p.classList.toggle("on",j===k))}));});
/* L expert explique : les bulles s allument une à une, en boucle */
document.querySelectorAll("[data-xtalk]").forEach(box=>{const bs=[...box.querySelectorAll(".bub")],ps=[...box.querySelectorAll(".xprog i")];let k=-1,tm=null;
 const step=()=>{if(box.dataset.voiced){tm=setTimeout(step,4200);return}k=(k+1)%bs.length;bs.forEach((b,i)=>{b.classList.toggle("on",i<=k);b.classList.toggle("cur",i===k)});ps.forEach((p,i)=>{p.classList.remove("on","done");if(i<k)p.classList.add("done");if(i===k){void p.offsetWidth;p.classList.add("on")}});tm=setTimeout(step,4200)};
 if(/still/.test(location.search)){bs.forEach(b=>b.classList.add("on"));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!tm){step()}}),{threshold:.3});io.observe(box);
 bs.forEach((b,i)=>b.addEventListener("mouseenter",()=>{clearTimeout(tm);k=i-1;step()}));});
/* ===== Motion GSAP ===== */
const still=/still/.test(location.search);
if(still){document.body.classList.add('still');document.querySelectorAll('.words .w').forEach(w=>w.classList.add('on'));return}
if(!(window.gsap&&window.ScrollTrigger)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);

// Titres découpés en lignes
document.querySelectorAll('[data-split]').forEach(h=>{
 const words=[];h.childNodes.forEach(n=>{const cls=n.nodeType===1?n.className:'';n.textContent.split(/\s+/).forEach(w=>{if(w)words.push({w,cls})})});
 h.innerHTML=words.map(o=>`<span class="wd ${o.cls}" style="display:inline-block">${o.w}</span>`).join(' ');
 const lines=[];let top=null;h.querySelectorAll('.wd').forEach(s=>{const t=s.offsetTop;if(t!==top){lines.push([]);top=t}lines[lines.length-1].push(s.outerHTML)});
 h.innerHTML=lines.map(l=>`<span class="line"><span>${l.join(' ')}</span></span>`).join('');
});
// Texte qui s'allume mot à mot
document.querySelectorAll('[data-words]').forEach(p=>{p.classList.add('words');p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
 const ws=p.querySelectorAll('.w');ScrollTrigger.create({trigger:p,start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:s=>{const k=Math.round(s.progress*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<k))}})});
document.documentElement.classList.add('anim');

if(window.Lenis){const lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-20})}}))}

document.querySelectorAll('[data-split]').forEach(h=>gsap.to(h.querySelectorAll('.line>span'),{y:0,duration:1.1,ease:'expo.out',stagger:.09,scrollTrigger:{trigger:h,start:'top 90%'}}));
ScrollTrigger.batch('[data-up]',{start:'top 92%',onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1,ease:'expo.out',stagger:.08})});
document.querySelectorAll('[data-par] img').forEach(img=>gsap.fromTo(img,{yPercent:-6,scale:1.15},{yPercent:6,scale:1.05,ease:'none',scrollTrigger:{trigger:img.parentNode,scrub:true}}));
document.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',dec=+(el.dataset.dec||0),o={v:0};
 gsap.to(o,{v:end,duration:2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%'},onUpdate:()=>el.textContent=pre+o.v.toFixed(dec).replace('.',',')+suf})});
document.querySelectorAll("[data-pimg]").forEach(img=>gsap.fromTo(img,{yPercent:-8},{yPercent:8,ease:"none",scrollTrigger:{trigger:img.parentNode,scrub:true}}));
// Mascotte du hero : légère profondeur au défilement
document.querySelectorAll('[data-hero-masc]').forEach(m=>gsap.to(m,{yPercent:-10,scale:1.04,ease:'none',scrollTrigger:{trigger:m,start:'top 60%',end:'bottom top',scrub:true}}));
// Problèmes : numéros qui s'allument
document.querySelectorAll('.prob').forEach(p=>ScrollTrigger.create({trigger:p,start:'top 65%',onEnter:()=>p.classList.add('lit'),onLeaveBack:()=>p.classList.remove('lit')}));
// Défilement horizontal épinglé
document.querySelectorAll('.hpin').forEach(sec=>{const tr=sec.querySelector('.track');if(innerWidth<900)return;
 const dist=()=>tr.scrollWidth-innerWidth+64;
 gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
 const bar=sec.querySelector('.hbar i');if(bar)gsap.fromTo(bar,{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+dist(),scrub:true}});
});
// Équipe : apparition en éventail
document.querySelectorAll('.team').forEach(t=>gsap.from(t.children,{y:80,rotate:i=>(i%2?3:-3),opacity:0,duration:1.1,ease:'expo.out',stagger:.07,scrollTrigger:{trigger:t,start:'top 85%'}}));
// Tableau : lignes une à une
document.querySelectorAll('.cmp tbody tr').forEach((tr,i)=>gsap.from(tr,{opacity:0,x:-30,duration:.8,ease:'expo.out',delay:i*.05,scrollTrigger:{trigger:tr,start:'top 95%'}}));
// Logo géant du pied de page
document.querySelectorAll('.mega').forEach(m=>gsap.from(m,{yPercent:40,opacity:0,ease:'expo.out',duration:1.6,scrollTrigger:{trigger:m,start:'top 95%'}}));
})();
/* v12 : hub Google/Microsoft + navigateur Ressources */
document.querySelectorAll("[data-wh]").forEach(w=>{const t=[...w.querySelectorAll(".wh-tab")];t.forEach(b=>b.addEventListener("click",()=>{t.forEach(x=>x.classList.toggle("on",x===b));w.dataset.side=b.dataset.side}))});
document.querySelectorAll("[data-rnav]").forEach(w=>{const t=[...w.querySelectorAll(".rn-t")],p=[...w.querySelectorAll(".rn-p")];t.forEach(b=>b.addEventListener("click",()=>{t.forEach(x=>x.classList.toggle("on",x===b));p.forEach(x=>x.classList.toggle("on",x.dataset.n===b.dataset.n))}))});
