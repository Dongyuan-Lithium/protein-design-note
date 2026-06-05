/* Protein Design Notes — tiny no-build notes app.
   Reads notes.json for the sidebar, fetches markdown files, renders them. */

(function () {
  "use strict";

  const els = {
    nav: document.getElementById("nav"),
    article: document.getElementById("article"),
    filter: document.getElementById("filter"),
    sidebar: document.getElementById("sidebar"),
    backdrop: document.getElementById("backdrop"),
    menuToggle: document.getElementById("menu-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    repoLink: document.getElementById("repo-link"),
    hljsLight: document.getElementById("hljs-light"),
    hljsDark: document.getElementById("hljs-dark"),
  };

  let manifest = { notes: [] };
  let flatNotes = []; // [{id, title, file}]

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
    els.hljsDark.disabled = theme !== "dark";
    els.hljsLight.disabled = theme === "dark";
    try { localStorage.setItem("pdn-theme", theme); } catch (e) {}
  }
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("pdn-theme"); } catch (e) {}
    applyTheme(saved === "light" ? "light" : "dark"); // default dark
  }
  els.themeToggle.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ---------- Sidebar (mobile) ---------- */
  function closeSidebar() { els.sidebar.classList.remove("open"); }
  els.menuToggle.addEventListener("click", function () { els.sidebar.classList.toggle("open"); });
  els.backdrop.addEventListener("click", closeSidebar);

  /* ---------- Markdown rendering ---------- */
  function slugify(text) {
    return text.toLowerCase().trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function renderMarkdown(md) {
    marked.setOptions({ gfm: true, breaks: false });
    els.article.innerHTML = marked.parse(md);

    // Syntax highlight
    els.article.querySelectorAll("pre code").forEach(function (block) {
      try { hljs.highlightElement(block); } catch (e) {}
    });

    // Heading anchors
    const used = {};
    els.article.querySelectorAll("h1, h2, h3, h4").forEach(function (h) {
      let id = slugify(h.textContent);
      if (used[id]) { id = id + "-" + (++used[id]); } else { used[id] = 1; }
      h.id = id;
      const a = document.createElement("a");
      a.className = "anchor";
      a.href = "#" + currentNoteId() + "&" + id;
      a.textContent = "#";
      h.appendChild(a);
    });

    // Math
    if (window.renderMathInElement) {
      try {
        renderMathInElement(els.article, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true },
          ],
          throwOnError: false,
        });
      } catch (e) {}
    }
  }

  /* ---------- Routing ---------- */
  function currentNoteId() {
    return (location.hash.replace(/^#/, "").split("&")[0]) || "";
  }

  async function loadNote(note) {
    els.article.innerHTML = '<p class="loading">Loading…</p>';
    try {
      const res = await fetch(note.file, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      const md = await res.text();
      renderMarkdown(md);
      document.title = note.title + " · Protein Design Notes";
    } catch (err) {
      els.article.innerHTML =
        '<h1>Could not load note</h1><p>Failed to fetch <code>' + note.file +
        '</code>.</p><p style="color:var(--text-faint)">' + String(err) + "</p>" +
        '<p style="color:var(--text-faint)">Tip: open this site through a web server (e.g. <code>python3 -m http.server</code>) or via GitHub Pages — opening the HTML file directly blocks fetch.</p>';
    }
    highlightActive();
  }

  function highlightActive() {
    const id = currentNoteId();
    els.nav.querySelectorAll("a").forEach(function (a) {
      a.classList.toggle("active", a.dataset.id === id);
    });
  }

  function route() {
    const id = currentNoteId();
    const note = flatNotes.find(function (n) { return n.id === id; }) || flatNotes[0];
    if (!note) return;
    if (note.id !== id) {
      location.replace("#" + note.id);
      return;
    }
    loadNote(note);

    // Scroll to in-page heading if present (#noteId&heading)
    const heading = (location.hash.split("&")[1]) || "";
    if (heading) {
      const target = document.getElementById(heading);
      if (target) setTimeout(function () { target.scrollIntoView({ behavior: "smooth" }); }, 50);
    } else {
      window.scrollTo({ top: 0 });
    }
    closeSidebar();
  }

  window.addEventListener("hashchange", route);

  /* ---------- Sidebar build ---------- */
  function buildNav() {
    els.nav.innerHTML = "";
    flatNotes = [];

    manifest.notes.forEach(function (entry) {
      if (entry.section) {
        // Grouped section: { section: "Title", notes: [...] }
        const wrap = document.createElement("div");
        wrap.className = "nav-section";
        const title = document.createElement("div");
        title.className = "nav-section-title";
        title.textContent = entry.section;
        wrap.appendChild(title);
        (entry.notes || []).forEach(function (n) { wrap.appendChild(makeLink(n)); });
        els.nav.appendChild(wrap);
      } else {
        // Flat note
        els.nav.appendChild(makeLink(entry));
      }
    });

    if (!flatNotes.length) {
      els.nav.innerHTML = '<div class="nav-empty">No notes yet.</div>';
    }
  }

  function makeLink(n) {
    flatNotes.push(n);
    const a = document.createElement("a");
    a.href = "#" + n.id;
    a.dataset.id = n.id;
    a.dataset.search = (n.title || "").toLowerCase();
    a.textContent = n.title || n.id;
    return a;
  }

  els.filter.addEventListener("input", function () {
    const q = els.filter.value.toLowerCase().trim();
    els.nav.querySelectorAll("a").forEach(function (a) {
      a.style.display = !q || a.dataset.search.indexOf(q) !== -1 ? "" : "none";
    });
    els.nav.querySelectorAll(".nav-section").forEach(function (sec) {
      const anyVisible = Array.prototype.some.call(
        sec.querySelectorAll("a"), function (a) { return a.style.display !== "none"; });
      sec.style.display = anyVisible ? "" : "none";
    });
  });

  /* ---------- Boot ---------- */
  async function boot() {
    initTheme();
    try {
      const res = await fetch("notes.json", { cache: "no-cache" });
      manifest = await res.json();
    } catch (e) {
      manifest = { notes: [] };
    }

    if (manifest.title) {
      document.querySelector(".brand-text").textContent = manifest.title;
    }
    if (manifest.repo) {
      els.repoLink.href = manifest.repo;
      els.repoLink.hidden = false;
    }

    buildNav();
    route();
  }

  boot();
})();
