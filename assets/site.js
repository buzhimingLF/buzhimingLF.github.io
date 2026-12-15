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
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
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

  /* count-up numbers in the hero */
  $("[data-count]").forEach(function (el) {
    var n = parseFloat(el.getAttribute("data-count")), dec = +el.getAttribute("data-dec") || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, { v: n, duration: 1.8, delay: .7, ease: "power2.out",
      onUpdate: function () { el.textContent = o.v.toFixed(dec); },
      onComplete: function () { el.textContent = n.toFixed(dec); } });
  });

  /* keyword band slides with scroll */
  var track = d.querySelector(".band-track");
  if (track) gsap.fromTo(track, { xPercent: 0 }, { xPercent: -42, ease: "none",
    scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: .6 } });

  /* hero drifts away as you leave it */
  gsap.to(".hero-copy", { yPercent: -6, opacity: .25, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* chapter reveals */
  $("section").forEach(function (sec) {
    gsap.from($(".rail > *", sec), { y: 24, opacity: 0, duration: 1, ease: ease, stagger: .1,
      scrollTrigger: { trigger: sec, start: "top 78%", once: true } });
    $(".body > p, .interests > li, .rows > li, .pubs > li, .honors li, .elsewhere li, .footnote", sec)
      .forEach(function (el) {
        gsap.from(el, { y: 34, opacity: 0, duration: .95, ease: ease,
          scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
  });

  /* photos wipe in, then settle */
  $(".photo img").forEach(function (img) {
    gsap.from(img, { clipPath: "inset(0 100% 0 0)", scale: 1.15, duration: 1.4, ease: "power4.out",
      scrollTrigger: { trigger: img, start: "top 88%", once: true } });
  });

  /* data bars grow */
  $(".bar i").forEach(function (i) {
    gsap.from(i, { scaleX: 0, duration: 1.4, ease: "power3.out", transformOrigin: "0 50%",
      scrollTrigger: { trigger: i, start: "top 94%", once: true } });
  });

  /* card deck: earlier cards sink back as the next one arrives */
  var cards = $(".card");
  cards.forEach(function (c, k) {
    if (k === cards.length - 1) return;
    gsap.to(c, { scale: .955, ease: "none",
      scrollTrigger: { trigger: cards[k + 1], start: "top bottom", end: "top 20%", scrub: true } });
  });
  cards.forEach(function (c) {
    gsap.from(c, { opacity: 0, y: 40, duration: .9, ease: ease,
      scrollTrigger: { trigger: c, start: "top 92%", once: true } });
  });

  /* chapter index */
  var links = $(".index a");
  $("section").forEach(function (sec) {
    ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%",
      onToggle: function (self) {
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + sec.id) a.classList.toggle("on", self.isActive);
        });
      } });
  });

  /* layout changes (language switch, late images) */
  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 50); }); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
