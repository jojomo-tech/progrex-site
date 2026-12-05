/* Accueil : défilement des logos (Splide), texte animé (Typed.js), compteurs (CountUp), info-bulles (Tippy). */
(function(){
  var still=/still/.test(location.search), calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el=document.querySelector('.acc-logos');
  if(el&&window.Splide){new Splide(el,{type:'loop',drag:'free',autoWidth:true,gap:'40px',arrows:false,pagination:false,
    autoScroll:{speed:(still||calme)?0:0.45,pauseOnHover:false,pauseOnFocus:false}}).mount(window.splide&&window.splide.Extensions)}
  if(window.Typed&&!still&&!calme&&document.getElementById('acc-typed')){
    new Typed('#acc-typed',{strings:['prospection','stratégie','e-commerce','transformation digitale','croissance'],typeSpeed:55,backSpeed:28,backDelay:1900,startDelay:600,loop:true})}
  var cu=document.querySelectorAll('[data-cu]');
  if(window.countUp&&!still&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
      new countUp.CountUp(e.target,+e.target.dataset.cu,{duration:2.2,separator:' '}).start()})},{threshold:.6});
    cu.forEach(function(c){io.observe(c)})}
  if(window.tippy)tippy('.acc-tools img',{content:function(r){return r.alt},placement:'top',arrow:true});
})();
