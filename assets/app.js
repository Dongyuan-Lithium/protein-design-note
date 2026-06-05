/* Protein Design Notes — tiny no-build notes app.
   The sidebar is a live table of contents: it follows your reading position,
   auto-opening the section you're in and closing the ones you've left. */

(function () {
  "use strict";

  const els = {
    nav: document.getElementById("nav"),
    article: document.getElementById("article"),
    filter: document.getElementById("filter"),
    sidebar: document.getElementById("sidebar"),
    backdrop: document.getElementById("backdrop"),
    progress: document.getElementById("progress"),
    menuToggle: document.getElementById("menu-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    repoLink: document.getElementById("repo-link"),
    hljsLight: document.getElementById("hljs-light"),
    hljsDark: document.getElementById("hljs-dark"),
  };

  const ACTIVE_LINE = 96;         // px below the top where a heading becomes "current"

  let modules = [];               // [{id, title, file}]
  const outlines = {};            // moduleId -> nested heading nodes (top H1 unwrapped)
  let currentRendered = null;     // moduleId whose markdown is in the article
  let activeHeadingId = null;     // sec-N currently being read (drives the accordion)
  let treeIndex = {};             // headingId -> { row, childrenEl, caret, hasChildren }
  let filtering = false;
  let scrollRaf = 0;

  /* ---------- Theme ---------- */
  // Minimal line icons (feather-style), inherit color via currentColor.
  const ICON_MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const ICON_SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeToggle.innerHTML = theme === "dark" ? ICON_MOON : ICON_SUN;
    els.hljsDark.disabled = theme !== "dark";
    els.hljsLight.disabled = theme === "dark";
    try { localStorage.setItem("pdn-theme", theme); } catch (e) {}
  }
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("pdn-theme"); } catch (e) {}
    applyTheme(saved === "light" ? "light" : "dark");
  }
  els.themeToggle.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ---------- Mobile sidebar ---------- */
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
      if (m) { flat.push({ level: m[1].length, title: m[2].trim(), id: "sec-" + idx }); idx++; }
    }
    let roots = nest(flat);
    // A single top-level H1 is the note title — already shown as the module label,
    // so unwrap it and let its H2 sections be the top of the tree (no duplicate row).
    if (roots.length === 1 && roots[0].level === 1) roots = roots[0].children;
    return roots;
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

  // Chain of node ids from the outline root down to `headingId` (inclusive).
  function pathToHeading(nodes, headingId, acc) {
    for (let i = 0; i < (nodes || []).length; i++) {
      const n = nodes[i];
      if (n.id === headingId) { acc.push(n.id); return true; }
      if (pathToHeading(n.children, headingId, acc)) { acc.push(n.id); return true; }
    }
    return false;
  }

  async function ensureOutline(mod) {
    if (outlines[mod.id]) return;
    try {
      const res = await fetch(mod.file, { cache: "no-cache" });
      outlines[mod.id] = extractOutline(await res.text());
    } catch (e) {
      outlines[mod.id] = [];
    }
  }

  /* ---------- Markdown rendering ---------- */
  function renderMarkdown(md, moduleId) {
    marked.setOptions({ gfm: true, breaks: false });
    els.article.innerHTML = marked.parse(md);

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

    els.article.querySelectorAll("pre").forEach(function (pre) {
      const code = pre.querySelector("code");
      if (code) { try { hljs.highlightElement(code); } catch (e) {} }
      addCopyButton(pre);
    });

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
  function currentNoteId() { return (location.hash.replace(/^#/, "").split("&")[0]) || ""; }
  function currentHeadingId() { return (location.hash.split("&")[1]) || ""; }
  function go(modId, headingId) { location.hash = "#" + modId + (headingId ? "&" + headingId : ""); }

  function scrollToHeading(headingId) {
    if (headingId) {
      const t = document.getElementById(headingId);
      if (t) { setTimeout(function () { t.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); return; }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function loadNote(mod) {
    els.article.innerHTML = '<p class="loading">Loading…</p>';
    activeHeadingId = null;
    try {
      const res = await fetch(mod.file, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      const md = await res.text();
      renderMarkdown(md, mod.id);
      currentRendered = mod.id;
      if (!outlines[mod.id]) outlines[mod.id] = extractOutline(md);
      document.title = mod.title + " · Protein Design Notes";
    } catch (err) {
      currentRendered = null;
      els.article.innerHTML =
        '<h1>Could not load note</h1><p>Failed to fetch <code>' + mod.file +
        '</code>.</p><p style="color:var(--text-faint)">' + String(err) + "</p>" +
        '<p style="color:var(--text-faint)">Tip: open this site through a web server (e.g. <code>python3 -m http.server</code>) or via GitHub Pages — opening the HTML file directly blocks fetch.</p>';
    }
  }

  function route() {
    const id = currentNoteId();
    const mod = modules.find(function (m) { return m.id === id; }) || modules[0];
    if (!mod) return;
    if (mod.id !== id) { location.replace("#" + mod.id); return; }

    const heading = currentHeadingId();
    if (currentRendered === mod.id) {
      if (heading) activeHeadingId = heading;
      scrollToHeading(heading);
      renderSidebar();
      updateActiveStates();
    } else {
      loadNote(mod).then(function () {
        if (heading) activeHeadingId = heading;
        scrollToHeading(heading);
        renderSidebar();
        if (heading) updateActiveStates();
        else requestAnimationFrame(refreshActive);
      });
    }
    closeSidebar();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Sidebar rows ---------- */
  function makeRow(opts) {
    const row = document.createElement("div");
    row.className = "tree-row";
    row.style.paddingLeft = (10 + opts.depth * 13) + "px";

    const caret = document.createElement("span");
    caret.className = "tree-caret" + (opts.hasChildren ? "" : " leaf") + (opts.open ? " open" : "");
    caret.textContent = opts.hasChildren ? "▸" : "";

    const label = document.createElement("span");
    label.className = "tree-label";
    label.textContent = opts.label;

    row.appendChild(caret);
    row.appendChild(label);
    row.addEventListener("click", opts.onClick);
    row._caret = caret;
    return row;
  }

  // Build a heading node's DOM once; scroll updates only toggle classes (smooth, no rebuild).
  function buildNode(node, mod, depth) {
    const hasChildren = node.children.length > 0;
    const wrap = document.createElement("div");
    wrap.className = "tree-item";

    const row = makeRow({
      depth: depth,
      label: node.title,
      hasChildren: hasChildren,
      open: false,
      onClick: function () { go(mod.id, node.id); },
    });
    wrap.appendChild(row);

    let childrenEl = null;
    if (hasChildren) {
      childrenEl = document.createElement("div");
      childrenEl.className = "tree-children collapsible";
      node.children.forEach(function (c) { childrenEl.appendChild(buildNode(c, mod, depth + 1)); });
      wrap.appendChild(childrenEl);
    }

    treeIndex[node.id] = { row: row, childrenEl: childrenEl, caret: row._caret, hasChildren: hasChildren };
    return wrap;
  }

  /* ---------- Sidebar (normal mode) ---------- */
  function renderSidebar() {
    const q = els.filter.value.toLowerCase().trim();
    if (q) { renderFiltered(q); return; }

    filtering = false;
    const activeMod = currentNoteId();
    els.nav.innerHTML = "";
    treeIndex = {};

    modules.forEach(function (mod) {
      const isCurrent = mod.id === activeMod;
      const item = document.createElement("div");
      item.className = "tree-item tree-module" + (isCurrent ? " current" : "");

      const modRow = makeRow({
        depth: 0,
        label: mod.title,
        hasChildren: true,
        open: isCurrent,
        onClick: function () { go(mod.id, ""); },
      });
      modRow.classList.add("tree-mod-row");
      item.appendChild(modRow);

      if (isCurrent && (outlines[mod.id] || []).length) {
        const kids = document.createElement("div");
        kids.className = "tree-children";           // the note's TOC: always visible
        outlines[mod.id].forEach(function (n) { kids.appendChild(buildNode(n, mod, 1)); });
        item.appendChild(kids);
      }
      els.nav.appendChild(item);
    });

    if (!els.nav.children.length) els.nav.innerHTML = '<div class="nav-empty">No notes yet.</div>';
    updateActiveStates();
  }

  // Reflect the current reading position: open the active branch, close the rest.
  function updateActiveStates() {
    if (filtering) return;
    const pathSet = new Set();
    if (activeHeadingId && outlines[currentNoteId()]) {
      const path = [];
      pathToHeading(outlines[currentNoteId()], activeHeadingId, path);
      path.forEach(function (id) { pathSet.add(id); });
    }

    Object.keys(treeIndex).forEach(function (id) {
      const entry = treeIndex[id];
      entry.row.classList.toggle("active", id === activeHeadingId);
      if (entry.hasChildren) {
        const open = pathSet.has(id);
        entry.childrenEl.classList.toggle("open", open);
        entry.caret.classList.toggle("open", open);
      }
    });

    if (activeHeadingId && treeIndex[activeHeadingId]) scrollRowIntoView(treeIndex[activeHeadingId].row);
  }

  function scrollRowIntoView(row) {
    const sb = els.sidebar, r = row.getBoundingClientRect(), s = sb.getBoundingClientRect();
    if (r.top < s.top + 10) sb.scrollTop += r.top - s.top - 10;
    else if (r.bottom > s.bottom - 10) sb.scrollTop += r.bottom - s.bottom + 10;
  }

  /* ---------- Sidebar (filter mode) ---------- */
  function nodeMatches(node, q) {
    if (node.title.toLowerCase().indexOf(q) !== -1) return true;
    return node.children.some(function (c) { return nodeMatches(c, q); });
  }

  function renderFilteredNode(node, mod, depth, q) {
    if (!nodeMatches(node, q)) return null;
    const hasChildren = node.children.length > 0;
    const wrap = document.createElement("div");
    wrap.className = "tree-item";
    wrap.appendChild(makeRow({
      depth: depth, label: node.title, hasChildren: hasChildren, open: true,
      onClick: function () { go(mod.id, node.id); },
    }));
    if (hasChildren) {
      const kids = document.createElement("div");
      kids.className = "tree-children";
      node.children.forEach(function (c) {
        const el = renderFilteredNode(c, mod, depth + 1, q);
        if (el) kids.appendChild(el);
      });
      wrap.appendChild(kids);
    }
    return wrap;
  }

  function renderFiltered(q) {
    filtering = true;
    els.nav.innerHTML = "";
    treeIndex = {};
    modules.forEach(function (mod) {
      const outline = outlines[mod.id] || [];
      const titleHit = mod.title.toLowerCase().indexOf(q) !== -1;
      const hits = outline.filter(function (n) { return nodeMatches(n, q); });
      if (!titleHit && !hits.length) return;

      const item = document.createElement("div");
      item.className = "tree-item tree-module";
      const modRow = makeRow({
        depth: 0, label: mod.title, hasChildren: true, open: true,
        onClick: function () { go(mod.id, ""); },
      });
      modRow.classList.add("tree-mod-row");
      item.appendChild(modRow);

      const shown = titleHit ? outline : hits;
      if (shown.length) {
        const kids = document.createElement("div");
        kids.className = "tree-children";
        shown.forEach(function (n) {
          const el = renderFilteredNode(n, mod, 1, q);
          if (el) kids.appendChild(el);
        });
        item.appendChild(kids);
      }
      els.nav.appendChild(item);
    });
    if (!els.nav.children.length) els.nav.innerHTML = '<div class="nav-empty">No notes match.</div>';
  }

  els.filter.addEventListener("input", renderSidebar);

  /* ---------- Scroll spy + reading progress ---------- */
  function computeActiveHeading() {
    const heads = els.article.querySelectorAll("h1, h2, h3, h4");
    if (!heads.length) return null;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      return heads[heads.length - 1].id;        // pinned to the last section at the very bottom
    }
    let current = heads[0].id;
    for (let i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top - ACTIVE_LINE <= 1) current = heads[i].id;
      else break;
    }
    return current;
  }

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    els.progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }

  function refreshActive() {
    const id = computeActiveHeading();
    if (id !== activeHeadingId) { activeHeadingId = id; updateActiveStates(); }
  }

  function onScroll() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(function () {
      scrollRaf = 0;
      updateProgress();
      if (!filtering) refreshActive();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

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

    // Prebuild outlines so search works across notes from the start.
    await Promise.all(modules.map(function (m) { return ensureOutline(m); }));

    route();
    updateProgress();
  }

  boot();
})();
