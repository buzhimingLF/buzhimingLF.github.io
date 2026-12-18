/* OpenDesign 3D Spatial & Motion Layer (3D Voxel Projection + Mockup-Device-3D + GSAP ScrollTrigger + Lenis) */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. Interactive Controls ---------- */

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
            gsap.fromTo($(".bar i", p), { scaleX: 0 }, { scaleX: 1, duration: .42, ease: "power3.out", stagger: .05 });
          }
        });
      });
    });
  });

  $("[data-personas]").forEach(function (box) {
    var pills = $(".p-pill", box);
    var readout = box.querySelector(".persona-readout");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (x) { x.classList.remove("active"); });
        pill.classList.add("active");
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

  /* ---------- 2. Real-Time 3D Voxel Occupancy & Frustum Engine ---------- */

  var canvas = d.getElementById("voxel3d");
  var stageRot = { yaw: -0.55, pitch: 0.42, scrollYaw: 0, dragX: 0, dragY: 0 };

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var cw = 0, ch = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var voxels = [];
    var gx, gz, h, dist;
    for (gx = -9; gx <= 9; gx++) {
      for (gz = -7; gz <= 7; gz++) {
        dist = Math.hypot(gx, gz);
        if (dist < 1.8 || dist > 9.4) continue;
        if (((Math.abs(gx * 7 + gz * 13)) % 4) === 0 || (dist > 4.2 && Math.abs(gx) !== 2 && Math.abs(gz) !== 2)) {
          h = dist < 3.4 ? 1 : ((Math.abs(gx + gz * 2) % 3) + 1);
          for (var gy = 0; gy < h; gy++) {
            var tone = gy === 2 ? "#38bdf8" : (dist < 4.4 ? "#0071e3" : "#2563eb");
            voxels.push({ x: gx * 36, y: 74 - gy * 24, z: gz * 36, s: 12, c: tone, a: gy === 0 ? 0.34 : 0.56 });
          }
        }
      }
    }

    var resize = function () {
      var rect = canvas.getBoundingClientRect();
      cw = Math.max(1, rect.width);
      ch = Math.max(1, rect.height);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    var project = function (x, y, z, cy, sy, cp, sp) {
      var x1 = x * cy - z * sy;
      var z1 = x * sy + z * cy;
      var y2 = y * cp - z1 * sp;
      var z2 = y * sp + z1 * cp;
      var fov = 680;
      var depth = fov + z2 + 340;
      if (depth <= 40) return null;
      var sc = fov / depth;
      return { x: cw * 0.5 + x1 * sc, y: ch * 0.52 + y2 * sc, z: z2, s: sc };
    };

    var drawFrame = function (t) {
      ctx.clearRect(0, 0, cw, ch);
      var yaw = stageRot.yaw + stageRot.scrollYaw + stageRot.dragX + (reduced ? 0 : t * 0.00018);
      var pitch = stageRot.pitch + stageRot.dragY;
      var cy = Math.cos(yaw), sy = Math.sin(yaw);
      var cp = Math.cos(pitch), sp = Math.sin(pitch);

      /* ground wireframe horizon */
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.17)";
      for (var i = -9; i <= 9; i += 2) {
        var a = project(i * 36, 86, -260, cy, sy, cp, sp);
        var b = project(i * 36, 86, 260, cy, sy, cp, sp);
        if (a && b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        var c = project(-324, 86, i * 28, cy, sy, cp, sp);
        var d2 = project(324, 86, i * 28, cy, sy, cp, sp);
        if (c && d2) { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d2.x, d2.y); ctx.stroke(); }
      }

      /* Z-sort occupancy voxels */
      var projected = [];
      for (var v = 0; v < voxels.length; v++) {
        var vx = voxels[v];
        var p = project(vx.x, vx.y, vx.z, cy, sy, cp, sp);
        if (p) projected.push({ p: p, s: vx.s * p.s, c: vx.c, a: vx.a });
      }
      projected.sort(function (m, n) { return n.p.z - m.p.z; });

      for (var k = 0; k < projected.length; k++) {
        var item = projected[k];
        var r = item.s;
        ctx.fillStyle = item.c;
        ctx.globalAlpha = item.a;
        ctx.fillRect(item.p.x - r, item.p.y - r * 0.72, r * 2, r * 1.44);
        ctx.globalAlpha = Math.min(0.65, item.a + 0.16);
        ctx.strokeStyle = "rgba(148, 219, 255, 0.35)";
        ctx.strokeRect(item.p.x - r, item.p.y - r * 0.72, r * 2, r * 1.44);
      }
      ctx.globalAlpha = 1;
    };

    /* pointer drag & parallax on spatial stage */
    var dragging = false, sx = 0, sy0 = 0;
    canvas.addEventListener("pointerdown", function (e) { dragging = true; sx = e.clientX; sy0 = e.clientY; });
    addEventListener("pointerup", function () { dragging = false; });
    addEventListener("pointermove", function (e) {
      if (dragging) {
        stageRot.dragX += (e.clientX - sx) * 0.005;
        stageRot.dragY = Math.max(-0.28, Math.min(0.35, stageRot.dragY + (e.clientY - sy0) * 0.004));
        sx = e.clientX; sy0 = e.clientY;
        if (reduced) drawFrame(0);
      }
    });

    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(canvas);
    }

    drawFrame(0);
    if (!reduced) {
      var loop = function (now) {
        if (visible) drawFrame(now);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  /* ---------- 3. Desktop 3D Pointer Tilt + Specular Glint ---------- */

  if (!reduced && finePointer) {
    var tiltTargets = $(".interests > li, .media-card, .exp-card, .bento-work .card, .pub-card, .gal-item");
    tiltTargets.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 7.5;
        var ry = (px - 0.5) * 8.5;
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        card.style.transform = "perspective(1100px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });

    var stageEl = d.querySelector("[data-device-stage]");
    if (stageEl) {
      var mb = stageEl.querySelector(".macbook-3d");
      var ip = stageEl.querySelector(".iphone-3d");
      stageEl.addEventListener("pointermove", function (e) {
        var r = stageEl.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width) - 0.5;
        var ny = ((e.clientY - r.top) / r.height) - 0.5;
        if (mb) mb.style.transform = "rotateY(" + (10 + nx * 14).toFixed(2) + "deg) rotateX(" + (4 - ny * 8).toFixed(2) + "deg) translateZ(18px)";
        if (ip) ip.style.transform = "rotateY(" + (-16 + nx * 18).toFixed(2) + "deg) rotateX(" + (5 - ny * 9).toFixed(2) + "deg) translateZ(64px)";
      });
      stageEl.addEventListener("pointerleave", function () {
        if (mb) mb.style.transform = "";
        if (ip) ip.style.transform = "";
      });
    }
  }

  /* ---------- 4. GSAP + ScrollTrigger Scrubbed 3D & Lenis ---------- */

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (reduced) return;
  d.documentElement.classList.add("motion");

  var ease = "power3.out";

  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.0, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = d.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -56, duration: .95 }); }
      });
    });
  }

  /* Hero 3D entrance */
  gsap.from(".hero-copy > *", { y: 16, opacity: 0, duration: .58, stagger: .045, delay: .04, ease: ease, clearProps: "transform" });
  gsap.from(".gal-item", {
    y: 26, z: -30, rotateX: 8, opacity: 0, transformPerspective: 1100,
    duration: .68, stagger: .07, delay: .1, ease: ease, clearProps: "transform"
  });

  /* Scroll-scrubbed 3D Voxel + Mockup-Device-3D turntable */
  if (d.querySelector(".spatial-stage")) {
    ScrollTrigger.create({
      trigger: ".spatial-stage",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.7,
      onUpdate: function (self) {
        stageRot.scrollYaw = (self.progress - 0.5) * 1.1;
      }
    });
    gsap.fromTo(".macbook-3d",
      { rotateY: 22, rotateX: 9, y: 20 },
      {
        rotateY: 8, rotateX: 3, y: -12, ease: "none",
        scrollTrigger: { trigger: ".spatial-stage", start: "top bottom", end: "bottom top", scrub: 0.8 }
      }
    );
    gsap.fromTo(".iphone-3d",
      { rotateY: -26, rotateX: 10, y: 34 },
      {
        rotateY: -10, rotateX: 3, y: -18, ease: "none",
        scrollTrigger: { trigger: ".spatial-stage", start: "top bottom", end: "bottom top", scrub: 0.65 }
      }
    );
  }

  /* Count-up stats */
  $("[data-count]").forEach(function (el) {
    var n = parseFloat(el.getAttribute("data-count")), dec = +el.getAttribute("data-dec") || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: n, duration: 1.1, delay: .22, ease: ease,
      onUpdate: function () { el.textContent = o.v.toFixed(dec); },
      onComplete: function () { el.textContent = n.toFixed(dec); }
    });
  });

  /* Scroll-driven 3D perspective card reveals */
  $("section").forEach(function (sec) {
    $(".interests > li, .media-card, .exp-card, .bento-work .card, .pub-card, .honors li, .elsewhere li", sec)
      .forEach(function (el, idx) {
        gsap.from(el, {
          y: 26, rotateX: 7, z: -24, opacity: 0, transformPerspective: 1100,
          duration: .58, delay: (idx % 2) * .05, ease: ease, clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        });
      });
  });

  /* Data bars grow */
  $(".bar i").forEach(function (i) {
    gsap.from(i, {
      scaleX: 0, duration: .75, ease: ease, transformOrigin: "0 50%",
      scrollTrigger: { trigger: i, start: "top 95%", once: true }
    });
  });

  /* Active top-nav chapter */
  var navLinks = $(".top-nav a");
  $("section").forEach(function (sec) {
    if (!sec.id) return;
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
