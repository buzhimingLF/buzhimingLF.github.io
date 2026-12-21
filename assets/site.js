/* Haijun Huang — Antigravity × Tencent Interactive Layer
   1. Directional Morphing Particle Fields (Hero + Deep Navy + Closing Dark CTA)
   2. Interactive Transformer Multi-Head Self-Attention Visualizer (Canvas HiDPI)
   3. Clean GSAP ScrollTrigger Reveals & Lenis Smooth Scroll */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. UI Controls: ACL Tabs, Tongren Clinical Personas & Gliding Capsules ---------- */

  var gliderUpdaters = [];
  function attachGlider(container, btnSel) {
    if (!container) return function () {};
    var pill = d.createElement("span");
    pill.className = "slide-bg";
    pill.setAttribute("aria-hidden", "true");
    container.insertBefore(pill, container.firstChild);
    container.classList.add("has-glider");
    var move = function () {
      var act = container.querySelector(btnSel + ".active");
      if (!act || !act.offsetWidth) { pill.style.opacity = "0"; return; }
      pill.style.width = act.offsetWidth + "px";
      pill.style.height = act.offsetHeight + "px";
      pill.style.transform = "translate3d(" + act.offsetLeft + "px," + act.offsetTop + "px,0)";
      pill.style.opacity = "1";
    };
    gliderUpdaters.push(move);
    requestAnimationFrame(move);
    return move;
  }

  $("[data-tabs]").forEach(function (box) {
    var btns = $(".tab-btn", box);
    var panes = $(".tab-pane", box);
    var syncTabGlider = attachGlider(box.querySelector(".tab-bar"), ".tab-btn");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-tab");
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        panes.forEach(function (p) {
          p.classList.toggle("active", p.getAttribute("data-pane") === key);
        });
        syncTabGlider();
      });
    });
  });

  $("[data-personas]").forEach(function (box) {
    var pills = $(".p-pill", box);
    var readout = box.querySelector(".persona-readout");
    var syncPersonaGlider = attachGlider(box.querySelector(".persona-pills"), ".p-pill");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (x) { x.classList.remove("active"); });
        pill.classList.add("active");
        syncPersonaGlider();
        if (readout) {
          readout.classList.add("swapping");
          setTimeout(function () {
            var en = readout.querySelector(".en"), zh = readout.querySelector(".zh");
            if (en) en.textContent = pill.getAttribute("data-state-en") || "";
            if (zh) zh.textContent = pill.getAttribute("data-state-zh") || "";
            readout.classList.remove("swapping");
          }, 90);
        }
      });
    });
  });

  var syncAllGliders = function () { gliderUpdaters.forEach(function (fn) { fn(); }); };
  addEventListener("resize", syncAllGliders);
  addEventListener("load", syncAllGliders);
  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(syncAllGliders, 20); }); });

  /* ---------- 1b. Aceternity Spotlight on Dark Transformer Showcase ---------- */

  var shell = d.querySelector(".showcase-shell");
  if (shell && finePointer) {
    shell.addEventListener("pointermove", function (e) {
      var r = shell.getBoundingClientRect();
      shell.style.setProperty("--sx", (((e.clientX - r.left) / r.width) * 100).toFixed(2) + "%");
      shell.style.setProperty("--sy", (((e.clientY - r.top) / r.height) * 100).toFixed(2) + "%");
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

  /* ---------- 1d. Cult UI Subtle Magnetic Pull on Primary Pills ---------- */

  if (finePointer && !reduced) {
    $(".pill-solid, .pill-invert").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = Math.max(-4, Math.min(4, ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4));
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
    }, { rootMargin: "0px 0px -32px 0px", threshold: 0.04 });
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.06) el.classList.add("in");
      else io.observe(el);
    });
  }

  /* ---------- 3. Safe Hero Stat Count-Up ---------- */

  if (!reduced) {
    $("[data-count]").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dec = parseInt(el.getAttribute("data-dec"), 10) || 0;
      var t0 = performance.now(), dur = 980;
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

  /* ---------- 5. Antigravity-Style Morphing Directional Particle Field ---------- */

  function mountParticles(canvasId, palette, mode) {
    var c = d.getElementById(canvasId);
    if (!c || !c.getContext) return null;
    var ctx = c.getContext("2d");
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var count = mode === "hero" ? 135 : 78;
    var pts = [];
    for (var i = 0; i < count; i++) {
      var ang = Math.random() * Math.PI * 2;
      var rad = (mode === "hero" ? 0.56 : 0.36) + Math.random() * 0.44;
      pts.push({
        ang: ang,
        rad: rad,
        spd: (0.04 + Math.random() * 0.08) * (i % 2 === 0 ? 1 : -1),
        len: 8 + Math.random() * 14,
        w: 1.5 + Math.random() * 1.4,
        col: palette[Math.floor(ang / (Math.PI * 2) * palette.length) % palette.length],
        phase: Math.random() * Math.PI * 2
      });
    }
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    if (finePointer && mode === "hero") {
      c.parentElement.addEventListener("pointermove", function (e) {
        var r = c.parentElement.getBoundingClientRect();
        pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 32;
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

      var cx = w * 0.5 + pointer.x;
      var cy = h * 0.5 + pointer.y;
      var rxBase = Math.max(w * 0.48, 320);
      var ryBase = Math.max(h * 0.52, 260);
      var darkNow = d.documentElement.classList.contains("dark");

      for (var k = 0; k < pts.length; k++) {
        var p = pts[k];
        var a = p.ang + (reduced ? 0 : t * p.spd);
        var breathe = reduced ? 0 : Math.sin(t * 0.9 + p.phase) * 0.035;
        var px = cx + Math.cos(a) * rxBase * (p.rad + breathe);
        var py = cy + Math.sin(a) * ryBase * (p.rad + breathe);
        /* Radial dash oriented outward like Antigravity orbital dashes */
        var dx = Math.cos(a) * p.len;
        var dy = Math.sin(a) * p.len;
        ctx.strokeStyle = p.col;
        ctx.lineWidth = p.w;
        ctx.lineCap = "round";
        ctx.globalAlpha = mode === "hero" ? (darkNow ? 0.65 : 0.72) : 0.55;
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

  /* Antigravity Hero Spectrum (warm coral/amber -> violet -> Google/Tencent cobalt blue) */
  mountParticles("hero-particles", ["#0052d9", "#3279f9", "#00a9ce", "#6366f1", "#ea4335", "#fbbc04"], "hero");
  /* Deep Navy & Dark Closing Cobalt Monochromatic Fields */
  mountParticles("navy-particles", ["#3279f9", "#38bdf8", "#60a5fa", "#00a9ce"], "dark");
  mountParticles("cta-particles", ["#3279f9", "#60a5fa", "#0052d9", "#38bdf8"], "dark");

  /* ---------- 6. Interactive Transformer Multi-Head Self-Attention Canvas ---------- */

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
    /* Realistic attention weights for 3 heads (symmetric/directed edges) */
    var matrices = [
      [ [0.1,0.92,0.74,0.22,0.58,0.45], [0.92,0.1,0.68,0.34,0.86,0.72], [0.74,0.68,0.1,0.55,0.62,0.80], [0.22,0.34,0.55,0.1,0.42,0.52], [0.58,0.86,0.62,0.42,0.1,0.96], [0.45,0.72,0.80,0.52,0.96,0.1] ],
      [ [0.1,0.78,0.32,0.18,0.94,0.62], [0.78,0.1,0.48,0.25,0.96,0.82], [0.32,0.48,0.1,0.30,0.72,0.68], [0.18,0.25,0.30,0.1,0.48,0.44], [0.94,0.96,0.72,0.48,0.1,0.98], [0.62,0.82,0.68,0.44,0.98,0.1] ],
      [ [0.1,0.50,0.68,0.85,0.36,0.62], [0.50,0.1,0.62,0.88,0.42,0.70], [0.68,0.62,0.1,0.95,0.54,0.92], [0.85,0.88,0.95,0.1,0.70,0.96], [0.36,0.42,0.54,0.70,0.1,0.88], [0.62,0.70,0.92,0.96,0.88,0.1] ]
    ];

    var nodeCoords = function () {
      var padX = Math.max(66, aw * 0.11);
      var span = aw - padX * 2;
      var yTop = ah * 0.28;
      var yBot = ah * 0.72;
      return tokens.map(function (lbl, i) {
        var x = padX + (i / (tokens.length - 1)) * span;
        return { lbl: lbl, x: x, y1: yTop, y2: yBot };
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

      /* Subtle Q/K/V row labels */
      actx.fillStyle = "rgba(148, 163, 184, 0.7)";
      actx.font = "600 10px ui-monospace, Menlo, monospace";
      actx.textAlign = "left";
      actx.fillText("QUERY TOKENS", 18, 26);
      actx.fillText("KEY / VALUE CONTEXT", 18, ah - 16);

      /* Draw smooth glowing Bezier attention arcs */
      for (var i = 0; i < nodes.length; i++) {
        for (var j = 0; j < nodes.length; j++) {
          var wt = mat[i][j];
          if (wt < 0.35) continue;
          var active = hoverNode === -1 || hoverNode === i || hoverNode === j;
          var alpha = active ? Math.pow(wt, 1.5) * 0.82 : 0.06;
          var sx = nodes[i].x, sy = nodes[i].y1 + 16;
          var ex = nodes[j].x, ey = nodes[j].y2 - 16;
          var midY = (sy + ey) * 0.5;
          actx.strokeStyle = col;
          actx.globalAlpha = alpha;
          actx.lineWidth = active ? (1.0 + wt * 2.8) : 1.0;
          actx.beginPath();
          actx.moveTo(sx, sy);
          actx.bezierCurveTo(sx, midY, ex, midY, ex, ey);
          actx.stroke();

          /* Traveling signal dot along strongest edges */
          if (!reduced && active && wt >= 0.82) {
            var u = ((t * 0.38 + i * 0.19 + j * 0.11) % 1);
            var iu = 1 - u;
            var px = iu * iu * iu * sx + 3 * iu * iu * u * sx + 3 * iu * u * u * ex + u * u * u * ex;
            var py = iu * iu * iu * sy + 3 * iu * iu * u * midY + 3 * iu * u * u * midY + u * u * u * ey;
            actx.fillStyle = "#ffffff";
            actx.globalAlpha = 0.9;
            actx.beginPath(); actx.arc(px, py, 2.8, 0, Math.PI * 2); actx.fill();
          }
        }
      }
      actx.globalAlpha = 1;

      /* Draw crisp token pill nodes */
      var compact = aw < 560;
      nodes.forEach(function (n, idx) {
        var on = hoverNode === idx || hoverNode === -1;
        var bw = compact ? 64 : 114, bh = 30;
        var label = compact ? n.lbl.split(" ")[0] : n.lbl;
        [n.y1, n.y2].forEach(function (yy) {
          actx.fillStyle = hoverNode === idx ? "#3279f9" : "#0e172a";
          actx.strokeStyle = hoverNode === idx ? "#ffffff" : (on ? "rgba(96, 165, 250, 0.55)" : "rgba(255,255,255,0.16)");
          actx.lineWidth = 1.2;
          actx.beginPath();
          if (actx.roundRect) actx.roundRect(n.x - bw / 2, yy - bh / 2, bw, bh, 15);
          else actx.rect(n.x - bw / 2, yy - bh / 2, bw, bh);
          actx.fill(); actx.stroke();

          actx.fillStyle = "#f8fafc";
          actx.font = (compact ? "500 9.5px" : "600 11px") + " ui-monospace, Menlo, monospace";
          actx.textAlign = "center";
          actx.textBaseline = "middle";
          actx.fillText(label, n.x, yy + 0.5);
        });
      });
    };

    attnCanvas.addEventListener("pointermove", function (e) {
      var r = attnCanvas.getBoundingClientRect();
      var mx = e.clientX - r.left, my = e.clientY - r.top;
      var nodes = nodeCoords();
      var found = -1;
      nodes.forEach(function (n, idx) {
        if (Math.abs(mx - n.x) < 58 && (Math.abs(my - n.y1) < 26 || Math.abs(my - n.y2) < 26)) found = idx;
      });
      hoverNode = found;
    });
    attnCanvas.addEventListener("pointerleave", function () { hoverNode = -1; });

    var syncAttnGlider = attachGlider(d.querySelector(".attn-controls"), ".head-btn");
    $(".head-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        headIdx = parseInt(btn.getAttribute("data-head"), 10) || 0;
        $(".head-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        syncAttnGlider();
        drawAttn(performance.now());
      });
    });

    drawAttn(0);
    if (!reduced) {
      var aLoop = function (ms) { if (aVis) drawAttn(ms); requestAnimationFrame(aLoop); };
      requestAnimationFrame(aLoop);
    }
  }

  /* ---------- 7. Lenis Smooth Scroll & ScrollTrigger Nav Highlight ---------- */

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

  /* Active top-nav chapter */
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
      }
    });
  });

  /* Subtle Tencent-style showcase expand on scroll inside Dark Transformer Chapter */
  if (!reduced && d.querySelector(".showcase-shell")) {
    gsap.fromTo(".showcase-shell",
      { scale: .96 },
      {
        scale: 1.0, ease: "none",
        scrollTrigger: { trigger: "#transformer", start: "top 85%", end: "center center", scrub: 0.6 }
      }
    );
  }

  /* Aceternity-style Tracing Beam along the Projects stack */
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
