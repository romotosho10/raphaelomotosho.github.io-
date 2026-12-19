/* ==========================================================================
   Raphael Omotosho — CLI portfolio behaviour
   Vanilla JavaScript. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const D = window.PORTFOLIO;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const profile = D.profile;
  const repos = D.repos;

  /* ======================================================================
     Theme
     ====================================================================== */
  const themeBtn = $("#themeToggle");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("raphael-theme", theme); } catch (e) { /* ignore */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "paper" ? "#f3efe6" : "#060809");
  }
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("raphael-theme") || "dark"; } catch (e) { /* ignore */ }
  applyTheme(savedTheme === "paper" ? "paper" : "dark");
  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "paper" ? "dark" : "paper";
    applyTheme(next);
    return next;
  }
  themeBtn.addEventListener("click", toggleTheme);

  /* ======================================================================
     Clock
     ====================================================================== */
  const clockEl = $("#clock");
  function tickClock() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    clockEl.textContent = p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }
  tickClock();
  setInterval(tickClock, 1000);
  $("#year").textContent = String(new Date().getFullYear());

  /* ======================================================================
     Boot overlay
     ====================================================================== */
  const bootEl = $("#boot");
  const bootLog = $("#bootLog");
  function finishBoot() {
    bootEl.classList.add("done");
    setTimeout(() => { bootEl.style.display = "none"; }, 500);
    revealHero();
  }
  (function runBoot() {
    let seen = false;
    try { seen = sessionStorage.getItem("raphael-booted") === "1"; } catch (e) { /* ignore */ }
    if (reduceMotion || seen) {
      bootEl.style.display = "none";
      return;
    }
    const steps = [
      ['<span class="brand">raphael@omotosho</span> — operator console v2.0', 0],
      ['<span class="dim">booting profile…</span>', 120],
      ['<span class="ok">[ ok ]</span> mounted /dev/systems', 260],
      ['<span class="ok">[ ok ]</span> indexed 10 repos + 1 collaboration', 400],
      ['<span class="ok">[ ok ]</span> loaded design principles', 540],
      ['<span class="ok">[ ok ]</span> started live graph simulation', 680],
      ['<span class="warn">[ .. ]</span> coffee level 42% — non-blocking', 820],
      ['<span class="ok">[ ok ]</span> shell ready. welcome.', 980]
    ];
    let i = 0;
    let finished = false;
    function next() {
      if (finished) return;
      if (i >= steps.length) {
        finished = true;
        try { sessionStorage.setItem("raphael-booted", "1"); } catch (e) { /* ignore */ }
        setTimeout(finishBoot, 260);
        return;
      }
      const [text, delay] = steps[i++];
      const div = document.createElement("div");
      div.innerHTML = text;
      bootLog.appendChild(div);
      setTimeout(next, i === 1 ? 80 : 130 + Math.min(delay, 60));
    }
    function skip() {
      if (finished) return;
      finished = true;
      bootLog.innerHTML = steps.map((s) => "<div>" + s[0] + "</div>").join("");
      try { sessionStorage.setItem("raphael-booted", "1"); } catch (e) { /* ignore */ }
      setTimeout(finishBoot, 120);
    }
    next();
    bootEl.addEventListener("click", skip);
    window.addEventListener("keydown", function onKey(e) {
      if (finished) { window.removeEventListener("keydown", onKey); return; }
      if (!e.metaKey && !e.ctrlKey) { skip(); window.removeEventListener("keydown", onKey); }
    });
  })();

  /* ======================================================================
     Reveal on scroll + hero reveal
     ====================================================================== */
  const revealEls = $$(".reveal");
  let heroRevealed = false;
  function revealHero() {
    if (heroRevealed) return;
    heroRevealed = true;
    const heroEls = $$(".hero .reveal");
    heroEls.forEach((el, i) => setTimeout(() => el.classList.add("in"), 60 + i * 80));
  }
  const io = ("IntersectionObserver" in window)
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  revealEls.forEach((el) => {
    if (el.closest(".hero")) return; // hero handled separately
    if (io) io.observe(el); else el.classList.add("in");
  });
  // If boot was skipped instantly we still reveal once DOM is ready
  if (bootEl.style.display === "none") {
    setTimeout(revealHero, 60);
  } else {
    // safety: never leave hero hidden if boot events fail
    setTimeout(revealHero, 2600);
  }

  /* ======================================================================
     Counters
     ====================================================================== */
  function animateCount(el) {
    const target = Number(el.getAttribute("data-count")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const t0 = performance.now();
    const dur = 1300;
    function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  const statNums = $$(".stat-num");
  if (statNums.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      const so = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            so.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      statNums.forEach((el) => so.observe(el));
    } else {
      statNums.forEach((el) => { el.textContent = (el.getAttribute("data-count") || "0") + (el.getAttribute("data-suffix") || ""); });
    }
  }

  /* ======================================================================
     Matrix background (code rain, subtle)
     ====================================================================== */
  (function matrix() {
    const canvas = $("#matrix");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const glyphs = "01{}[]()<>/$#;:=+*_-&|!?".split("");
    const fontSize = 14;
    let cols = 0, drops = [], speeds = [], dpr = 1, w = 0, h = 0;
    let last = 0, rafId = 0, running = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / (fontSize * 1.25));
      drops = new Array(cols);
      speeds = new Array(cols);
      for (let i = 0; i < cols; i++) {
        drops[i] = Math.random() * -60;
        speeds[i] = 0.35 + Math.random() * 0.85;
      }
    }

    function draw(now) {
      rafId = requestAnimationFrame(draw);
      if (!running) return;
      if (now - last < 66) return; // ~15fps: calm and cheap
      last = now;
      ctx.clearRect(0, 0, w, h);
      const isPaper = document.documentElement.getAttribute("data-theme") === "paper";
      const ink = isPaper ? "12, 138, 88" : "77, 240, 165";
      ctx.font = fontSize + "px 'JetBrains Mono', monospace";
      ctx.textBaseline = "top";
      for (let i = 0; i < cols; i++) {
        const x = i * fontSize * 1.25 + 4;
        const y = drops[i] * (fontSize + 6);
        if (y > -fontSize && y < h) {
          const g = glyphs[Math.floor(Math.random() * glyphs.length)];
          const bright = Math.random() < 0.08;
          ctx.fillStyle = "rgba(" + ink + "," + (bright ? 0.5 : 0.16 + Math.random() * 0.14) + ")";
          ctx.fillText(g, x, y);
        }
        drops[i] += speeds[i];
        if (y > h && Math.random() > 0.975) drops[i] = Math.random() * -30;
      }
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => { running = !document.hidden; });
    rafId = requestAnimationFrame(draw);
    // stop drawing when the element is hidden by CSS
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) cancelAnimationFrame(rafId);
  })();

  /* ======================================================================
     Hero system graph (SVG + animated packets)
     ====================================================================== */
  (function heroGraph() {
    const svg = $("#heroGraph");
    if (!svg) return;
    const NS = "http://www.w3.org/2000/svg";
    const cx = 320, cy = 250, rx = 232, ry = 186;
    const nodes = [
      { label: "next.js", sub: "web" },
      { label: "react", sub: "ui" },
      { label: "fastapi", sub: "api" },
      { label: "python", sub: "workers" },
      { label: "redis", sub: "queue" },
      { label: "kafka", sub: "streams" },
      { label: "postgres", sub: "state" },
      { label: "docker", sub: "ship" }
    ];
    const defs = document.createElementNS(NS, "defs");
    svg.appendChild(defs);

    const pathsGroup = document.createElementNS(NS, "g");
    const nodesGroup = document.createElementNS(NS, "g");
    const packetsGroup = document.createElementNS(NS, "g");
    svg.appendChild(pathsGroup);
    svg.appendChild(nodesGroup);
    if (!reduceMotion) svg.appendChild(packetsGroup);

    nodes.forEach((n, i) => {
      const ang = (-Math.PI / 2) + (i * 2 * Math.PI) / nodes.length;
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const nx = cx + ux * rx, ny = cy + uy * ry;

      // edge path from hub edge to node edge (slightly bowed)
      const sx = cx + ux * 70, sy = cy + uy * 70;
      const ex = nx - ux * 58, ey = ny - uy * 24;
      const bend = (i % 2 === 0 ? 1 : -1) * 18;
      const mx = (sx + ex) / 2 + (-uy) * bend;
      const my = (sy + ey) / 2 + (ux) * bend;
      const pid = "gpath-" + i;

      const path = document.createElementNS(NS, "path");
      path.setAttribute("id", pid);
      path.setAttribute("class", "gpath");
      path.setAttribute("d", "M" + sx.toFixed(1) + " " + sy.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + ex.toFixed(1) + " " + ey.toFixed(1));
      path.style.animationDelay = (-i * 1.7) + "s";
      pathsGroup.appendChild(path);

      // node box
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "gnode");
      g.setAttribute("transform", "translate(" + (nx - 54).toFixed(1) + " " + (ny - 22).toFixed(1) + ")");
      const rect = document.createElementNS(NS, "rect");
      rect.setAttribute("width", "108");
      rect.setAttribute("height", "44");
      rect.setAttribute("rx", "10");
      g.appendChild(rect);
      const label = document.createElementNS(NS, "text");
      label.setAttribute("class", "g-label");
      label.setAttribute("x", "54");
      label.setAttribute("y", "20");
      label.setAttribute("text-anchor", "middle");
      label.textContent = n.label;
      g.appendChild(label);
      const sub = document.createElementNS(NS, "text");
      sub.setAttribute("class", "g-sub");
      sub.setAttribute("x", "54");
      sub.setAttribute("y", "34");
      sub.setAttribute("text-anchor", "middle");
      sub.textContent = n.sub;
      g.appendChild(sub);
      nodesGroup.appendChild(g);

      // packet that travels to the node and returns
      if (!reduceMotion) {
        const pkt = document.createElementNS(NS, "circle");
        pkt.setAttribute("r", "3.2");
        pkt.setAttribute("class", "pkt" + (i % 2 ? " alt" : ""));
        const am = document.createElementNS(NS, "animateMotion");
        const dur = (2.6 + (i % 3) * 0.7).toFixed(1) + "s";
        am.setAttribute("dur", dur);
        am.setAttribute("begin", (0.25 + i * 0.38).toFixed(2) + "s");
        am.setAttribute("repeatCount", "indefinite");
        am.setAttribute("keyPoints", "0;1;0");
        am.setAttribute("keyTimes", "0;0.5;1");
        am.setAttribute("calcMode", "linear");
        const mp = document.createElementNS(NS, "mpath");
        mp.setAttribute("href", "#" + pid);
        mp.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#" + pid);
        am.appendChild(mp);
        pkt.appendChild(am);
        packetsGroup.appendChild(pkt);
      }
    });

    // hub
    const ring = document.createElementNS(NS, "circle");
    ring.setAttribute("class", "hub-ring");
    ring.setAttribute("cx", cx); ring.setAttribute("cy", cy); ring.setAttribute("r", "80");
    svg.appendChild(ring);
    const inner = document.createElementNS(NS, "circle");
    inner.setAttribute("class", "hub-inner");
    inner.setAttribute("cx", cx); inner.setAttribute("cy", cy); inner.setAttribute("r", "58");
    svg.appendChild(inner);
    const t1 = document.createElementNS(NS, "text");
    t1.setAttribute("class", "hub-title");
    t1.setAttribute("x", cx); t1.setAttribute("y", cy - 2);
    t1.setAttribute("text-anchor", "middle");
    t1.textContent = "raphael";
    svg.appendChild(t1);
    const t2 = document.createElementNS(NS, "text");
    t2.setAttribute("class", "hub-sub");
    t2.setAttribute("x", cx); t2.setAttribute("y", cy + 17);
    t2.setAttribute("text-anchor", "middle");
    t2.textContent = "systems";
    svg.appendChild(t2);
  })();

  /* ======================================================================
     Hero feed ticker (clearly labelled "live simulation")
     ====================================================================== */
  (function feed() {
    const el = $("#feedLines");
    if (!el) return;
    const lines = [
      '$ deploy lid --prod <span class="ok">✓ ready</span>',
      '[check] batch #4812 · invariants <span class="ok">held</span> · 3ms',
      '[queue] redis · <span class="cy">4 jobs</span> running · 0 retries',
      '[stream] payments topic · <span class="ok">8,450 evt/s</span> · p50 12ms',
      '[graph] earl query · <span class="ok">1ms</span> · source NSTG 2022',
      '[webhook] paystack payment.verified · <span class="ok">signed ✓</span>',
      '[gitops] manifest generated · <span class="cy">dev → prod</span>',
      '[pii] shield scrubbed 1 record · <span class="ok">zero retained</span>',
      '[alert] chargebacks added to formula · <span class="warn">re-derived</span>'
    ];
    let idx = 0;
    function push() {
      const div = document.createElement("div");
      div.className = "feed-line";
      div.innerHTML = lines[idx % lines.length];
      idx++;
      el.appendChild(div);
      while (el.children.length > 3) el.removeChild(el.firstChild);
    }
    if (reduceMotion) {
      for (let k = 0; k < 3; k++) {
        const div = document.createElement("div");
        div.className = "feed-line";
        div.innerHTML = lines[k];
        el.appendChild(div);
      }
      return;
    }
    push(); push();
    setInterval(push, 2100);
  })();

  /* ======================================================================
     Role typewriter
     ====================================================================== */
  (function typer() {
    const el = $("#roleType");
    if (!el) return;
    const roles = profile.roles;
    if (reduceMotion) { el.textContent = roles.join(" · "); return; }
    let r = 0, c = 0, deleting = false;
    function step() {
      const word = roles[r];
      if (!deleting) {
        c++;
        el.textContent = word.slice(0, c);
        if (c === word.length) { deleting = true; setTimeout(step, 1700); return; }
        setTimeout(step, 62 + Math.random() * 45);
      } else {
        c--;
        el.textContent = word.slice(0, c);
        if (c === 0) { deleting = false; r = (r + 1) % roles.length; setTimeout(step, 280); return; }
        setTimeout(step, 28);
      }
    }
    step();
  })();

  /* ======================================================================
     Scroll progress + active nav link
     ====================================================================== */
  (function scrollFx() {
    const bar = $("#scrollProgress");
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.width = (p * 100).toFixed(2) + "%";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = $$(".nav a");
    const sections = links.map((a) => document.getElementById(a.getAttribute("data-nav"))).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const no = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === entry.target.id));
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
      sections.forEach((s) => no.observe(s));
    }
  })();

  /* ======================================================================
     Render: stack
     ====================================================================== */
  (function renderStack() {
    const grid = $("#stackGrid");
    if (!grid) return;
    grid.innerHTML = D.stack.map((group, gi) => {
      const chips = group.items.map((item, i) =>
        '<span class="chip" style="--i:' + (i + 3) + '">' + esc(item) + "</span>"
      ).join("");
      return (
        '<article class="stack-card reveal" aria-label="' + esc(group.title) + '">' +
          '<div class="sc-head"><span class="sc-dir">~/stack/' + esc(group.dir) + '</span><span class="sc-title">' + esc(group.title) + "</span></div>" +
          '<p class="sc-note">' + esc(group.note) + "</p>" +
          '<div class="sc-items">' + chips + "</div>" +
        "</article>"
      );
    }).join("");
    $$(".stack-card", grid).forEach((el, i) => { el.style.transitionDelay = (i * 40) + "ms"; });
    if (io) $$(".stack-card.reveal", grid).forEach((el) => io.observe(el));
    else $$(".stack-card.reveal", grid).forEach((el) => el.classList.add("in"));
  })();

  /* ======================================================================
     Render: repos + filter + search + modal
     ====================================================================== */
  const repoGrid = $("#repoGrid");
  const repoMeta = $("#repoMeta");
  const repoFilters = $("#repoFilters");
  const repoSearch = $("#repoSearch");
  const state = { cat: "all", q: "" };

  const cats = [
    { id: "all", label: "all" },
    { id: "systems", label: "systems" },
    { id: "web", label: "web" },
    { id: "health", label: "health" },
    { id: "sandbox", label: "sandbox" }
  ];

  function visibilityLabel(v) {
    if (v === "private") return "private repo";
    if (v === "collaboration") return "collaboration";
    return "public";
  }

  function renderFilters() {
    repoFilters.innerHTML = cats.map((c) => {
      const count = c.id === "all" ? repos.length : repos.filter((r) => r.category === c.id).length;
      return '<button type="button" class="filter-btn' + (state.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' +
        esc(c.label) + '<span class="cnt">' + count + "</span></button>";
    }).join("");
  }

  function repoCard(repo, idx) {
    const tags = repo.tags.slice(0, 5).map((t) => "<span>" + esc(t) + "</span>").join("");
    const metrics = repo.metrics && repo.metrics.length
      ? '<div class="rc-metrics">' + repo.metrics.slice(0, 3).map((m) =>
          '<div><span class="rm-val">' + esc(m[0]) + '</span><span class="rm-lbl">' + esc(m[1]) + "</span></div>"
        ).join("") + "</div>"
      : "";
    const live = repo.live
      ? '<a href="' + esc(repo.live) + '" target="_blank" rel="noopener" aria-label="Open live site for ' + esc(repo.name) + '">live ↗</a>'
      : "";
    const source = repo.repo
      ? '<a href="' + esc(repo.repo) + '" target="_blank" rel="noopener" aria-label="Open source for ' + esc(repo.name) + '">source ↗</a>'
      : "";
    return (
      '<article class="repo-card' + (repo.featured ? " featured" : "") + '" style="animation-delay:' + (idx * 45) + 'ms" data-id="' + esc(repo.id) + '">' +
        '<div class="rc-top">' +
          '<span class="rc-idx">' + String(idx + 1).padStart(2, "0") + " / " + String(repos.length).padStart(2, "0") + (repo.featured ? " ★" : "") + "</span>" +
          '<span class="badge ' + esc(repo.visibility) + '">' + esc(visibilityLabel(repo.visibility)) + "</span>" +
        "</div>" +
        "<h3>" + esc(repo.name) + "<small>" + esc(repo.title) + "</small></h3>" +
        '<p class="rc-blurb">' + esc(repo.blurb) + "</p>" +
        metrics +
        '<div class="rc-tags">' + tags + "</div>" +
        '<div class="rc-foot">' +
          '<span class="lang"><i style="--c:' + esc(repo.langColor) + '"></i>' + esc(repo.lang) + "</span>" +
          '<span class="rc-year">' + esc(repo.year) + "</span>" +
          '<div class="rc-links">' + live + source +
            '<button type="button" data-inspect="' + esc(repo.id) + '" aria-label="Inspect ' + esc(repo.name) + '">inspect →</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderRepos() {
    const q = state.q.trim().toLowerCase();
    const list = repos.filter((r) => {
      const catOk = state.cat === "all" || r.category === state.cat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [r.name, r.title, r.blurb, r.lang, r.category, r.visibility, r.owner || "", (r.tags || []).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    repoGrid.innerHTML = list.length
      ? list.map(repoCard).join("")
      : '<div class="repo-empty">$ grep --repo "' + esc(state.q) + '" → no matches. try <span class="c-ok">clear</span> or another filter.</div>';
    const bits = [];
    bits.push('<b>' + list.length + "</b> of " + repos.length + " repos");
    if (state.cat !== "all") bits.push("filter: <b>" + esc(state.cat) + "</b>");
    if (q) bits.push('search: "<b>' + esc(state.q) + "</b>\"");
    repoMeta.innerHTML = "$ ls repos --count → " + bits.join(" · ");
  }

  renderFilters();
  renderRepos();

  repoFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.cat = btn.getAttribute("data-cat");
    renderFilters();
    renderRepos();
  });
  repoSearch.addEventListener("input", () => {
    state.q = repoSearch.value;
    renderRepos();
  });
  repoGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-inspect]");
    if (btn) {
      openRepoModal(btn.getAttribute("data-inspect"));
    }
  });

  /* ---------- Inspect modal ---------- */
  const modal = $("#repoModal");
  const modalBody = $("#modalBody");
  const modalBarTitle = $("#modalBarTitle");

  function openRepoModal(id) {
    const repo = repos.find((r) => r.id === id);
    if (!repo) return;
    const owner = repo.owner || profile.handle;
    modalBarTitle.textContent = "inspect ./repos/" + repo.name;
    const metrics = repo.metrics && repo.metrics.length
      ? '<div class="modal-metrics">' + repo.metrics.map((m) =>
          '<div><span class="rm-val">' + esc(m[0]) + '</span><span class="rm-lbl">' + esc(m[1]) + "</span></div>"
        ).join("") + "</div>"
      : "";
    const overview = (repo.detail.overview || []).map((p) => "<p>" + esc(p) + "</p>").join("");
    const highlights = (repo.detail.highlights || []).map((h) => "<li>" + esc(h) + "</li>").join("");
    const stack = (repo.detail.stack || []).map((t) => '<span class="chip">' + esc(t) + "</span>").join("");
    const liveBtn = repo.live
      ? '<a class="btn btn-primary" href="' + esc(repo.live) + '" target="_blank" rel="noopener">open live site ↗</a>'
      : "";
    const repoBtn = repo.repo
      ? '<a class="btn btn-ghost" href="' + esc(repo.repo) + '" target="_blank" rel="noopener">view source on GitHub ↗</a>'
      : "";
    const note = repo.visibility === "private"
      ? '<p class="modal-note">private repo — the source is not public; the live site is.</p>'
      : (repo.visibility === "collaboration" ? '<p class="modal-note">team project — my contribution lives in a repo owned by ' + esc(owner) + ".</p>" : "");
    modalBody.innerHTML =
      '<div class="modal-kicker">$ cat ./repos/' + esc(repo.name) + ' — ' + esc(repo.year) + " · " + esc(visibilityLabel(repo.visibility)) + " · " + esc(repo.lang) + "</div>" +
      "<h3>" + esc(repo.title) + "<small>" + esc(owner) + "/" + esc(repo.name) + "</small></h3>" +
      overview + metrics +
      "<h4>// what is inside</h4><ul>" + highlights + "</ul>" +
      '<div class="modal-tags">' + stack + "</div>" +
      '<div class="modal-links">' + liveBtn + repoBtn + "</div>" + note;
    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    modalBody.scrollTop = 0;
  }
  $("#modalClose").addEventListener("click", () => { if (modal.open) modal.close(); });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  /* ======================================================================
     Render: case studies
     ====================================================================== */
  const caseTabs = $("#caseTabs");
  const casePanel = $("#casePanel");
  let activeCase = D.cases[0].id;

  function renderCaseTabs() {
    caseTabs.innerHTML = D.cases.map((c) =>
      '<button type="button" class="case-tab" role="tab" id="tab-' + c.id + '" aria-controls="casePanel" aria-selected="' + (c.id === activeCase) + '" data-case="' + c.id + '">' +
        '<span class="tab-dot" aria-hidden="true"></span>' + esc(c.label) + "</button>"
    ).join("");
  }
  function renderCase(id) {
    const c = D.cases.find((x) => x.id === id) || D.cases[0];
    activeCase = c.id;
    const steps = c.flow.map((s, i) =>
      '<div class="flow-step" style="--i:' + i + '">' +
        '<span class="fs-tag">' + esc(s.tag) + '</span>' +
        '<div class="fs-label">' + esc(s.label) + "</div>" +
        '<div class="fs-sub">' + esc(s.sub) + "</div>" +
      "</div>"
    ).join("");
    const decisions = c.decisions.map((d) =>
      "<li><strong>" + esc(d[0]) + "</strong>" + esc(d[1]) + "</li>"
    ).join("");
    const stack = c.stack.map((t) => '<span class="chip">' + esc(t) + "</span>").join("");
    const repo = repos.find((r) => r.id === c.repo);
    casePanel.innerHTML =
      '<div class="case-head">' +
        '<div class="case-kicker">$ ./design-review ' + esc(c.label.toLowerCase().replace(/\s+/g, "-")) + "</div>" +
        "<h3>" + esc(c.title) + "</h3>" +
        '<p class="case-problem">' + esc(c.problem) + "</p>" +
      "</div>" +
      '<div class="flow" role="group" aria-label="Architecture flow">' + steps + "</div>" +
      '<div class="case-body">' +
        "<div>" +
          "<h4>// architecture decisions</h4>" +
          '<ul class="decisions">' + decisions + "</ul>" +
        "</div>" +
        "<div>" +
          '<div class="tradeoff"><b>trade-off</b>' + esc(c.tradeoff) + "</div>" +
          "<h4>// stack</h4>" +
          '<div class="case-stack">' + stack + "</div>" +
          (repo ? '<div class="case-cta"><button type="button" class="btn btn-ghost" data-open-case-repo="' + esc(repo.id) + '">inspect ' + esc(repo.name) + " →</button></div>" : "") +
        "</div>" +
      "</div>";
    renderCaseTabs();
  }
  caseTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".case-tab");
    if (!btn) return;
    renderCase(btn.getAttribute("data-case"));
  });
  casePanel.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-case-repo]");
    if (btn) openRepoModal(btn.getAttribute("data-open-case-repo"));
  });
  renderCase(activeCase);

  /* ======================================================================
     Copy email
     ====================================================================== */
  const copyBtn = $("#copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied ✓";
      } catch (err) {
        copyBtn.textContent = email;
      }
      setTimeout(() => { copyBtn.textContent = original; }, 1800);
    });
  }

  /* ======================================================================
     Shell (shared command interpreter for hero terminal + palette)
     ====================================================================== */
  const COMMANDS = ["help", "ls", "open", "cd", "cat", "whoami", "theme", "contact", "sudo hire-me", "clear", "deploy", "exit"];
  const SECTION_IDS = ["about", "stack", "repos", "design", "contact", "top"];

  function matchRepo(token) {
    if (!token) return null;
    const t = token.toLowerCase().replace(/^\.?\/?(repos\/)?/, "").replace(/\/$/, "");
    return repos.find((r) => r.id === t || r.name.toLowerCase() === t) ||
      repos.find((r) => r.name.toLowerCase().indexOf(t) === 0 || r.id.indexOf(t) === 0) ||
      null;
  }

  class Shell {
    constructor(outEl, inputEl, opts) {
      this.out = outEl;
      this.input = inputEl;
      this.opts = opts || {};
      this.history = [];
      this.hIdx = -1;
      if (inputEl) {
        inputEl.addEventListener("keydown", (e) => this.onKey(e));
      }
    }
    line(html, cls) {
      const div = document.createElement("div");
      div.className = "t-line" + (cls ? " " + cls : "");
      div.innerHTML = html;
      this.out.appendChild(div);
      this.out.scrollTop = this.out.scrollHeight;
      // keep the DOM light
      while (this.out.children.length > 120) this.out.removeChild(this.out.firstChild);
    }
    gap() { const d = document.createElement("div"); d.className = "t-gap"; this.out.appendChild(d); }
    echo(cmd) {
      this.line('<span class="prompt">visitor@raphael<span class="psep">:~$</span></span> ' + esc(cmd), "t-cmd");
    }
    clear() { this.out.innerHTML = ""; }
    onKey(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        const raw = this.input.value;
        this.input.value = "";
        this.submit(raw);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!this.history.length) return;
        this.hIdx = Math.min(this.history.length - 1, this.hIdx + 1);
        this.input.value = this.history[this.history.length - 1 - this.hIdx];
        setTimeout(() => this.input.setSelectionRange(this.input.value.length, this.input.value.length), 0);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (this.hIdx <= -1) return;
        this.hIdx--;
        this.input.value = this.hIdx === -1 ? "" : this.history[this.history.length - 1 - this.hIdx];
      } else if (e.key === "Tab") {
        e.preventDefault();
        this.autocomplete();
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        this.clear();
      }
    }
    autocomplete() {
      const val = this.input.value;
      const parts = val.split(" ");
      const last = parts[parts.length - 1].toLowerCase();
      let pool = [];
      if (parts.length <= 1) pool = COMMANDS.filter((c) => c.indexOf(last) === 0);
      else if (["open", "cd", "cat", "ls"].indexOf(parts[0].toLowerCase()) !== -1) {
        pool = repos.map((r) => r.id).concat(SECTION_IDS).filter((x) => x.indexOf(last) === 0);
      }
      if (pool.length === 1) {
        parts[parts.length - 1] = pool[0];
        this.input.value = parts.join(" ");
      } else if (pool.length > 1) {
        this.line('<span class="t-dim">' + pool.join("  ") + "</span>");
      }
    }
    submit(raw) {
      const cmd = raw.trim();
      this.echo(cmd);
      if (!cmd) return;
      this.history.push(cmd);
      this.hIdx = -1;
      this.exec(cmd);
    }
    exec(cmd) {
      const low = cmd.toLowerCase();
      const parts = low.split(/\s+/);
      const head = parts[0];

      if (head === "help") {
        this.line("available commands:", "t-bold");
        const rows = [
          ["help", "show this list"],
          ["ls / ls repos", "list every repo in the account"],
          ["open <repo>", "inspect a repo — e.g. open lid"],
          ["cd <section>", "jump to about · stack · repos · design · contact"],
          ["cat <about|stack|contact>", "print a quick summary"],
          ["whoami", "who is behind this terminal"],
          ["theme", "switch between dark console and paper"],
          ["contact", "how to reach Raphael"],
          ["sudo hire-me", "you know you want to"],
          ["deploy", "run a mini pipeline"],
          ["clear", "clear this screen"]
        ];
        rows.forEach((r) => this.line('<span class="t-cyan">' + esc(r[0]) + '</span> <span class="t-dim">— ' + esc(r[1]) + "</span>"));
        this.line('<span class="t-dim">tip: press Tab to complete, ↑ for history.</span>');
        return;
      }

      if (head === "clear") { this.clear(); return; }

      if (head === "whoami") {
        this.line('<span class="t-bold">' + esc(profile.name) + "</span> — software engineer · systems design · solutions architecture");
        this.line(esc(profile.tagline));
        this.line('<span class="t-dim">github:</span> ' + esc(profile.github) + ' <span class="t-dim">· email:</span> ' + esc(profile.email));
        return;
      }

      if (head === "ls") {
        const target = parts[1];
        if (target && ["repos", "repo", "./repos", "~/repos"].indexOf(target) === -1) {
          this.line('<span class="t-err">ls: ' + esc(target) + " — the only listing here is ./repos</span>");
          return;
        }
        this.line('<span class="t-dim">' + repos.length + " entries · id · name · access · stack</span>");
        repos.forEach((r, i) => {
          const vis = r.visibility === "private" ? "private" : (r.visibility === "collaboration" ? "team" : "public");
          this.line(
            '<span class="t-dim">' + String(i + 1).padStart(2, "0") + "</span>  " +
            '<span class="t-ok">' + esc(r.id.padEnd(10, " ")).replace(/ /g, "&nbsp;") + "</span> " +
            esc(r.name) + ' <span class="t-dim">· ' + vis + " · " + esc(r.lang) + "</span>"
          );
        });
        this.line('<span class="t-dim">inspect one with:</span> open lid');
        return;
      }

      if (head === "open") {
        const repo = matchRepo(parts[1]);
        if (!repo) {
          this.line('<span class="t-err">open: no repo "' + esc(parts.slice(1).join(" ") || "") + '". try: ls repos</span>');
          return;
        }
        this.line('<span class="t-ok">opening</span> ./repos/' + esc(repo.name) + " …");
        openRepoModal(repo.id);
        if (this.opts.closeOnOpen) this.opts.closeOnOpen();
        return;
      }

      if (head === "cd") {
        const target = (parts[1] || "").replace(/^~\/|\/$/g, "");
        if (target === ".." || target === "" || target === "~") {
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          this.line('<span class="t-ok">→ /top</span>');
          return;
        }
        if (SECTION_IDS.indexOf(target) === -1) {
          this.line('<span class="t-err">cd: no such section "' + esc(target) + '". try: ' + SECTION_IDS.filter((s) => s !== "top").join(" · ") + "</span>");
          return;
        }
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        this.line('<span class="t-ok">→ /' + esc(target) + "</span>");
        if (this.opts.closeOnOpen) this.opts.closeOnOpen();
        return;
      }

      if (head === "cat") {
        const target = (parts[1] || "").replace(/^~\/|\/$/g, "").replace(/\.(md|txt|json)$/i, "");
        if (target === "about" || target === "profile") {
          this.line("Software engineering student who stays up too late thinking about systems.");
          this.line("I design and build software end to end — UI, API, queue, database, deploy.");
          this.line('Focus: systems design · solutions architecture · reliable software.');
          return;
        }
        if (target === "stack" || target === "capabilities") {
          D.stack.forEach((g) => this.line('<span class="t-cyan">' + esc(g.title) + ':</span> ' + esc(g.items.join(", "))));
          return;
        }
        if (target === "contact" || target === "email") {
          this.line('<span class="t-cyan">EMAIL</span>=<span class="t-ok">' + esc(profile.email) + "</span>");
          this.line('<span class="t-cyan">GITHUB</span>=<span class="t-ok">' + esc(profile.github) + "</span>");
          return;
        }
        if (target === "repos" || target === "repo") {
          this.exec("ls repos");
          return;
        }
        this.line('<span class="t-err">cat: ' + esc(parts[1] || "") + " — try: cat about · cat stack · cat contact</span>");
        return;
      }

      if (head === "contact" || head === "email") {
        this.line('email  → <span class="t-ok">' + esc(profile.email) + "</span>");
        this.line('github → <span class="t-ok">' + esc(profile.github) + "</span>");
        return;
      }

      if (head === "theme") {
        const next = toggleTheme();
        this.line('<span class="t-ok">theme → ' + esc(next) + "</span>");
        return;
      }

      if (head === "sudo") {
        if (low.indexOf("hire") !== -1) {
          this.line('<span class="t-dim">[sudo] password for visitor: ********</span>');
          this.line('<span class="t-ok">permission granted ✓</span> — good choice.');
          this.line('next step → <span class="t-ok">' + esc(profile.email) + "</span>");
          this.line('<span class="t-dim">or run: cd contact</span>');
        } else {
          this.line('<span class="t-warn">visitor is not in the sudoers file. this incident will be reported.</span>');
          this.line('<span class="t-dim">(try: sudo hire-me)</span>');
        }
        return;
      }

      if (head === "hire-me" || head === "hire") {
        this.line('no sudo needed → <span class="t-ok">' + esc(profile.email) + "</span>");
        return;
      }

      if (head === "deploy") {
        this.line('<span class="t-dim">$ build ./portfolio</span>');
        this.line('<span class="t-ok">[ok]</span> static assets bundled — 0 frameworks');
        this.line('<span class="t-ok">[ok]</span> animations verified · reduced-motion respected');
        this.line('<span class="t-ok">[ok]</span> deployed → ready. built by Raphael.');
        return;
      }

      if (head === "exit" || head === "quit" || head === "logout") {
        this.line('<span class="t-warn">there is no exit. only scroll.</span> <span class="t-dim">(try: cd repos)</span>');
        return;
      }

      if (head === "echo") {
        this.line(esc(cmd.slice(5) || ""));
        return;
      }

      if (head === "date") { this.line(new Date().toString()); return; }

      if (head === "pwd") { this.line("/home/raphael — portfolio console"); return; }

      // section shortcut: typing just "repos" or "about" works
      if (SECTION_IDS.indexOf(low) !== -1) { this.exec("cd " + low); return; }
      if (matchRepo(low)) { this.exec("open " + low); return; }

      this.line('<span class="t-err">command not found: ' + esc(cmd) + '</span> <span class="t-dim">— type <span class="t-ok">help</span></span>');
    }
  }

  /* ---------- Hero terminal ---------- */
  const heroShell = new Shell($("#heroOut"), $("#heroInput"));
  (function heroTermWelcome() {
    const out = $("#heroOut");
    const lines = [
      ['<span class="t-dim">last login: today on the internet</span>', 0],
      ['welcome to <span class="t-bold">raphael@omotosho</span> <span class="t-dim">— interactive portfolio</span>', 180],
      ['type <span class="t-ok">help</span> for commands, or tap a chip below.', 360]
    ];
    if (reduceMotion) {
      lines.forEach((l) => heroShell.line(l[0]));
      return;
    }
    lines.forEach((l) => setTimeout(() => heroShell.line(l[0]), 500 + l[1]));
  })();

  $("#heroForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = $("#heroInput").value;
    $("#heroInput").value = "";
    heroShell.submit(raw);
  });
  $("#heroChips").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cmd]");
    if (!btn) return;
    heroShell.submit(btn.getAttribute("data-cmd"));
    $("#heroInput").focus();
  });
  // clicking anywhere in the hero terminal output focuses the input
  $("#heroOut").addEventListener("click", () => { $("#heroInput").focus(); });

  /* ---------- Command palette ---------- */
  const palette = $("#palette");
  const palInput = $("#palInput");
  const palOut = $("#palOut");
  const palShell = new Shell(palOut, palInput, { closeOnOpen: closePalette });
  let palIntroDone = false;

  function openPalette(prefill) {
    palette.hidden = false;
    if (!palIntroDone) {
      palIntroDone = true;
      palShell.line('<span class="t-ok">raphael@omotosho</span> <span class="t-dim">— command palette</span>');
      palShell.line('type <span class="t-cyan">help</span> · <span class="t-cyan">ls repos</span> · <span class="t-cyan">open lid</span> · <span class="t-cyan">cd design</span> · <span class="t-cyan">theme</span>');
      palShell.gap();
    }
    if (prefill) palInput.value = prefill;
    setTimeout(() => palInput.focus(), 20);
  }
  function closePalette() {
    palette.hidden = true;
    palInput.blur();
  }
  $("#openPalette").addEventListener("click", () => openPalette());
  $("#fab").addEventListener("click", () => openPalette());
  $$("[data-close-palette]").forEach((el) => el.addEventListener("click", closePalette));
  $("#palForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = palInput.value;
    palInput.value = "";
    palShell.submit(raw);
  });

  window.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.open) return;
      if (palette.hidden) openPalette(); else closePalette();
      return;
    }
    if (e.key === "/" && !typing && palette.hidden && !modal.open) {
      e.preventDefault();
      openPalette();
      return;
    }
    if (e.key === "Escape" && !palette.hidden) closePalette();
  });
})();
