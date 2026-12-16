/* Editorial Motion & Interactive Controls: GSAP + ScrollTrigger + Lenis */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };

  /* ---------- Interactive Controls ---------- */

  /* ACL ablation tabs */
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
            gsap.fromTo($(".bar i", p), { scaleX: 0 }, { scaleX: 1, duration: .6, ease: "power2.out", stagger: .06 });
          }
        });
      });
    });
  });

  /* Tongren Hospital 6-persona state preview */
  $("[data-personas]").forEach(function (box) {
    var pills = $(".p-pill", box);
    var readout = box.querySelector(".persona-readout");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (x) { x.classList.remove("active"); });
        pill.classList.add("active");
        if (readout) {
          var en = readout.querySelector(".en"), zh = readout.querySelector(".zh");
          if (en) en.textContent = pill.getAttribute("data-state-en") || "";
          if (zh) zh.textContent = pill.getAttribute("data-state-zh") || "";
        }
      });
    });
  });

  /* ---------- GSAP + ScrollTrigger + Lenis ---------- */
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.documentElement.classList.add("motion");

  var ease = "power2.out";

  /* Smooth scroll */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = d.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64, duration: 1.1 }); }
      });
    });
  }

  /* Hero entrance */
  gsap.from(".hero-copy > *", { y: 16, opacity: 0, duration: .7, stagger: .05, delay: .04, ease: ease, clearProps: "transform" });
  gsap.from(".gal-item", { y: 18, opacity: 0, duration: .75, stagger: .09, delay: .14, ease: ease, clearProps: "transform" });

  /* Count-up numbers */
  $("[data-count]").forEach(function (el) {
    var n = parseFloat(el.getAttribute("data-count")), dec = +el.getAttribute("data-dec") || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: n, duration: 1.4, delay: .3, ease: ease,
      onUpdate: function () { el.textContent = o.v.toFixed(dec); },
      onComplete: function () { el.textContent = n.toFixed(dec); }
    });
  });

  /* Subtle section item reveals */
  $("section").forEach(function (sec) {
    $(".interests > li, .media-card, .exp-card, .bento-work .card, .pub-card, .honors li, .elsewhere li", sec)
      .forEach(function (el, idx) {
        gsap.from(el, {
          y: 18, opacity: 0, duration: .65, delay: (idx % 2) * .05, ease: ease, clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        });
      });
  });

  /* Data bars grow */
  $(".bar i").forEach(function (i) {
    gsap.from(i, {
      scaleX: 0, duration: 1.0, ease: ease, transformOrigin: "0 50%",
      scrollTrigger: { trigger: i, start: "top 95%", once: true }
    });
  });

  /* Active top-nav chapter */
  var navLinks = $(".top-nav a");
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

  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 60); }); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
