/* ProgreX « plus » : halo des cartes, élévation et bordure animée. Voir assets/plus.css. */
(function(){
  var LIGHT = ".pb,.fb,.edu,.whoc.a,.pcard,.svc,.val,.force,.dom,.case,.cs,.res-card,.art,.price,.step,.faq-i";
  var DARK = ".whoc.b,.fdx-facts>div,.probdark .pcard,.dark .fb";
  function isDark(el){ return el.matches(DARK) || !!el.closest(".dark,.probdark"); }
  var cards = document.querySelectorAll(LIGHT + "," + DARK);
  cards.forEach(function(el){
    if (el.classList.contains("px-spot")) return;
    var g = document.createElement("span"); g.className = "px-glow"; el.prepend(g);
    el.classList.add("px-spot");
    if (isDark(el)) el.classList.add("px-dark");
    else if (getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)") el.classList.add("px-lift");
    el.addEventListener("pointermove", function(e){
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
  /* Bordure animée : bouton « Contacter un expert » de l'en-tête et boutons des bandeaux d'appel */
  document.querySelectorAll("#hd .btn.w, section.cta .btn.w, .fdx-cta .btn.w").forEach(function(b){ b.classList.add("px-border"); });
})();
