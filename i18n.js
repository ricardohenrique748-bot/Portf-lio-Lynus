/* ============================================================
   LYNUS TECH — Idioma do site
   - O HTML pré-renderizado nasce em português, com <html lang="pt-BR">.
     Robôs não carregam o tradutor, então esse lang permanece.
     No visitante humano, o Google Tradutor pode alterar o lang no navegador.
   - Visitante humano: usa o idioma salvo no botão 🌐 ou, se não houver
     escolha, o idioma do navegador. Um navegador em inglês vê inglês.
   - Robô, pré-visualizador e navegador automatizado (Lighthouse incluso):
     sempre o português do código. O Google Tradutor não é carregado.
   Incluído no <head> de todas as páginas:  <script src="i18n.js"></script>
   ============================================================ */
(function () {
  var SOURCE = "pt";
  var STORE_KEY = "lynus-lang";

  // Idiomas do seletor (código do Google Tradutor → nome no próprio idioma)
  var LANGS = [
    ["pt", "Português"],
    ["en", "English"],
    ["es", "Español"],
    ["fr", "Français"],
    ["de", "Deutsch"],
    ["it", "Italiano"],
    ["nl", "Nederlands"],
    ["pl", "Polski"],
    ["ru", "Русский"],
    ["uk", "Українська"],
    ["tr", "Türkçe"],
    ["ar", "العربية"],
    ["hi", "हिन्दी"],
    ["ja", "日本語"],
    ["ko", "한국어"],
    ["zh-CN", "中文 (简体)"],
    ["zh-TW", "中文 (繁體)"],
  ];

  /* ---- Qual idioma usar ---- */
  function normalize(code) {
    if (!code) return SOURCE;
    code = String(code).toLowerCase();
    if (code.indexOf("zh") === 0) {
      return /tw|hk|mo|hant/.test(code) ? "zh-TW" : "zh-CN";
    }
    var base = code.split("-")[0];
    if (base === "iw") return "he";
    if (base === "nb" || base === "nn") return "no";
    return base;
  }

  function browserLang() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || SOURCE];
    return normalize(list[0]);
  }

  // Googlebot, robôs de IA (ChatGPT, Claude, Perplexity), Lighthouse e navegadores
  // automatizados leem sempre o português, sem tradução.
  function isCrawler() {
    try { if (navigator.webdriver) return true; } catch (e) {}
    var ua = "";
    try { ua = String(navigator.userAgent || ""); } catch (e) {}
    return /bot|crawl|spider|slurp|googlebot|bingbot|google-inspectiontool|lighthouse|chrome-lighthouse|facebookexternalhit|whatsapp|linkedinbot|twitterbot|yandex|baidu|duckduck|applebot|chatgpt|openai|claude|anthropic|perplexity|ccbot|amazonbot|meta-externalagent|cohere|mistral|headlesschrome|firecrawl/i.test(ua);
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  // Robô: sempre pt-BR, mesmo que haja um idioma salvo.
  // Humano: idioma escolhido no botão ou, na falta dele, o do navegador.
  var target = isCrawler() ? SOURCE : (saved || browserLang());
  // Lido pelo site (data.jsx) e pelo CSS abaixo: fora do português, só contato por e-mail.
  window.LYNUS_LANG = target;
  if (target !== SOURCE) document.documentElement.classList.add("lynus-foreign");

  /* ---- Cookie que o Google Tradutor lê ---- */
  function cookieDomains() {
    var host = location.hostname;
    var parts = host.split(".");
    var list = ["", host];
    for (var i = 1; i < parts.length - 1; i++) list.push("." + parts.slice(i).join("."));
    return list;
  }

  function clearGoogTrans() {
    var past = "; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    cookieDomains().forEach(function (d) {
      document.cookie = "googtrans=" + past + (d ? "; domain=" + d : "");
    });
  }

  function setGoogTrans(lang) {
    clearGoogTrans();
    if (lang === SOURCE) return;
    document.cookie = "googtrans=/" + SOURCE + "/" + lang + "; path=/";
  }

  function chooseLang(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    setGoogTrans(lang);
    location.reload();
  }

  /* ---- Estilos: esconde a barra do Google e desenha o seletor ---- */
  var css = [
    "iframe.skiptranslate, .goog-te-banner-frame, #goog-gt-tt, .goog-te-balloon-frame,",
    ".VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf, .VIpgJd-yAWNEb-L7lbkb { display: none !important; }",
    "html, body { top: 0 !important; }",
    "#lynus-gt { display: none !important; }",
    "font[style] { background: none !important; box-shadow: none !important; }",
    ".goog-text-highlight { background: none !important; box-shadow: none !important; }",
    "#lynus-lang { position: fixed; right: 14px; bottom: 14px; z-index: 2147483000;",
    "  font: 500 13px/1.2 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }",
    "#lynus-lang button.lynus-lang-btn { display: flex; align-items: center; gap: 6px;",
    "  height: 34px; padding: 0 11px; border-radius: 999px; cursor: pointer;",
    "  color: #e8edf2; background: rgba(17, 20, 26, 0.78); border: 1px solid rgba(255,255,255,0.14);",
    "  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);",
    "  box-shadow: 0 4px 14px rgba(0,0,0,0.25); opacity: 0.72; transition: opacity .2s; }",
    "#lynus-lang button.lynus-lang-btn:hover, #lynus-lang.open button.lynus-lang-btn { opacity: 1; }",
    "#lynus-lang ul { display: none; position: absolute; left: 0; bottom: 42px; margin: 0; padding: 6px;",
    "  list-style: none; min-width: 170px; right: 0; left: auto; max-height: 60vh; overflow: auto; border-radius: 12px;",
    "  background: rgba(17, 20, 26, 0.96); border: 1px solid rgba(255,255,255,0.12);",
    "  box-shadow: 0 10px 30px rgba(0,0,0,0.35); }",
    "#lynus-lang.open ul { display: block; }",
    "#lynus-lang li button { display: block; width: 100%; text-align: left; padding: 8px 10px;",
    "  border: 0; border-radius: 8px; background: none; color: #e8edf2; font: inherit; cursor: pointer; }",
    "#lynus-lang li button:hover { background: rgba(255,255,255,0.08); }",
    "#lynus-lang li button[aria-current='true'] { color: #7cc4ff; }",
    "@media print { #lynus-lang { display: none; } }",
    // Páginas estáticas (serviços): esconde os botões de WhatsApp fora do português.
    "html.lynus-foreign a.btn[href*='wa.me/'] { display: none !important; }",
  ].join("\n");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---- Seletor de idioma ---- */
  function buildSwitcher() {
    if (document.getElementById("lynus-lang")) return;
    var current = target;
    var known = LANGS.some(function (l) { return l[0] === current; });

    var box = document.createElement("div");
    box.id = "lynus-lang";
    box.className = "notranslate";
    box.setAttribute("translate", "no");

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lynus-lang-btn";
    btn.setAttribute("aria-label", "Idioma / Language");
    btn.setAttribute("aria-haspopup", "true");
    btn.innerHTML = '<span aria-hidden="true">🌐</span><span>' +
      (current === "zh-CN" || current === "zh-TW" ? "ZH" : current.toUpperCase()) + "</span>";

    var list = document.createElement("ul");
    var items = known ? LANGS : LANGS.concat([[current, current.toUpperCase()]]);
    items.forEach(function (l) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = l[1];
      b.setAttribute("lang", l[0]);
      if (l[0] === current) b.setAttribute("aria-current", "true");
      b.addEventListener("click", function () {
        if (l[0] !== current) chooseLang(l[0]);
        else box.classList.remove("open");
      });
      li.appendChild(b);
      list.appendChild(li);
    });

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      box.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (!box.contains(e.target)) box.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") box.classList.remove("open");
    });

    box.appendChild(btn);
    box.appendChild(list);
    document.body.appendChild(box);
  }

  if (document.body) buildSwitcher();
  else document.addEventListener("DOMContentLoaded", buildSwitcher);

  /* ---- Português: nada mais a fazer ---- */
  if (target === SOURCE) {
    clearGoogTrans();
    return;
  }

  setGoogTrans(target);

  /* ---- Compatibilidade com React ----
     O tradutor troca os textos da página; sem isto o React pode dar erro
     ("removeChild"/"insertBefore") ao atualizar a tela traduzida. */
  if (typeof Node === "function" && Node.prototype) {
    var origRemove = Node.prototype.removeChild;
    Node.prototype.removeChild = function (child) {
      if (child.parentNode !== this) return child;
      return origRemove.apply(this, arguments);
    };
    var origInsert = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function (node, ref) {
      if (ref && ref.parentNode !== this) return origInsert.call(this, node, null);
      return origInsert.apply(this, arguments);
    };
  }

  /* ---- Carrega o Google Tradutor ---- */
  window.lynusTranslateInit = function () {
    try {
      new google.translate.TranslateElement(
        { pageLanguage: SOURCE, autoDisplay: false },
        "lynus-gt"
      );
    } catch (e) {}
  };

  function loadGoogle() {
    var holder = document.createElement("div");
    holder.id = "lynus-gt";
    document.body.appendChild(holder);
    var s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=lynusTranslateInit";
    s.async = true;
    document.body.appendChild(s);
  }

  if (document.body) loadGoogle();
  else document.addEventListener("DOMContentLoaded", loadGoogle);
})();
