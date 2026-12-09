const A='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

const QA=[["Vous travaillez avec quelles entreprises ?","Des PME et ETI B2B qui ont déjà une activité solide et veulent accélérer : IT et ESN, cybersécurité, industrie, services, santé."],
 ["Je dois remplacer mes prestataires actuels ?","Non. Vous gardez vos équipes et vos partenaires. Nous pilotons les priorités et prenons en charge ce qui manque."],
 ["Combien de temps avant de voir des résultats ?","Un diagnostic en 72 h, une mise en route en 2 semaines et un impact mesurable en 90 jours."],
 ["Combien ça coûte ?","Chaque offre peut se prendre seule ou dans un accompagnement continu. Chaque mission est chiffrée après le diagnostic gratuit."],
 ["Le diagnostic est vraiment gratuit ?","Oui. Un échange avec un expert et une première lecture de votre situation, sans engagement."]];
const qa=document.getElementById('qa');
qa.innerHTML=QA.map(([q,a])=>`<div class="qa" data-up><button>${q}<span>+</span></button><div class="a"><p class="p">${a}</p></div></div>`).join('')+'<div style="border-top:1px solid var(--line)"></div>';
const track=document.getElementById('track'),dots=[...document.querySelectorAll('#dots button')];let si=0,st;
function goS(i){si=i;const w=track.children[0].getBoundingClientRect().width+40;const max=innerWidth>1000?1:2;track.style.transform=`translateX(${-Math.min(i,max)*w}px)`;
 dots.forEach((d,k)=>{d.classList.remove('on');void d.offsetWidth;if(k===i)d.classList.add('on')});clearTimeout(st);st=setTimeout(()=>goS((si+1)%dots.length),7000)}
dots.forEach((d,k)=>d.onclick=()=>goS(k));goS(0);
addEventListener('load',()=>{if(/still/.test(location.search)||!window.gsap||!window.ScrollTrigger)return;
 gsap.fromTo('#shot',{y:120,rotateX:12,transformPerspective:1200},{y:0,rotateX:0,ease:'none',scrollTrigger:{trigger:'.media',start:'top 95%',end:'top 30%',scrub:true}});
 const c=document.getElementById('curve');if(c){const L=c.getTotalLength();gsap.fromTo(c,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:2.2,ease:'power2.out',delay:.4});gsap.from('#area',{opacity:0,duration:1.5,delay:1})}
 document.querySelectorAll('.offer .bar').forEach(b=>gsap.from(b,{width:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:b,start:'top 90%'}}));
});
