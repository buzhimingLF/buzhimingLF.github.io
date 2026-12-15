/* Motion layer: GSAP + ScrollTrigger + Lenis. Content works without it. */
(function () {
  var d = document;
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.documentElement.classList.add("motion");

  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var ease = "power3.out";

  /* smooth scroll */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = d.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -32, duration: 1.4 }); }
      });
    });
  }

  /* hero right visual entrance */
  gsap.from(".bento-tile", {
    y: 28, opacity: 0, scale: .97, duration: 1.0, stagger: .12, delay: .25, ease: ease
  });
  gsap.from(".hero-visual .stats > div", {
    y: 16, opacity: 0, duration: .8, stagger: .08, delay: .5, ease: ease
  });

  /* count-up numbers in the hero */
  $("[data-count]").forEach(function (el) {
    var n = parseFloat(el.getAttribute("data-count")), dec = +el.getAttribute("data-dec") || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: n, duration: 1.8, delay: .65, ease: "power2.out",
      onUpdate: function () { el.textContent = o.v.toFixed(dec); },
      onComplete: function () { el.textContent = n.toFixed(dec); }
    });
  });

  /* keyword band slides with scroll */
  var track = d.querySelector(".band-track");
  if (track) {
    gsap.fromTo(track, { xPercent: 0 }, {
      xPercent: -45, ease: "none",
      scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: .5 }
    });
  }

  /* hero gently recedes as you scroll past it */
  gsap.to(".hero-grid", {
    yPercent: -5, opacity: .3, scale: .985, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  /* chapter reveals + scrubbed section rule */
  $("section").forEach(function (sec) {
    gsap.from($(".rail > *", sec), {
      y: 26, opacity: 0, duration: .95, ease: ease, stagger: .1,
      scrollTrigger: { trigger: sec, start: "top 80%", once: true }
    });

    $(".body > p, .cols-2 > div, .interests > li, .media-card, .story-row, .pubs > li, .honors li, .elsewhere li, .footnote", sec)
      .forEach(function (el, idx) {
        gsap.from(el, {
          y: 36, opacity: 0, scale: .985, duration: .9, delay: (idx % 3) * .06, ease: ease,
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
      });
  });

  /* photos: curtain wipe-in + continuous scroll parallax */
  $(".photo img").forEach(function (img) {
    gsap.from(img, {
      clipPath: "inset(0 100% 0 0)", duration: 1.25, ease: "power4.out",
      scrollTrigger: { trigger: img, start: "top 88%", once: true }
    });
    gsap.fromTo(img, { yPercent: -5 }, {
      yPercent: 5, ease: "none",
      scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  /* bento work cards */
  $(".bento-work .card").forEach(function (c, idx) {
    gsap.from(c, {
      y: 42, opacity: 0, scale: .975, duration: .95, delay: (idx % 2) * .08, ease: ease,
      scrollTrigger: { trigger: c, start: "top 90%", once: true }
    });
  });

  /* data bars grow */
  $(".bar i").forEach(function (i) {
    gsap.from(i, {
      scaleX: 0, duration: 1.3, ease: "power3.out", transformOrigin: "0 50%",
      scrollTrigger: { trigger: i, start: "top 94%", once: true }
    });
  });

  /* chapter index */
  var links = $(".index a");
  $("section").forEach(function (sec) {
    ScrollTrigger.create({
      trigger: sec, start: "top 55%", end: "bottom 55%",
      onToggle: function (self) {
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + sec.id) a.classList.toggle("on", self.isActive);
        });
      }
    });
  });

  /* layout changes (language switch, late images) */
  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 60); }); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();

/* Card cursor spotlight */
(function () {
  if (matchMedia("(hover: none)").matches) return;
  [].forEach.call(document.querySelectorAll(".card"), function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
})();
