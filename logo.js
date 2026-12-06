/* LYNUS TECH — Menu das páginas estáticas (blog e serviços).
   Mesmo comportamento do Wordmark do sections.jsx: logo em "equalizador"
   e menu com fundo ao rolar. */
(function () {
  var nav = document.querySelector(".nav");
  if (!nav) return;

  addEventListener("scroll", function () {
    nav.classList.toggle("nav-scrolled", scrollY > 12);
  }, { passive: true });

  var cols = nav.querySelectorAll(".logo-col");
  if (cols.length !== 5 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var BASE = [2, 4, 6, 5, 3];
  var MAX = [4, 6, 8, 7, 5];
  var heights = BASE.slice();
  var targets = BASE.slice();

  function draw() {
    heights.forEach(function (h, i) {
      var col = cols[i];
      while (col.children.length < h) {
        var px = document.createElement("div");
        px.className = "logo-px";
        px.style.animationDelay = "0s";
        col.appendChild(px);
      }
      while (col.children.length > h) col.removeChild(col.lastChild);
      for (var r = 0; r < h; r++) col.children[r].classList.toggle("logo-px-top", r === h - 1);
    });
  }

  // Começa depois da animação de entrada da logo (~1s nas páginas estáticas).
  setTimeout(function () {
    setInterval(function () {
      targets = targets.map(function (h, i) {
        return Math.random() < 0.55
          ? Math.max(1, Math.min(MAX[i], h + (Math.random() < 0.5 ? 1 : -1)))
          : h;
      });
      heights = heights.map(function (h, i) {
        return h < targets[i] ? h + 1 : h > targets[i] ? h - 1 : h;
      });
      draw();
    }, 150);
  }, 1100);
})();
