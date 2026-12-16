/* Motion & Interactive Layer: GSAP + ScrollTrigger + Lenis */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };

  /* ---------- Interactive components (work even with reduced motion) ---------- */

  /* Tab panels (LexBenchServer & ACL ablations) */
  $("[data-tabs]").forEach(function (box) {
    var btns = $(".tab-btn", box);
    var panes = $(".tab-pane", box);
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-tab");
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        panes.forEach(function (p) {
          var on = p.getAttribute("data-pane") === key;
          p.classList.toggle("active", on);
          if (on && window.gsap) {
            gsap.fromTo($(".bar i", p), { scaleX: 0 }, { scaleX: 1, duration: .75, ease: "power3.out", stagger: .08 });
          }
        });
      });
    });
  });

  /* Tongren Hospital persona pills */
  $("[data-personas] .p-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      $("[data-personas] .p-pill").forEach(function (x) { x.classList.remove("active"); });
      pill.classList.add("active");
    });
  });

  /* Card cursor spotlight & 3D tilt on desktop */
  if (!matchMedia("(hover: none)").matches) {
    $(".card-hover, .card, .pub-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    $("[data-tilt]").forEach(function (tile) {
      tile.addEventListener("pointermove", function (e) {
        var r = tile.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5;
        var y = (e.clientY - r.top) / r.height - .5;
        tile.style.transform = "perspective(900px) rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) scale3d(1.01,1.01,1.01)";
      });
      tile.addEventListener("pointerleave", function () {
        tile.style.transform = "";
      });
    });
  }

  /* ---------- GSAP + ScrollTrigger + Lenis scrollytelling ---------- */
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.documentElement.classList.add("motion");

  var ease = "power3.out";

  /* Smooth scroll */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.18, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = d.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64, duration: 1.3 }); }
      });
    });
  }

  /* Hero entrance */
  gsap.from(".hero-copy > *", { y: 24, opacity: 0, duration: .9, stagger: .07, delay: .08, ease: ease, clearProps: "transform" });
  gsap.from(".bento-tile", { y: 30, opacity: 0, scale: .96, duration: .95, stagger: .12, delay: .22, ease: ease, clearProps: "transform" });
  gsap.from(".hero-visual .stats > div", { y: 16, opacity: 0, duration: .75, stagger: .07, delay: .48, ease: ease, clearProps: "transform" });

  /* Hero count-up numbers */
  $("[data-count]").forEach(function (el) {
    var n = parseFloat(el.getAttribute("data-count")), dec = +el.getAttribute("data-dec") || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: n, duration: 1.8, delay: .55, ease: "power2.out",
      onUpdate: function () { el.textContent = o.v.toFixed(dec); },
      onComplete: function () { el.textContent = n.toFixed(dec); }
    });
  });

  /* Marquee scrubbed by scroll */
  var track = d.querySelector(".band-track");
  if (track) {
    gsap.fromTo(track, { xPercent: 0 }, {
      xPercent: -45, ease: "none",
      scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: .45 }
    });
  }

  /* Hero gently recedes as you leave */
  gsap.to(".hero-grid", {
    yPercent: -5, opacity: .35, scale: .985, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  /* Section reveals */
  $("section").forEach(function (sec) {
    gsap.from($(".rail > *", sec), {
      y: 26, opacity: 0, duration: .9, ease: ease, stagger: .09, clearProps: "transform",
      scrollTrigger: { trigger: sec, start: "top 82%", once: true }
    });

    $(".body > p.pull, .glass-panel, .interests > li, .media-card, .story-row, .bento-work .card, .pub-card, .honors li, .elsewhere li, .footnote", sec)
      .forEach(function (el, idx) {
        gsap.from(el, {
          y: 34, opacity: 0, scale: .985, duration: .85, delay: (idx % 3) * .05, ease: ease, clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 91%", once: true }
        });
      });
  });

  /* Photos: curtain wipe-in + scroll parallax */
  $(".photo img").forEach(function (img) {
    gsap.from(img, {
      clipPath: "inset(0 100% 0 0)", duration: 1.15, ease: "power4.out",
      scrollTrigger: { trigger: img, start: "top 90%", once: true }
    });
    gsap.fromTo(img, { yPercent: -5 }, {
      yPercent: 5, ease: "none",
      scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  /* Data bars grow */
  $(".bar i").forEach(function (i) {
    gsap.from(i, {
      scaleX: 0, duration: 1.25, ease: "power3.out", transformOrigin: "0 50%",
      scrollTrigger: { trigger: i, start: "top 95%", once: true }
    });
  });

  /* Active chapter sync (top-nav + right-index) */
  var navLinks = $(".top-nav a, .index a");
  $("section").forEach(function (sec) {
    ScrollTrigger.create({
      trigger: sec, start: "top 55%", end: "bottom 55%",
      onToggle: function (self) {
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + sec.id) a.classList.toggle("on", self.isActive);
        });
      }
    });
  });

  /* Refresh triggers on language toggle / load */
  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 60); }); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();

/* Scroll-driven dynamic background theme transitions */
(function () {
  if (!window.ScrollTrigger) return;
  document.body.setAttribute("data-scene", "hero");
  [].forEach.call(document.querySelectorAll("[data-theme-bg]"), function (el) {
    var name = el.getAttribute("data-theme-bg");
    ScrollTrigger.create({
      trigger: el,
      start: "top 55%",
      end: "bottom 55%",
      onEnter: function () { document.body.setAttribute("data-scene", name); },
      onEnterBack: function () { document.body.setAttribute("data-scene", name); }
    });
  });
})();

/* Interactive 3D Neural / Point-Cloud Lattice reacting to scroll & pointer */
(function () {
  var canvas = document.getElementById("scene-3d");
  if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var mx = 0, my = 0, tmx = 0, tmy = 0;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) {
    tmx = (e.clientX / W - 0.5) * 0.6;
    tmy = (e.clientY / H - 0.5) * 0.6;
  });

  var N = 84;
  var nodes = [];
  for (var i = 0; i < N; i++) {
    var phi = Math.acos(1 - 2 * (i + 0.5) / N);
    var theta = Math.PI * (1 + Math.sqrt(5)) * i;
    nodes.push({
      sx: Math.sin(phi) * Math.cos(theta),
      sy: Math.sin(phi) * Math.sin(theta),
      sz: Math.cos(phi),
      gx: ((i % 12) / 11 - 0.5) * 2.2,
      gy: (Math.floor(i / 12) / 6 - 0.5) * 1.6,
      gz: ((i * 7) % 13 / 12 - 0.5) * 1.4,
      cyan: i % 3 === 0
    });
  }

  var t = 0;
  function tick() {
    t += 0.0045;
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;

    var maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    var sp = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    var morph = 0.5 - 0.5 * Math.cos(sp * Math.PI * 2); // oscillates sphere <-> lattice across scroll

    var ry = t + sp * Math.PI * 2.2 + mx;
    var rx = 0.35 + sp * 1.1 + my;
    var cy = Math.cos(ry), sy = Math.sin(ry);
    var cx = Math.cos(rx), sx = Math.sin(rx);

    ctx.clearRect(0, 0, W, H);
    var scale = Math.min(W, H) * 0.42;
    var proj = [];
    var isLight = document.documentElement.classList.contains("light");

    for (var i = 0; i < N; i++) {
      var n = nodes[i];
      var x = n.sx * (1 - morph) + n.gx * morph;
      var y = n.sy * (1 - morph) + (n.gy + 0.2 * Math.sin(n.gx * 2 + t * 4)) * morph;
      var z = n.sz * (1 - morph) + n.gz * morph;

      var x1 = x * cy + z * sy;
      var z1 = -x * sy + z * cy;
      var y2 = y * cx - z1 * sx;
      var z2 = y * sx + z1 * cx;

      var f = 3.2 / (3.2 + z2);
      proj.push({
        x: W * 0.5 + x1 * scale * f,
        y: H * 0.5 + y2 * scale * f,
        f: f,
        cyan: n.cyan
      });
    }

    var maxD2 = Math.min(W, H) * 0.19;
    maxD2 *= maxD2;
    ctx.lineWidth = 0.8;
    for (var a = 0; a < N; a++) {
      var pa = proj[a];
      for (var b = a + 1; b < N; b++) {
        var pb = proj[b];
        var dx = pa.x - pb.x, dy = pa.y - pb.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < maxD2) {
          var alpha = (1 - d2 / maxD2) * (isLight ? 0.16 : 0.22);
          ctx.strokeStyle = (pa.cyan ? "rgba(0, 200, 215, " : "rgba(22, 119, 255, ") + alpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        }
      }
    }

    for (var k = 0; k < N; k++) {
      var p = proj[k];
      var r = Math.max(1.2, 2.5 * p.f);
      ctx.fillStyle = p.cyan
        ? (isLight ? "rgba(0, 168, 181, .55)" : "rgba(0, 210, 211, .75)")
        : (isLight ? "rgba(0, 82, 217, .45)" : "rgba(22, 119, 255, .75)");
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
