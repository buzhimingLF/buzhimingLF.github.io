/* Haijun Huang — Open Editorial × Antigravity × Tencent Interactive Layer
   1. Gliding active indicators (Motion Primitives) — Nav, Attention Heads, Ablation Tabs, Personas
   2. Full-bleed Spotlight cursor wash (Aceternity) + Tracing Beam scroll rail
   3. Animate UI Copy-Email icon morph + Cult UI magnetic primary pills
   4. Directional morphing particle fields + HiDPI Transformer Self-Attention canvas */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. Motion Primitives Gliding Indicators ---------- */

  var indicatorSyncs = [];

  function attachUnderline(container, itemSel, lineCls, activeSel) {
    if (!container) return function () {};
    var line = d.createElement("span");
    line.className = lineCls || "slide-line";
    line.setAttribute("aria-hidden", "true");
    container.appendChild(line);
    var moveTo = function (el) {
      if (!el || !el.offsetWidth) { line.style.opacity = "0"; return; }
      line.style.width = el.offsetWidth + "px";
      line.style.transform = "translate3d(" + el.offsetLeft + "px,0,0)";
      line.style.opacity = "1";
    };
    var sync = function () {
      moveTo(container.querySelector(activeSel || (itemSel + ".active")));
    };
    indicatorSyncs.push(sync);
    requestAnimationFrame(sync);
    return { sync: sync, moveTo: moveTo };
  }

  function attachPillGlider(container, btnSel) {
    if (!container) return function () {};
    var pill = d.createElement("span");
    pill.className = "slide-bg";
    pill.setAttribute("aria-hidden", "true");
    container.insertBefore(pill, container.firstChild);
    var move = function () {
      var act = container.querySelector(btnSel + ".active");
      if (!act || !act.offsetWidth) { pill.style.opacity = "0"; return; }
      pill.style.width = act.offsetWidth + "px";
      pill.style.height = act.offsetHeight + "px";
      pill.style.transform = "translate3d(" + act.offsetLeft + "px," + act.offsetTop + "px,0)";
      pill.style.opacity = "1";
    };
    indicatorSyncs.push(move);
    requestAnimationFrame(move);
    return move;
  }

  /* Header nav gliding underline */
  var navContainer = d.querySelector(".main-nav");
  var navTracker = attachUnderline(navContainer, "a", "nav-line", "a.on");
  if (navContainer) {
    $("a", navContainer).forEach(function (a) {
      a.addEventListener("pointerenter", function () { navTracker.moveTo(a); });
    });
    navContainer.addEventListener("pointerleave", function () { navTracker.sync(); });
  }

  /* ACL ablation tabs (open underline slider + subtle bar scale replay) */
  $("[data-tabs]").forEach(function (box) {
    var btns = $(".tab-btn", box);
    var panes = $(".tab-pane", box);
    var tabLine = attachUnderline(box.querySelector(".tab-bar"), ".tab-btn", "slide-line", ".tab-btn.active");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-tab");
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        panes.forEach(function (p) {
          var on = p.getAttribute("data-pane") === key;
          p.classList.toggle("active", on);
          if (on && !reduced && p.animate) {
            $(".bar-track i", p).forEach(function (bar, i) {
              bar.animate(
                [{ transform: "scaleX(0.15)" }, { transform: "scaleX(1)" }],
                { duration: 360, delay: i * 45, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
              );
            });
          }
        });
        tabLine.sync();
      });
    });
  });

  /* Tongren clinical personas (gliding dark pill + blur micro-crossfade readout) */
  $("[data-personas]").forEach(function (box) {
    var pills = $(".p-pill", box);
    var readout = box.querySelector(".persona-readout");
    var syncPersona = attachPillGlider(box.querySelector(".persona-pills"), ".p-pill");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (x) { x.classList.remove("active"); });
        pill.classList.add("active");
        syncPersona();
        if (readout) {
          readout.classList.add("swapping");
          setTimeout(function () {
            var en = readout.querySelector(".en"), zh = readout.querySelector(".zh");
            if (en) en.textContent = pill.getAttribute("data-state-en") || "";
            if (zh) zh.textContent = pill.getAttribute("data-state-zh") || "";
            readout.classList.remove("swapping");
          }, 95);
        }
      });
    });
  });

  var syncAll = function () { indicatorSyncs.forEach(function (fn) { fn(); }); };
  addEventListener("resize", syncAll);
  addEventListener("load", syncAll);
  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(syncAll, 24); }); });

  /* ---------- 1b. Aceternity Full-Bleed Spotlight on #transformer ---------- */

  var darkChapter = d.getElementById("transformer");
  if (darkChapter && finePointer) {
    darkChapter.addEventListener("pointermove", function (e) {
      var r = darkChapter.getBoundingClientRect();
      darkChapter.style.setProperty("--sx", (((e.clientX - r.left) / r.width) * 100).toFixed(2) + "%");
      darkChapter.style.setProperty("--sy", (((e.clientY - r.top) / r.height) * 100).toFixed(2) + "%");
    }, { passive: true });
  }

  /* ---------- 1c. Animate UI Copy-Email Button (Icon Morph + Feedback) ---------- */

  $("[data-copy]").forEach(function (btn) {
    var timer = null;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      var lbl = btn.querySelector(".copy-lbl");
      var done = function () {
        btn.classList.add("copied");
        if (lbl) {
          var zhChecked = d.getElementById("l-zh") && d.getElementById("l-zh").checked;
          lbl.textContent = zhChecked
            ? (lbl.getAttribute("data-zh-done") || "已复制")
            : (lbl.getAttribute("data-en-done") || "Copied!");
        }
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove("copied");
          if (lbl) lbl.textContent = lbl.getAttribute("data-default") || text;
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, cb) {
    var ta = d.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    d.body.appendChild(ta);
    ta.select();
    try { d.execCommand("copy"); } catch (_) {}
    d.body.removeChild(ta);
    if (cb) cb();
  }

  /* ---------- 1d. Cult UI Magnetic Pull on Primary CTAs ---------- */

  if (finePointer && !reduced) {
    $(".pill-solid, .pill-invert").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = Math.max(-4.5, Math.min(4.5, ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4.5));
        var dy = Math.max(-3.5, Math.min(3.5, ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3.5));
        el.style.transform = "translate3d(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px,0)";
      }, { passive: true });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
      el.addEventListener("pointerdown", function () { el.style.transform = "scale(.97)"; });
      el.addEventListener("pointerup", function () { el.style.transform = ""; });
    });
  }

  /* ---------- 2. Flicker-Free CSS Reveal ---------- */

  var reveals = $(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -30px 0px", threshold: 0.04 });
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.06) el.classList.add("in");
      else io.observe(el);
    });
  }

  /* ---------- 3. Hero Stat Count-Up (Motion Primitives Sliding Number vibe) ---------- */

  if (!reduced) {
    $("[data-count]").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dec = parseInt(el.getAttribute("data-dec"), 10) || 0;
      var t0 = performance.now(), dur = 960;
      var tick = function (now) {
        var u = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - u, 3);
        el.textContent = (target * e).toFixed(dec);
        if (u < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(dec);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- 4. Scroll Progress Hairline ---------- */

  var progBar = d.getElementById("scroll-prog");
  var updateProg = function () {
    var max = Math.max(1, d.documentElement.scrollHeight - window.innerHeight);
    var p = Math.max(0, Math.min(1, window.scrollY / max));
    if (progBar) progBar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  };
  addEventListener("scroll", updateProg, { passive: true });
  updateProg();

  /* ---------- 5. Full-Bleed Directional Morphing Particle Fields ---------- */

  function mountParticles(canvasId, palette, mode) {
    var c = d.getElementById(canvasId);
    if (!c || !c.getContext) return null;
    var ctx = c.getContext("2d");
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var count = mode === "hero" ? 165 : 88;
    var pts = [];
    for (var i = 0; i < count; i++) {
      var ang = Math.random() * Math.PI * 2;
      var rad = (mode === "hero" ? 0.44 : 0.28) + Math.random() * 0.56;
      pts.push({
        ang: ang,
        rad: rad,
        spd: (0.03 + Math.random() * 0.06) * (i % 2 === 0 ? 1 : -1),
        len: 9 + Math.random() * 15,
        w: 1.4 + Math.random() * 1.4,
        col: palette[Math.floor(ang / (Math.PI * 2) * palette.length) % palette.length],
        phase: Math.random() * Math.PI * 2
      });
    }
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    if (finePointer && mode === "hero") {
      c.parentElement.addEventListener("pointermove", function (e) {
        var r = c.parentElement.getBoundingClientRect();
        pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 34;
        pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 20;
      }, { passive: true });
    }
    var resize = function () {
      var r = c.parentElement.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    var vis = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }, { threshold: 0.01 }).observe(c);
    }

    var draw = function (ms) {
      var t = ms * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      ctx.clearRect(0, 0, w, h);

      /* Asymmetric Hero focal point along the right edge, framing text cleanly */
      var cx = (mode === "hero" && w >= 1024 ? w * 0.80 : w * 0.5) + pointer.x;
      var cy = h * 0.44 + pointer.y;
      var rxBase = mode === "hero" ? Math.max(w * 0.32, 340) : Math.max(w * 0.52, 360);
      var ryBase = Math.max(h * 0.52, 260);
      var darkNow = d.documentElement.classList.contains("dark");

      for (var k = 0; k < pts.length; k++) {
        var p = pts[k];
        var a = p.ang + (reduced ? 0 : t * p.spd);
        var breathe = reduced ? 0 : Math.sin(t * 0.85 + p.phase) * 0.032;
        var px = cx + Math.cos(a) * rxBase * (p.rad + breathe);
        var py = cy + Math.sin(a) * ryBase * (p.rad + breathe);
        var dx = Math.cos(a) * p.len;
        var dy = Math.sin(a) * p.len;
        ctx.strokeStyle = p.col;
        ctx.lineWidth = p.w;
        ctx.lineCap = "round";
        ctx.globalAlpha = mode === "hero" ? (darkNow ? 0.68 : 0.78) : 0.5;
        ctx.beginPath();
        ctx.moveTo(px - dx * 0.5, py - dy * 0.5);
        ctx.lineTo(px + dx * 0.5, py + dy * 0.5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    draw(0);
    if (!reduced) {
      var loop = function (ms) { if (vis) draw(ms); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
    return { draw: draw };
  }

  mountParticles("hero-particles", ["#0052d9", "#3279f9", "#00a9ce", "#6366f1", "#ea4335", "#fbbc04"], "hero");
  mountParticles("navy-particles", ["#3279f9", "#38bdf8", "#60a5fa", "#00a9ce"], "dark");
  mountParticles("cta-particles", ["#3279f9", "#60a5fa", "#0052d9", "#38bdf8"], "dark");

  /* ---------- 6. Full-Width Frameless Transformer Multi-Head Self-Attention Canvas ---------- */

  var attnCanvas = d.getElementById("attn-canvas");
  if (attnCanvas && attnCanvas.getContext) {
    var actx = attnCanvas.getContext("2d");
    var aw = 0, ah = 0, adpr = Math.min(window.devicePixelRatio || 1, 2);
    var headIdx = 0;
    var hoverNode = -1;
    var tokens = [
      "Image Patch",
      "Object Attr",
      "Query",
      "BM25 + Dense",
      "AND / OR / NOT",
      "Verified Ans"
    ];
    var headColors = ["#3279f9", "#00d4ff", "#60a5fa"];
    var matrices = [
      [ [0.1,0.92,0.74,0.22,0.58,0.45], [0.92,0.1,0.68,0.34,0.86,0.72], [0.74,0.68,0.1,0.55,0.62,0.80], [0.22,0.34,0.55,0.1,0.42,0.52], [0.58,0.86,0.62,0.42,0.1,0.96], [0.45,0.72,0.80,0.52,0.96,0.1] ],
      [ [0.1,0.78,0.32,0.18,0.94,0.62], [0.78,0.1,0.48,0.25,0.96,0.82], [0.32,0.48,0.1,0.30,0.72,0.68], [0.18,0.25,0.30,0.1,0.48,0.44], [0.94,0.96,0.72,0.48,0.1,0.98], [0.62,0.82,0.68,0.44,0.98,0.1] ],
      [ [0.1,0.50,0.68,0.85,0.36,0.62], [0.50,0.1,0.62,0.88,0.42,0.70], [0.68,0.62,0.1,0.95,0.54,0.92], [0.85,0.88,0.95,0.1,0.70,0.96], [0.36,0.42,0.54,0.70,0.1,0.88], [0.62,0.70,0.92,0.96,0.88,0.1] ]
    ];

    var nodeCoords = function () {
      var padX = Math.max(54, aw * 0.06);
      var span = aw - padX * 2;
      var yTop = ah * 0.25;
      var yBot = ah * 0.75;
      return tokens.map(function (lbl, i) {
        return { lbl: lbl, x: padX + (i / (tokens.length - 1)) * span, y1: yTop, y2: yBot };
      });
    };

    var aResize = function () {
      var r = attnCanvas.getBoundingClientRect();
      aw = Math.max(1, r.width); ah = Math.max(1, r.height);
      attnCanvas.width = Math.round(aw * adpr); attnCanvas.height = Math.round(ah * adpr);
      actx.setTransform(adpr, 0, 0, adpr, 0, 0);
    };
    aResize();
    addEventListener("resize", aResize);

    var aVis = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { aVis = en[0].isIntersecting; }, { threshold: 0.02 }).observe(attnCanvas);
    }

    var drawAttn = function (ms) {
      var t = ms * 0.001;
      actx.clearRect(0, 0, aw, ah);
      var nodes = nodeCoords();
      var mat = matrices[headIdx];
      var col = headColors[headIdx];

      actx.fillStyle = "rgba(148, 163, 184, 0.65)";
      actx.font = "600 10.5px ui-monospace, Menlo, monospace";
      actx.textAlign = "left";
      actx.fillText("QUERY TOKENS", 0, 22);
      actx.fillText("KEY / VALUE CONTEXT", 0, ah - 12);

      for (var i = 0; i < nodes.length; i++) {
        for (var j = 0; j < nodes.length; j++) {
          var wt = mat[i][j];
          if (wt < 0.35) continue;
          var active = hoverNode === -1 || hoverNode === i || hoverNode === j;
          var alpha = active ? Math.pow(wt, 1.45) * 0.85 : 0.07;
          var sx = nodes[i].x, sy = nodes[i].y1 + 18;
          var ex = nodes[j].x, ey = nodes[j].y2 - 18;
          var midY = (sy + ey) * 0.5;
          actx.strokeStyle = col;
          actx.globalAlpha = alpha;
          actx.lineWidth = active ? (1.0 + wt * 3.0) : 1.0;
          actx.beginPath();
          actx.moveTo(sx, sy);
          actx.bezierCurveTo(sx, midY, ex, midY, ex, ey);
          actx.stroke();

          if (!reduced && active && wt >= 0.82) {
            var u = ((t * 0.38 + i * 0.19 + j * 0.11) % 1);
            var iu = 1 - u;
            var px = iu * iu * iu * sx + 3 * iu * iu * u * sx + 3 * iu * u * u * ex + u * u * u * ex;
            var py = iu * iu * iu * sy + 3 * iu * iu * u * midY + 3 * iu * u * u * midY + u * u * u * ey;
            actx.fillStyle = "#ffffff";
            actx.globalAlpha = 0.92;
            actx.beginPath(); actx.arc(px, py, 2.8, 0, Math.PI * 2); actx.fill();
          }
        }
      }
      actx.globalAlpha = 1;

      /* Frameless typographic token anchors with glowing cobalt dot — no pill box clutter! */
      var compact = aw < 580;
      nodes.forEach(function (n, idx) {
        var on = hoverNode === idx || hoverNode === -1;
        var label = compact ? n.lbl.split(" ")[0] : n.lbl;
        var isHi = hoverNode === idx;

        /* Top node (label above dot) */
        actx.fillStyle = isHi ? "#38bdf8" : (on ? "#ffffff" : "rgba(255,255,255,0.4)");
        actx.font = (compact ? "500 10px" : "600 12.5px") + " ui-monospace, Menlo, monospace";
        actx.textAlign = "center";
        actx.textBaseline = "bottom";
        actx.fillText(label, n.x, n.y1 - 2);
        actx.beginPath();
        actx.fillStyle = isHi ? "#ffffff" : col;
        actx.globalAlpha = on ? 1 : 0.35;
        actx.arc(n.x, n.y1 + 14, isHi ? 6 : 4, 0, Math.PI * 2);
        actx.fill();
        actx.globalAlpha = 1;

        /* Bottom node (dot above label) */
        actx.beginPath();
        actx.fillStyle = isHi ? "#ffffff" : col;
        actx.globalAlpha = on ? 1 : 0.35;
        actx.arc(n.x, n.y2 - 14, isHi ? 6 : 4, 0, Math.PI * 2);
        actx.fill();
        actx.globalAlpha = 1;
        actx.fillStyle = isHi ? "#38bdf8" : (on ? "#ffffff" : "rgba(255,255,255,0.4)");
        actx.textBaseline = "top";
        actx.fillText(label, n.x, n.y2 + 2);
      });
    };

    attnCanvas.addEventListener("pointermove", function (e) {
      var r = attnCanvas.getBoundingClientRect();
      var mx = e.clientX - r.left, my = e.clientY - r.top;
      var nodes = nodeCoords();
      var found = -1;
      nodes.forEach(function (n, idx) {
        if (Math.abs(mx - n.x) < 64 && (Math.abs(my - n.y1) < 34 || Math.abs(my - n.y2) < 34)) found = idx;
      });
      hoverNode = found;
    });
    attnCanvas.addEventListener("pointerleave", function () { hoverNode = -1; });

    var attnLine = attachUnderline(d.querySelector(".attn-controls"), ".head-btn", "slide-line", ".head-btn.active");
    $(".head-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        headIdx = parseInt(btn.getAttribute("data-head"), 10) || 0;
        $(".head-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        attnLine.sync();
        drawAttn(performance.now());
      });
    });

    drawAttn(0);
    if (!reduced) {
      var aLoop = function (ms) { if (aVis) drawAttn(ms); requestAnimationFrame(aLoop); };
      requestAnimationFrame(aLoop);
    }
  }

  /* ---------- 7. Lenis Smooth Scroll, Active Nav Sync & Tracing Beam ---------- */

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  if (!reduced && window.Lenis) {
    var lenis = new Lenis({ duration: 1.0, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = d.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64, duration: .9 }); }
      });
    });
  }

  var navLinks = $(".main-nav a");
  $("section").forEach(function (sec) {
    if (!sec.id) return;
    ScrollTrigger.create({
      trigger: sec,
      start: "top 52%",
      end: "bottom 52%",
      onToggle: function (self) {
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + sec.id) a.classList.toggle("on", self.isActive);
        });
        navTracker.sync();
      }
    });
  });

  var beamStack = d.querySelector("[data-beam]");
  if (beamStack) {
    if (reduced) {
      beamStack.style.setProperty("--beam-p", "1");
    } else {
      ScrollTrigger.create({
        trigger: beamStack,
        start: "top 72%",
        end: "bottom 58%",
        scrub: true,
        onUpdate: function (self) {
          beamStack.style.setProperty("--beam-p", self.progress.toFixed(4));
        }
      });
    }
  }

  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 60); }); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
