/* app.js — interactivity & rendering for "Which Way Is Time?"
 * Pure vanilla JS. All content comes from TIMEDATA (js/data.js).
 */
(function () {
  "use strict";

  const D = TIMEDATA;
  const SRC_BY_ID = Object.fromEntries(D.SOURCES.map((s) => [s.id, s]));

  const CONFIDENCE_META = {
    established: { icon: "✅", label: "Well-established" },
    contested: { icon: "⚠️", label: "Contested / debated" },
    thin: { icon: "🟡", label: "Plausible but thin" },
    gap: { icon: "⛔", label: "Honest gap — not established" },
  };
  const RATING_META = {
    3: { stars: "★★★", label: "Strong: peer-reviewed + replicated/convergent, or an uncontested fact" },
    2: { stars: "★★", label: "Solid but contested: peer-reviewed, with active debate / failed replications" },
    1: { stars: "★", label: "Popular science / expert summary / encyclopaedic reference" },
    0: { stars: "☆", label: "Anecdotal / folkloric / non-academic" },
  };

  // ---------- tiny DOM helpers ----------
  const $ = (sel, root) => (root || document).querySelector(sel);
  const el = (tag, attrs, html) => {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  };
  const SVGNS = "http://www.w3.org/2000/svg";
  const svg = (tag, attrs) => {
    const n = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  function starsHTML(rating) {
    const filled = "★".repeat(rating);
    const empty = "☆".repeat(3 - rating);
    return `<span class="stars">${filled}<span class="empty">${empty}</span></span>`;
  }

  function srcChip(id) {
    const s = SRC_BY_ID[id];
    if (!s) return "";
    const flag = s.search ? " 🔎" : "";
    return `<a class="src-chip" href="${s.url}" target="_blank" rel="noopener" title="${escapeAttr(
      s.title
    )} — ${RATING_META[s.rating].label}">${escapeHtml(shortCite(s))}${flag}<span class="mini-stars">${"★".repeat(
      s.rating
    )}</span></a>`;
  }

  function shortCite(s) {
    const first = s.authors.split(/[,&]/)[0].trim();
    return `${first}${s.year ? " " + s.year : ""}`;
  }

  function claimCard(claimId, extraHTML) {
    const c = D.CLAIMS[claimId];
    if (!c) return el("div");
    const meta = CONFIDENCE_META[c.confidence];
    const card = el("div", { class: "claimcard" });
    card.innerHTML =
      `<span class="badge" data-c="${c.confidence}">${meta.icon} ${meta.label}</span>` +
      `<p>${c.text}</p>` +
      (extraHTML || "") +
      `<div class="claim-sources">${c.sources.map(srcChip).join("")}</div>`;
    return card;
  }

  const escapeHtml = (str) =>
    String(str).replace(/[&<>]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
  const escapeAttr = (str) => escapeHtml(str).replace(/"/g, "&quot;");

  // =========================================================================
  // LEGENDS
  // =========================================================================
  function renderLegends() {
    const conf = $("#legend-confidence");
    Object.keys(CONFIDENCE_META).forEach((k) => {
      const m = CONFIDENCE_META[k];
      conf.appendChild(
        el("li", null, `<span class="badge" data-c="${k}">${m.icon} ${m.label}</span>`)
      );
    });
    const rate = $("#legend-rating");
    [3, 2, 1, 0].forEach((r) => {
      rate.appendChild(el("li", null, `${starsHTML(r)} <span>${RATING_META[r].label}</span>`));
    });
  }

  // =========================================================================
  // AXIS VISUALISER
  // =========================================================================
  const AX = {
    W: 800,
    H: 460,
    cx: 400,
    cy: 230,
    halfW: 310,
    halfH: 165,
    mode: "english",
    t: 0,
    nowDots: {},
    shades: {},
  };

  function buildAxisWordPill(group, word, x, y, isZh, cls) {
    const g = svg("g", { class: "ax-word " + cls });
    const label = svg("text", { x: x, y: y, "text-anchor": "middle" });
    label.setAttribute("class", isZh ? "zh" : "");
    label.textContent = word.label;
    g.appendChild(label);
    let subEl = null;
    if (word.pinyin) {
      subEl = svg("text", { x: x, y: y + 14, "text-anchor": "middle", class: "sub" });
      subEl.textContent = word.pinyin;
      g.appendChild(subEl);
    }
    group.appendChild(g);
    // measure & insert background rect
    const bb = label.getBBox();
    const padX = 9,
      padY = 5;
    const subH = subEl ? 13 : 0;
    const rect = svg("rect", {
      x: bb.x - padX,
      y: bb.y - padY,
      width: bb.width + padX * 2,
      height: bb.height + padY * 2 + subH,
    });
    g.insertBefore(rect, label);
    // tooltip via <title>
    if (word.gloss) {
      const ttl = svg("title");
      ttl.textContent = word.gloss;
      g.appendChild(ttl);
    }
    return g;
  }

  function buildAxis() {
    const stage = $("#axis-stage");
    stage.innerHTML = "";
    AX.nowDots = {};
    AX.shades = {};
    const root = svg("svg", { viewBox: `0 0 ${AX.W} ${AX.H}`, role: "img" });
    // Attach root to the live DOM BEFORE building children so getBBox() works.
    stage.appendChild(root);
    AX.root = root;
    const { cx, cy, halfW, halfH } = AX;

    const mode = AX.mode;
    const showX = mode === "english" || mode === "both" || mode === "mandarin";
    const showXNow = mode === "english" || mode === "both";
    const showY = mode === "mandarin" || mode === "both";

    // ---- shading layers (drawn first, behind everything) ----
    if (showXNow) {
      const past = svg("rect", { x: 0, y: cy - 90, height: 180, fill: "var(--x-warm)", opacity: "0.05" });
      const fut = svg("rect", { x: cx, y: cy - 90, height: 180, fill: "var(--x-warm)", opacity: "0.1" });
      root.appendChild(past);
      root.appendChild(fut);
      AX.shades.x = { past, fut };
    }
    if (showY) {
      const past = svg("rect", { x: cx - 150, y: 0, width: 300, fill: "var(--y-cool)", opacity: "0.05" });
      const fut = svg("rect", { x: cx - 150, y: cy, width: 300, fill: "var(--y-cool)", opacity: "0.1" });
      root.appendChild(past);
      root.appendChild(fut);
      AX.shades.y = { past, fut };
    }

    // ---- X axis ----
    if (showX) {
      root.appendChild(svg("line", { class: "ax-line x", x1: 70, y1: cy, x2: AX.W - 70, y2: cy }));
      root.appendChild(svg("polygon", { class: "ax-arrow-x", points: `${AX.W - 70},${cy} ${AX.W - 84},${cy - 7} ${AX.W - 84},${cy + 7}` }));
      root.appendChild(svg("polygon", { class: "ax-arrow-x", points: `70,${cy} 84,${cy - 7} 84,${cy + 7}` }));
      const pl = svg("text", { class: "ax-axislabel x", x: 76, y: cy - 14, "text-anchor": "start" });
      pl.textContent = "← past";
      const fl = svg("text", { class: "ax-axislabel x", x: AX.W - 76, y: cy - 14, "text-anchor": "end" });
      fl.textContent = "future →";
      root.appendChild(pl);
      root.appendChild(fl);

      const words = mode === "mandarin" ? D.AXIS_WORDS.mandarinHorizontal : D.AXIS_WORDS.english;
      const isZh = mode === "mandarin";
      words.forEach((w, i) => {
        const x = cx + w.pos * halfW;
        const below = i % 2 === 0;
        const y = below ? cy + 46 : cy - 40;
        root.appendChild(svg("line", { class: "ax-line", x1: x, y1: cy, x2: x, y2: below ? cy + 22 : cy - 18, opacity: "0.5" }));
        buildAxisWordPill(root, w, x, y, isZh, "x");
      });
    }

    // ---- Y axis ----
    if (showY) {
      root.appendChild(svg("line", { class: "ax-line y", x1: cx, y1: 40, x2: cx, y2: AX.H - 40 }));
      root.appendChild(svg("polygon", { class: "ax-arrow-y", points: `${cx},40 ${cx - 7},54 ${cx + 7},54` }));
      root.appendChild(svg("polygon", { class: "ax-arrow-y", points: `${cx},${AX.H - 40} ${cx - 7},${AX.H - 54} ${cx + 7},${AX.H - 54}` }));
      const el1 = svg("text", { class: "ax-axislabel y", x: cx + 14, y: 50, "text-anchor": "start" });
      el1.innerHTML = "";
      el1.textContent = "↑ earlier  上";
      const el2 = svg("text", { class: "ax-axislabel y", x: cx + 14, y: AX.H - 44, "text-anchor": "start" });
      el2.textContent = "↓ later  下";
      root.appendChild(el1);
      root.appendChild(el2);

      D.AXIS_WORDS.mandarinVertical.forEach((w) => {
        const y = cy + w.pos * halfH;
        const x = cx - 90;
        root.appendChild(svg("line", { class: "ax-line", x1: cx, y1: y, x2: cx - 30, y2: y, opacity: "0.5" }));
        buildAxisWordPill(root, w, x, y, true, "y");
      });
    }

    // ---- NOW markers ----
    if (showXNow) AX.nowDots.x = makeNowDot(root, "x");
    if (showY) AX.nowDots.y = makeNowDot(root, "y");

    enableDrag();
    updateNow(AX.t);
  }

  function makeNowDot(root, axis) {
    const g = svg("g", { class: "ax-now-group" });
    const circle = svg("circle", { class: "ax-now", r: 11, tabindex: "0", "data-axis": axis });
    const label = svg("text", { class: "ax-now-label", "text-anchor": "middle" });
    label.textContent = "NOW";
    g.appendChild(circle);
    g.appendChild(label);
    root.appendChild(g);
    return { g, circle, label };
  }

  function updateNow(t) {
    AX.t = t;
    const { cx, cy, halfW, halfH } = AX;
    if (AX.nowDots.x) {
      const x = cx + t * halfW;
      AX.nowDots.x.circle.setAttribute("cx", x);
      AX.nowDots.x.circle.setAttribute("cy", cy);
      AX.nowDots.x.label.setAttribute("x", x);
      AX.nowDots.x.label.setAttribute("y", cy + 34);
      if (AX.shades.x) {
        AX.shades.x.past.setAttribute("width", Math.max(0, x));
        AX.shades.x.fut.setAttribute("x", x);
        AX.shades.x.fut.setAttribute("width", Math.max(0, AX.W - x));
      }
    }
    if (AX.nowDots.y) {
      const y = cy + t * halfH;
      AX.nowDots.y.circle.setAttribute("cx", cx);
      AX.nowDots.y.circle.setAttribute("cy", y);
      AX.nowDots.y.label.setAttribute("x", cx);
      AX.nowDots.y.label.setAttribute("y", y - 18);
      if (AX.shades.y) {
        AX.shades.y.past.setAttribute("height", Math.max(0, y));
        AX.shades.y.fut.setAttribute("y", y);
        AX.shades.y.fut.setAttribute("height", Math.max(0, AX.H - y));
      }
    }
  }

  function enableDrag() {
    const root = AX.root;
    let dragging = null;
    const pt = root.createSVGPoint();
    const toLocal = (evt) => {
      pt.x = evt.clientX;
      pt.y = evt.clientY;
      return pt.matrixTransform(root.getScreenCTM().inverse());
    };
    const start = (axis) => (evt) => {
      dragging = axis;
      evt.preventDefault();
      move(evt);
    };
    const move = (evt) => {
      if (!dragging) return;
      const p = toLocal(evt);
      let t;
      if (dragging === "x") t = (p.x - AX.cx) / AX.halfW;
      else t = (p.y - AX.cy) / AX.halfH;
      t = Math.max(-1, Math.min(1, t));
      $("#nowSlider").value = Math.round(t * 100);
      updateNow(t);
    };
    const end = () => (dragging = null);

    Object.keys(AX.nowDots).forEach((axis) => {
      AX.nowDots[axis].circle.addEventListener("pointerdown", start(axis));
    });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
  }

  function initAxis() {
    buildAxis();
    document.querySelectorAll(".modebtn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".modebtn").forEach((x) => {
          x.classList.remove("is-active");
          x.setAttribute("aria-selected", "false");
        });
        b.classList.add("is-active");
        b.setAttribute("aria-selected", "true");
        AX.mode = b.dataset.mode;
        buildAxis();
      });
    });
    $("#nowSlider").addEventListener("input", (e) => updateNow(e.target.value / 100));

    // claim cards under the visualiser
    const row = $("#axes-claims");
    ["zh_vertical_exists", "zh_also_horizontal", "en_horizontal", "mental_timeline_lr"].forEach((c) =>
      row.appendChild(claimCard(c))
    );
  }

  // =========================================================================
  // CHARACTER EXPLORER
  // =========================================================================
  function initChars() {
    const grid = $("#char-grid");
    D.CHARACTERS.forEach((c, i) => {
      const tile = el("div", { class: "char-tile", "data-axis": c.axis, tabindex: "0", role: "button" });
      tile.innerHTML =
        `<span class="big">${c.char}</span>` +
        `<span class="py">${c.pinyin}</span>` +
        `<span class="axistag ${c.axis}">${c.axis === "vertical" ? "▲ vertical" : "◀ horizontal"}</span>`;
      const activate = () => {
        document.querySelectorAll(".char-tile").forEach((t) => t.classList.remove("is-active"));
        tile.classList.add("is-active");
        showChar(c);
      };
      tile.addEventListener("click", activate);
      tile.addEventListener("keypress", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
      grid.appendChild(tile);
      if (i === 0) activate();
    });

    renderRootsPanel();
  }

  function showChar(c) {
    const d = $("#char-detail");
    const axisColor = c.axis === "vertical" ? "var(--y-cool)" : "var(--x-warm)";
    d.innerHTML =
      `<div class="cd-head">` +
      `<span class="cd-big" style="color:${axisColor}">${c.char}</span>` +
      `<span class="cd-meta"><strong>${c.pinyin}</strong> — ${c.coreMeaning}<br>` +
      `<span class="muted">time sense:</span> ${c.timeMeaning}</span></div>` +
      `<ul class="compound-list">` +
      c.compounds
        .map(
          (w) =>
            `<li><span class="cw">${w.zh}</span><span><span class="cen">${w.en}</span> ` +
            `<span class="cpy">(${w.pinyin})</span><br><span class="clit">literal: ${w.literal}</span></span></li>`
        )
        .join("") +
      `</ul>`;
    const cc = claimCard(c.claim);
    cc.style.marginTop = "14px";
    d.appendChild(cc);
  }

  function renderRootsPanel() {
    const p = $("#roots-panel");
    const c = D.CLAIMS.vertical_writing_root;
    const meta = CONFIDENCE_META[c.confidence];
    p.innerHTML =
      `<h3>Where does “vertical” come from?</h3>` +
      `<p class="muted">Traditional Chinese was written top-to-bottom, in columns running right-to-left — a habit that goes back to writing on narrow bamboo and wooden slips before paper.</p>` +
      `<div class="vertical-script-demo" aria-hidden="true">時間從上到下</div>` +
      `<span class="badge" data-c="${c.confidence}">${meta.icon} ${meta.label}</span>` +
      `<p style="margin-top:10px">${c.text}</p>` +
      `<div class="claim-sources">${c.sources.map(srcChip).join("")}</div>`;
  }

  // =========================================================================
  // EXPERIMENT SIMULATOR
  // =========================================================================
  const EXP = { trials: [], idx: 0, results: { vertical: [], horizontal: [] }, t0: 0 };

  function initExperiment() {
    $("#exp-start").addEventListener("click", runExperiment);
    renderExpVerdict();
  }

  function runExperiment() {
    // build prime schedule: 3 vertical + 3 horizontal, shuffled, paired with trials
    const primes = shuffle(["vertical", "vertical", "vertical", "horizontal", "horizontal", "horizontal"]);
    EXP.trials = D.EXPERIMENT_TRIALS.map((tr, i) => ({ ...tr, prime: primes[i] }));
    EXP.idx = 0;
    EXP.results = { vertical: [], horizontal: [] };
    $("#exp-results").hidden = true;
    nextTrial();
  }

  function nextTrial() {
    const screen = $("#exp-screen");
    if (EXP.idx >= EXP.trials.length) return finishExperiment();
    const trial = EXP.trials[EXP.idx];

    // 1) fixation
    screen.innerHTML = `<div class="exp-fix">+</div>`;
    setTimeout(() => {
      // 2) prime
      const dots =
        trial.prime === "vertical"
          ? `<div class="exp-dot"></div><div class="exp-dot"></div><div class="exp-dot"></div>`
          : `<div class="exp-dot"></div><div class="exp-dot"></div><div class="exp-dot"></div>`;
      screen.innerHTML = `<div class="exp-prime ${trial.prime}">${dots}</div>`;
      setTimeout(() => {
        // 3) statement + answer buttons, start timer
        screen.innerHTML =
          `<div><div class="exp-statement">${trial.prompt}</div>` +
          `<div class="exp-answers">` +
          `<button class="btn btn-ghost" data-ans="true">TRUE</button>` +
          `<button class="btn btn-ghost" data-ans="false">FALSE</button></div>` +
          `<div class="exp-progress">Trial ${EXP.idx + 1} of ${EXP.trials.length} · prime: ${trial.prime}</div></div>`;
        EXP.t0 = performance.now();
        screen.querySelectorAll("[data-ans]").forEach((btn) =>
          btn.addEventListener("click", () => {
            const rt = performance.now() - EXP.t0;
            EXP.results[trial.prime].push(rt);
            EXP.idx++;
            nextTrial();
          })
        );
      }, 650);
    }, 500);
  }

  function finishExperiment() {
    const screen = $("#exp-screen");
    screen.innerHTML = `<button class="btn btn-primary" id="exp-restart">Run again</button>`;
    $("#exp-restart").addEventListener("click", runExperiment);

    const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
    const v = mean(EXP.results.vertical);
    const h = mean(EXP.results.horizontal);
    const maxRT = Math.max(v, h, 1);

    const box = $("#exp-results");
    box.hidden = false;
    box.innerHTML =
      `<h4>Your mean response time, by prime</h4>` +
      rtRow("After a VERTICAL prime", v, maxRT, "vertical") +
      rtRow("After a HORIZONTAL prime", h, maxRT, "horizontal") +
      `<p class="muted small" style="margin-top:12px">` +
      (v && h
        ? `You were ${v < h ? "faster" : "slower"} after vertical primes by ${Math.abs(v - h).toFixed(
            0
          )} ms. With only ${EXP.trials.length} trials and one person, this is noise — which is exactly why the real debate hinges on careful, replicated studies (below).`
        : `Not enough data.`) +
      `</p>`;
  }

  function rtRow(label, val, max, cls) {
    const pct = max ? Math.round((val / max) * 100) : 0;
    return (
      `<div class="rt-row"><span class="rt-label">${label}</span>` +
      `<span class="rt-bar ${cls}"><span style="width:${pct}%"></span></span>` +
      `<span class="rt-num">${val ? val.toFixed(0) + " ms" : "—"}</span></div>`
    );
  }

  function renderExpVerdict() {
    const wrap = $("#exp-verdict");
    wrap.innerHTML = `<h3 style="margin-top:0">What actually happened when researchers ran it</h3>`;
    wrap.appendChild(claimCard("cognitive_claim_contested"));
    wrap.appendChild(claimCard("zh_36pct"));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // =========================================================================
  // RELATIVITY SPECTRUM
  // =========================================================================
  function initSpectrum() {
    const ticks = $("#spectrum-ticks");
    D.RELATIVITY_NODES.forEach((n) => {
      const t = el("span", { class: "spectrum-tick", style: `left:${n.pos}%` }, n.label.split(" ")[0]);
      ticks.appendChild(t);
    });
    const slider = $("#relSlider");
    const render = () => {
      const val = +slider.value;
      $("#spectrum-fill").style.background = "var(--line)";
      $("#spectrum-fill").style.width = "100%";
      // nearest node
      let nearest = D.RELATIVITY_NODES[0];
      D.RELATIVITY_NODES.forEach((n) => {
        if (Math.abs(n.pos - val) < Math.abs(nearest.pos - val)) nearest = n;
      });
      const card = $("#spectrum-card");
      card.innerHTML =
        `<span class="verdict ${nearest.verdict}">${nearest.verdict}</span>` +
        `<h3>${nearest.label}</h3>` +
        `<p>${nearest.summary}</p>` +
        `<div class="claim-sources">${nearest.sources.map(srcChip).join("")}</div>`;
    };
    slider.addEventListener("input", render);
    render();

    // extra framing claims
    const card = $("#spectrum-card");
    const extra = el("div", { class: "claimcard-row", style: "margin-top:18px" });
    extra.appendChild(claimCard("weak_relativity_consensus"));
    extra.appendChild(claimCard("whorf_misread"));
    card.parentNode.appendChild(extra);
  }

  // =========================================================================
  // WORLD TOUR
  // =========================================================================
  function initWorld() {
    const grid = $("#world-grid");
    D.WORLD_TOUR.forEach((w) => {
      const c = D.CLAIMS[w.claim];
      const meta = CONFIDENCE_META[c.confidence];
      const card = el("div", { class: "world-card" });
      card.innerHTML =
        `<div class="wc-icon">${w.icon}</div>` +
        `<h3>${w.name}</h3>` +
        `<p class="wc-map">${w.mapping}</p>` +
        `<p class="wc-detail">${w.detail}</p>` +
        `<span class="badge" data-c="${c.confidence}">${meta.icon} ${meta.label}</span>` +
        `<div class="claim-sources" style="margin-top:10px">${c.sources.map(srcChip).join("")}</div>`;
      grid.appendChild(card);
    });
  }

  // =========================================================================
  // IRELAND
  // =========================================================================
  function initIreland() {
    const grid = $("#ireland-grid");
    ["ireland_western", "irish_deas", "rtl_timeline", "ireland_no_research"].forEach((c) =>
      grid.appendChild(claimCard(c))
    );
  }

  // =========================================================================
  // SOURCES LEDGER
  // =========================================================================
  function initSources() {
    const filters = $("#src-filters");
    const list = $("#src-list");
    const groups = [
      { key: "all", label: "All sources" },
      { key: "3", label: "★★★ Strong" },
      { key: "2", label: "★★ Contested" },
      { key: "1", label: "★ Popular / ref" },
      { key: "0", label: "☆ Anecdotal" },
    ];
    groups.forEach((g, i) => {
      const b = el("button", { class: "filterbtn" + (i === 0 ? " is-active" : ""), "data-f": g.key }, g.label);
      b.addEventListener("click", () => {
        document.querySelectorAll(".filterbtn").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        renderSrcList(g.key);
      });
      filters.appendChild(b);
    });
    renderSrcList("all");

    function renderSrcList(filter) {
      list.innerHTML = "";
      const sorted = D.SOURCES.slice().sort((a, b) => b.rating - a.rating || (a.year || 0) - (b.year || 0));
      sorted
        .filter((s) => filter === "all" || String(s.rating) === filter)
        .forEach((s) => {
          const item = el("li", { class: "src-item" });
          const flag = s.search ? ' <span title="link is a web search, not a verified single page">🔎</span>' : "";
          item.innerHTML =
            `<div class="src-top">` +
            `<span class="src-title"><a href="${s.url}" target="_blank" rel="noopener">${escapeHtml(
              s.title
            )}</a>${flag}</span>` +
            `<span>${starsHTML(s.rating)}</span></div>` +
            `<div class="src-meta">${escapeHtml(s.authors)}${s.year ? " · " + s.year : ""} · ${escapeHtml(
              s.venue
            )}</div>` +
            `<p class="src-note"><span class="src-type">${escapeHtml(s.type)}</span>${escapeHtml(s.note)}</p>`;
          list.appendChild(item);
        });
    }
  }

  // =========================================================================
  // SCROLL PROGRESS
  // =========================================================================
  function initScrollProgress() {
    const bar = $("#scroll-progress");
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      bar.style.width = Math.min(100, scrolled * 100) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  function boot() {
    try {
      renderLegends();
      initAxis();
      initChars();
      initExperiment();
      initSpectrum();
      initWorld();
      initIreland();
      initSources();
      initScrollProgress();
    } catch (e) {
      console.error("Init error:", e);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
