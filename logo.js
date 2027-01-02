/* LYNUS TECH — Menu das páginas estáticas (blog e serviços).
   Menu com fundo ao rolar. */
(function () {
  var nav = document.querySelector(".nav");
  if (!nav) return;

  addEventListener("scroll", function () {
    nav.classList.toggle("nav-scrolled", scrollY > 12);
  }, { passive: true });
})();
