/* Protein Design Notes — tiny no-build notes app.
   Sidebar is a collapsible tree auto-built from each note's headings. */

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

  let modules = [];               // [{id, title, file}]
  const outlines = {};            // moduleId -> nested heading nodes
  const expanded = new Set();     // open node keys ("mod:<id>" or "<id>:sec-N")
  let currentRendered = null;     // moduleId whose markdown is in the article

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

  /* ---------- Outline extraction (headings -> tree) ---------- */
  function extractOutline(md) {
    const lines = md.split(/\r?\n/);
    let inFence = false, idx = 0;
    const flat = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
      if (inFence) continue;
      const m = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
      if (m) {
        flat.push({ level: m[1].length, title: m[2].trim(), id: "sec-" + idx });
        idx++;
      }
    }
    return nest(flat);
  }

  function nest(flat) {
    const roots = [], stack = [];
    flat.forEach(function (item) {
      const node = { id: item.id, title: item.title, level: item.level, children: [] };
      while (stack.length && stack[stack.length - 1].level >= node.level) stack.pop();
      if (stack.length) stack[stack.length - 1].children.push(node);
      else roots.push(node);
      stack.push(node);
    });
    return roots;
  }

  function walk(nodes, fn) {
    (nodes || []).forEach(function (n) { fn(n); walk(n.children, fn); });
  }

  function setDefaultExpanded(moduleId) {
    expanded.add("mod:" + moduleId);
    walk(outlines[moduleId], function (n) {
      if (n.level <= 2 && n.children.length) expanded.add(moduleId + ":" + n.id);
    });
  }

  async function ensureOutline(mod) {
    if (outlines[mod.id]) return;
    try {
      const res = await fetch(mod.file, { cache: "no-cache" });
      outlines[mod.id] = extractOutline(await res.text());
    } catch (e) {
      outlines[mod.id] = [];
    }
    setDefaultExpanded(mod.id);
  }

  /* ---------- Markdown rendering ---------- */
  function renderMarkdown(md, moduleId) {
    marked.setOptions({ gfm: true, breaks: false });
    els.article.innerHTML = marked.parse(md);

    // Sequential heading ids (must match extractOutline's order)
    let i = 0;
    els.article.querySelectorAll("h1, h2, h3, h4").forEach(function (h) {
      const id = "sec-" + i++;
      h.id = id;
      const a = document.createElement("a");
      a.className = "anchor";
      a.href = "#" + moduleId + "&" + id;
      a.textContent = "#";
      h.appendChild(a);
    });

    // Syntax highlight + copy buttons
    els.article.querySelectorAll("pre").forEach(function (pre) {
      const code = pre.querySelector("code");
      if (code) { try { hljs.highlightElement(code); } catch (e) {} }
      addCopyButton(pre);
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

  function addCopyButton(pre) {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.title = "Copy";
    btn.textContent = "⧉";
    btn.addEventListener("click", function () {
      const text = (pre.querySelector("code") || pre).innerText;
      const done = function () { btn.textContent = "✓"; setTimeout(function () { btn.textContent = "⧉"; }, 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
    pre.appendChild(btn);
  }

  /* ---------- Routing ---------- */
  function currentNoteId() {
    return (location.hash.replace(/^#/, "").split("&")[0]) || "";
  }
  function currentHeadingId() {
    return (location.hash.split("&")[1]) || "";
  }

  function scrollToHeading(headingId) {
    if (headingId) {
      const t = document.getElementById(headingId);
      if (t) { setTimeout(function () { t.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); return; }
    }
    window.scrollTo({ top: 0 });
  }

  async function loadNote(mod) {
    els.article.innerHTML = '<p class="loading">Loading…</p>';
    try {
      const res = await fetch(mod.file, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      const md = await res.text();
      renderMarkdown(md, mod.id);
      currentRendered = mod.id;
      if (!outlines[mod.id]) { outlines[mod.id] = extractOutline(md); setDefaultExpanded(mod.id); }
      expanded.add("mod:" + mod.id);
      document.title = mod.title + " · Protein Design Notes";
    } catch (err) {
      currentRendered = null;
      els.article.innerHTML =
        '<h1>Could not load note</h1><p>Failed to fetch <code>' + mod.file +
        '</code>.</p><p style="color:var(--text-faint)">' + String(err) + "</p>" +
        '<p style="color:var(--text-faint)">Tip: open this site through a web server (e.g. <code>python3 -m http.server</code>) or via GitHub Pages — opening the HTML file directly blocks fetch.</p>';
    }
    renderSidebar();
  }

  function route() {
    const id = currentNoteId();
    const mod = modules.find(function (m) { return m.id === id; }) || modules[0];
    if (!mod) return;
    if (mod.id !== id) { location.replace("#" + mod.id); return; }

    const heading = currentHeadingId();
    if (currentRendered === mod.id) {
      scrollToHeading(heading);
      renderSidebar();
    } else {
      loadNote(mod).then(function () { scrollToHeading(heading); });
    }
    closeSidebar();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Sidebar tree rendering ---------- */
  function toggle(key) { if (expanded.has(key)) expanded.delete(key); else expanded.add(key); }

  async function toggleModule(mod) {
    const k = "mod:" + mod.id;
    if (expanded.has(k)) { expanded.delete(k); renderSidebar(); }
    else { expanded.add(k); await ensureOutline(mod); renderSidebar(); }
  }

  function makeRow(opts) {
    const row = document.createElement("div");
    row.className = "tree-row" + (opts.active ? " active" : "");
    row.style.paddingLeft = (8 + opts.depth * 14) + "px";

    const caret = document.createElement("span");
    caret.className = "tree-caret" + (opts.hasChildren ? "" : " leaf");
    caret.textContent = opts.hasChildren ? (opts.isOpen ? "▾" : "▸") : "";
    if (opts.hasChildren) {
      caret.addEventListener("click", function (e) { e.stopPropagation(); opts.onCaret(); });
    }

    const label = document.createElement("span");
    label.className = "tree-label";
    label.textContent = opts.label;

    row.appendChild(caret);
    row.appendChild(label);
    row.addEventListener("click", opts.onLabel);
    return row;
  }

  function nodeMatches(node, q) {
    if (!q) return true;
    if (node.title.toLowerCase().indexOf(q) !== -1) return true;
    return node.children.some(function (c) { return nodeMatches(c, q); });
  }

  function renderNode(node, mod, depth, q, activeHeading) {
    if (q && !nodeMatches(node, q)) return null;
    const key = mod.id + ":" + node.id;
    const hasChildren = node.children.length > 0;
    const isOpen = q ? true : expanded.has(key);

    const wrap = document.createElement("div");
    wrap.className = "tree-item";
    wrap.appendChild(makeRow({
      depth: depth,
      label: node.title,
      hasChildren: hasChildren,
      isOpen: isOpen,
      active: mod.id === currentNoteId() && activeHeading === node.id,
      onCaret: function () { toggle(key); renderSidebar(); },
      onLabel: function () { location.hash = "#" + mod.id + "&" + node.id; },
    }));

    if (hasChildren && isOpen) {
      const kids = document.createElement("div");
      kids.className = "tree-children";
      node.children.forEach(function (c) {
        const el = renderNode(c, mod, depth + 1, q, activeHeading);
        if (el) kids.appendChild(el);
      });
      wrap.appendChild(kids);
    }
    return wrap;
  }

  function renderSidebar() {
    const q = els.filter.value.toLowerCase().trim();
    const activeMod = currentNoteId();
    const activeHeading = currentHeadingId();
    els.nav.innerHTML = "";

    modules.forEach(function (mod) {
      const outline = outlines[mod.id] || [];
      const moduleMatches = !q || mod.title.toLowerCase().indexOf(q) !== -1 ||
        outline.some(function (n) { return nodeMatches(n, q); });
      if (!moduleMatches) return;

      const modKey = "mod:" + mod.id;
      const isOpen = q ? true : expanded.has(modKey);

      const item = document.createElement("div");
      item.className = "tree-item tree-module";
      item.appendChild(makeRow({
        depth: 0,
        label: mod.title,
        hasChildren: true,
        isOpen: isOpen,
        active: mod.id === activeMod && !activeHeading,
        onCaret: function () { toggleModule(mod); },
        onLabel: function () { location.hash = "#" + mod.id; },
      }));

      if (isOpen && outline.length) {
        const kids = document.createElement("div");
        kids.className = "tree-children";
        outline.forEach(function (n) {
          const el = renderNode(n, mod, 1, q, activeHeading);
          if (el) kids.appendChild(el);
        });
        item.appendChild(kids);
      }
      els.nav.appendChild(item);
    });

    if (!els.nav.children.length) {
      els.nav.innerHTML = '<div class="nav-empty">No notes' + (q ? " match" : " yet") + ".</div>";
    }
  }

  els.filter.addEventListener("input", renderSidebar);

  /* ---------- Boot ---------- */
  async function boot() {
    initTheme();
    let manifest = { modules: [] };
    try {
      const res = await fetch("notes.json", { cache: "no-cache" });
      manifest = await res.json();
    } catch (e) {}

    modules = manifest.modules || [];
    if (manifest.title) document.querySelector(".brand-text").textContent = manifest.title;
    if (manifest.repo) { els.repoLink.href = manifest.repo; els.repoLink.hidden = false; }

    // Pre-build outlines so the tree is fully browsable from the start.
    await Promise.all(modules.map(function (m) { return ensureOutline(m); }));

    renderSidebar();
    route();
  }

  boot();
})();
