/* ProgreX « plus » : ombres et élévation des cartes, bordure animée. Halo retiré (2026-12-05). Voir assets/plus.css. */
(function(){
  /* Élévation au survol : seulement sur les cartes cliquables (liens) ; ombre douce fixe sur les autres cartes claires */
  var CARDS = ".pb,.fb,.edu,.whoc.a,.pcard,.svc,.val,.force,.dom,.case,.cs,.res-card,.art,.price,.step";
  document.querySelectorAll(CARDS).forEach(function(el){
    if (el.closest(".dark,.probdark") || el.matches(".whoc.b")) return;
    if (getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)") return;
    el.classList.add(el.matches("a") || el.querySelector("a") ? "px-lift" : "px-shadow");
  });
  document.querySelectorAll("#hd .btn.w, section.cta .btn.w, .fdx-cta .btn.w").forEach(function(b){ b.classList.add("px-border"); });
})();
