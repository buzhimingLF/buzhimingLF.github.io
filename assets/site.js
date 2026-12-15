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
