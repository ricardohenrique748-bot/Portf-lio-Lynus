/* ============================================================
   LYNUS TECH — Comentários do blog
   Cole no fim do <main> de cada artigo:

     <section class="comments" data-comments data-post="slug-do-arquivo" hidden></section>
     <script src="comments.js" defer></script>

   data-post é o nome do HTML sem .html. Se faltar, usa o nome da página.
   A seção só aparece depois do load, e some se a tabela ainda não existir
   no Supabase (rode supabase/migrations/20261206010000_blog_comments.sql).

   Para tirar um comentário do ar: Supabase > Table Editor > blog_comments
   > hidden = true. O e-mail não é exibido e o anon não consegue lê-lo.
   ============================================================ */
(function () {
  var SUPABASE_URL = "https://pqfimyokbvqlwseftiiv.supabase.co";
  var KEY = "sb_publishable_rmuzJpYPrh0Sle4a4BZ1MA_tyKNknuT";
  var MIN_MS = 3000;
  var RATE_KEY = "lynus-comment-times";
  var openedAt = (typeof performance !== "undefined" && performance.timeOrigin) || Date.now();

  function boot() {
    var sections = document.querySelectorAll("[data-comments]");
    for (var i = 0; i < sections.length; i++) init(sections[i]);
  }

  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);

  function slugOf(section) {
    var raw = section.getAttribute("data-post") || "";
    if (!raw) {
      raw = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
    }
    return String(raw).replace(/[^a-z0-9-]/gi, "").slice(0, 160);
  }

  function missingTable(status, data) {
    if (status === 404) return true;
    var code = data && data.code;
    return code === "PGRST205" || code === "42P01" || code === "PGRST204";
  }

  function api(path, options) {
    var headers = {
      apikey: KEY,
      Accept: "application/json",
    };
    if (options && options.body) {
      headers["Content-Type"] = "application/json";
      headers.Prefer = "return=minimal";
    }
    return fetch(SUPABASE_URL + path, {
      method: options && options.method ? options.method : "GET",
      headers: headers,
      body: options && options.body ? options.body : undefined,
    }).then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        if (text) {
          try { data = JSON.parse(text); } catch (e) { data = null; }
        }
        return { status: res.status, data: data };
      });
    });
  }

  function countLinks(text) {
    var found = String(text).match(/https?:\/\/\S+|www\.\S+/gi);
    return found ? found.length : 0;
  }

  function safeHttpUrl(value) {
    try {
      var url = new window.URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
      return url.href;
    } catch (e) {
      return null;
    }
  }

  function appendTextWithLinks(parent, text) {
    var re = /https?:\/\/[^\s<>"']+/gi;
    var last = 0;
    var match;
    while ((match = re.exec(text))) {
      if (match.index > last) parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      var raw = match[0].replace(/[),.;:!?]+$/, "");
      var trail = match[0].slice(raw.length);
      var href = safeHttpUrl(raw);
      if (href) {
        var link = document.createElement("a");
        link.href = href;
        link.rel = "ugc nofollow noopener";
        link.target = "_blank";
        link.textContent = raw;
        parent.appendChild(link);
      } else {
        parent.appendChild(document.createTextNode(raw));
      }
      if (trail) parent.appendChild(document.createTextNode(trail));
      last = match.index + match[0].length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function formatWhen(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return "";
    try {
      return date.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
    } catch (e) {
      return date.toLocaleString("pt-BR");
    }
  }

  function rateBlock() {
    var now = Date.now();
    var times = [];
    try { times = JSON.parse(localStorage.getItem(RATE_KEY) || "[]"); } catch (e) { times = []; }
    if (!Array.isArray(times)) times = [];
    times = times.filter(function (t) { return typeof t === "number" && now - t < 60 * 60 * 1000; });
    var last = times.length ? times[times.length - 1] : 0;
    if (last && now - last < 20000) return "Espere alguns segundos antes de publicar outro comentário.";
    if (times.length >= 5) return "Você já publicou vários comentários nesta hora. Tente de novo mais tarde.";
    return "";
  }

  function rememberSend() {
    var now = Date.now();
    var times = [];
    try { times = JSON.parse(localStorage.getItem(RATE_KEY) || "[]"); } catch (e) { times = []; }
    if (!Array.isArray(times)) times = [];
    times.push(now);
    times = times.filter(function (t) { return now - t < 60 * 60 * 1000; }).slice(-8);
    try { localStorage.setItem(RATE_KEY, JSON.stringify(times)); } catch (e) {}
  }

  function init(section) {
    if (section.getAttribute("data-ready") === "1") return;
    section.setAttribute("data-ready", "1");
    var slug = slugOf(section);
    if (!slug) {
      section.hidden = true;
      return;
    }

    var title = document.createElement("h2");
    title.id = "comments-title";
    title.textContent = "Deixe seu comentário";

    var count = document.createElement("p");
    count.className = "comments-count";
    count.textContent = "Carregando comentários…";

    var list = document.createElement("ul");
    list.className = "comments-list";

    var form = document.createElement("form");
    form.className = "comments-form";
    form.noValidate = true;
    form.setAttribute("novalidate", "");

    form.appendChild(field("Nome", "text", "comment-name", "name", true, 60));
    form.appendChild(field("E-mail (opcional, não aparece no site)", "email", "comment-email", "email", false, 200));
    var bodyLabel = document.createElement("label");
    bodyLabel.className = "comments-label";
    bodyLabel.setAttribute("for", "comment-body");
    bodyLabel.appendChild(document.createTextNode("Comentário"));
    var bodyInput = document.createElement("textarea");
    bodyInput.className = "comments-text";
    bodyInput.id = "comment-body";
    bodyInput.name = "body";
    bodyInput.required = true;
    bodyInput.maxLength = 2000;
    bodyInput.rows = 5;
    bodyLabel.appendChild(bodyInput);
    form.appendChild(bodyLabel);

    var honey = document.createElement("label");
    honey.className = "comments-hp";
    honey.setAttribute("aria-hidden", "true");
    var honeyInput = document.createElement("input");
    honeyInput.type = "text";
    honeyInput.name = "lynus_hp";
    honeyInput.tabIndex = -1;
    honeyInput.autocomplete = "off";
    honey.appendChild(document.createTextNode("Site"));
    honey.appendChild(honeyInput);
    form.appendChild(honey);

    var status = document.createElement("p");
    status.className = "comments-error";
    status.setAttribute("role", "status");
    form.appendChild(status);

    var button = document.createElement("button");
    button.className = "btn btn-primary";
    button.type = "submit";
    button.textContent = "Publicar";
    form.appendChild(button);

    section.appendChild(title);
    section.appendChild(count);
    section.appendChild(list);
    section.appendChild(form);
    section.setAttribute("aria-labelledby", "comments-title");

    var rows = [];

    function paint() {
      while (list.firstChild) list.removeChild(list.firstChild);
      var n = rows.length;
      count.textContent = n === 0 ? "Nenhum comentário ainda." : (n === 1 ? "1 comentário" : n + " comentários");
      rows.forEach(function (row) {
        var item = document.createElement("li");
        item.className = "comments-item";
        var meta = document.createElement("div");
        meta.className = "comments-meta";
        var who = document.createElement("span");
        who.className = "comments-name";
        who.textContent = row.name || "";
        var when = document.createElement("time");
        when.dateTime = row.created_at || "";
        when.textContent = formatWhen(row.created_at);
        meta.appendChild(who);
        meta.appendChild(when);
        var text = document.createElement("p");
        text.className = "comments-body";
        appendTextWithLinks(text, row.body || "");
        item.appendChild(meta);
        item.appendChild(text);
        list.appendChild(item);
      });
    }

    function setStatus(message, ok) {
      status.textContent = message || "";
      status.className = ok ? "comments-ok" : "comments-error";
    }

    api("/rest/v1/blog_comments_public?select=id,post_slug,name,body,created_at&post_slug=eq." + encodeURIComponent(slug) + "&order=created_at.desc")
      .then(function (res) {
        if (missingTable(res.status, res.data)) {
          section.hidden = true;
          return;
        }
        if (res.status < 200 || res.status >= 300 || !Array.isArray(res.data)) {
          section.hidden = false;
          count.textContent = "Não foi possível carregar os comentários agora.";
          return;
        }
        rows = res.data.slice().sort(function (a, b) {
          return new Date(b.created_at) - new Date(a.created_at);
        });
        section.hidden = false;
        paint();
      })
      .catch(function () {
        section.hidden = false;
        count.textContent = "Não foi possível carregar os comentários agora.";
      });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      setStatus("", false);
      if (honeyInput.value) {
        setStatus("Não foi possível publicar este comentário.", false);
        return;
      }
      if (Date.now() - openedAt < MIN_MS) {
        setStatus("Espere alguns segundos antes de publicar.", false);
        return;
      }
      var limited = rateBlock();
      if (limited) {
        setStatus(limited, false);
        return;
      }
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var body = bodyInput.value.trim();
      if (name.length < 2 || name.length > 60) {
        setStatus("O nome precisa ter entre 2 e 60 caracteres.", false);
        return;
      }
      if (body.length < 2 || body.length > 2000) {
        setStatus("O comentário precisa ter entre 2 e 2.000 caracteres.", false);
        return;
      }
      if (email && (email.length > 200 || email.indexOf("@") < 1)) {
        setStatus("Se informar o e-mail, use um endereço válido. Ele não aparece no site.", false);
        return;
      }
      if (countLinks(body) > 2) {
        setStatus("O comentário pode ter no máximo 2 links.", false);
        return;
      }

      button.disabled = true;
      var payload = { post_slug: slug, name: name, body: body, email: email || null };
      api("/rest/v1/blog_comments", { method: "POST", body: JSON.stringify(payload) })
        .then(function (res) {
          button.disabled = false;
          if (missingTable(res.status, res.data)) {
            section.hidden = true;
            return;
          }
          if (res.status < 200 || res.status >= 300) {
            setStatus("Não foi possível publicar agora. Tente de novo em instantes.", false);
            return;
          }
          rows.unshift({
            id: "local-" + Date.now(),
            post_slug: slug,
            name: name,
            body: body,
            created_at: new Date().toISOString(),
          });
          bodyInput.value = "";
          rememberSend();
          paint();
          setStatus("Comentário publicado.", true);
        })
        .catch(function () {
          button.disabled = false;
          setStatus("Não foi possível publicar agora. Tente de novo em instantes.", false);
        });
    });
  }

  function field(label, type, id, name, required, max) {
    var wrap = document.createElement("label");
    wrap.className = "comments-label";
    wrap.setAttribute("for", id);
    wrap.appendChild(document.createTextNode(label));
    var input = document.createElement("input");
    input.className = "comments-input";
    input.type = type;
    input.id = id;
    input.name = name;
    input.maxLength = max;
    if (required) input.required = true;
    if (type === "email") input.autocomplete = "email";
    if (name === "name") input.autocomplete = "name";
    wrap.appendChild(input);
    return wrap;
  }
})();
