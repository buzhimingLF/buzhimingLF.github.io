/* Haijun Huang — Pinned Three.js 3D Scroll-Telling + GSAP ScrollTrigger + Lenis */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Interactive UI Controls (Tabs & Clinical Personas) ---------- */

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

  /* ---------- 2. Three.js WebGL 3D Scroll-Telling Scene (#story3d) ---------- */

  var canvas = d.getElementById("story3d");
  var storyEl = d.getElementById("spatial-story");
  var beats = $(".story-beat", storyEl);
  var dots = $(".story-dot", storyEl);
  var storyState = { progress: 0, act: 0, mx: 0, my: 0, visible: true };
  var pinTrigger = null;

  var setBeat = function (idx) {
    if (idx === storyState.act) return;
    storyState.act = idx;
    beats.forEach(function (b, i) { b.classList.toggle("active", i === idx); });
    dots.forEach(function (dot, i) { dot.classList.toggle("active", i === idx); });
  };

  if (canvas && window.THREE) {
    var THREE = window.THREE;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    }

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060911, 0.032);

    var camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    camera.position.set(10.5, 6.2, 11.5);

    /* Studio 3-point lighting */
    scene.add(new THREE.AmbientLight(0x93c5fd, 0.55));
    var keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.85);
    keyLight.position.set(9, 14, 10);
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0x0071e3, 2.3);
    rimLight.position.set(-10, 5, -9);
    scene.add(rimLight);

    var coreLight = new THREE.PointLight(0x38bdf8, 2.6, 26);
    coreLight.position.set(2, 2.5, 2);
    scene.add(coreLight);

    var root = new THREE.Group();
    scene.add(root);

    /* Ground architectural grid */
    var grid = new THREE.GridHelper(34, 34, 0x1d4ed8, 0x0f1f3d);
    grid.position.y = -2.8;
    grid.material.transparent = true;
    grid.material.opacity = 0.48;
    root.add(grid);

    /* Trajectory spline ribbon */
    var spline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.5, -2.0, 5.5),
      new THREE.Vector3(-2.5, -1.5, 2.2),
      new THREE.Vector3(1.5, -1.1, 0.2),
      new THREE.Vector3(5.2, -0.4, -3.2),
      new THREE.Vector3(8.5, 0.5, -6.5)
    ]);
    var ribbonMesh = new THREE.Mesh(
      new THREE.TubeGeometry(spline, 64, 0.055, 8, false),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
    );
    root.add(ribbonMesh);

    /* Central geometric core + orbital rings (prominent in Act 02 & 03) */
    var coreGroup = new THREE.Group();
    var coreOct = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 0),
      new THREE.MeshStandardMaterial({ color: 0x0071e3, emissive: 0x0284c7, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.2 })
    );
    var coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.52, 1),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.36 })
    );
    var halo1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.028, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
    );
    halo1.rotation.x = Math.PI * 0.38;
    var halo2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.35, 0.022, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.3 })
    );
    halo2.rotation.set(Math.PI * 0.55, Math.PI * 0.22, 0);
    coreGroup.add(coreOct, coreWire, halo1, halo2);
    coreGroup.scale.setScalar(0.01);
    root.add(coreGroup);

    /* 192 Physical Instanced 3D Blocks morphing cleanly across 3 Formations */
    var COUNT = 192;
    var boxGeo = new THREE.BoxGeometry(0.62, 0.62, 0.62);
    var boxMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.38,
      roughness: 0.22,
      transparent: true,
      opacity: 0.92
    });
    var blocks = new THREE.InstancedMesh(boxGeo, boxMat, COUNT);
    root.add(blocks);

    var palette = [
      new THREE.Color(0x0052d9),
      new THREE.Color(0x0071e3),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x1e40af),
      new THREE.Color(0x94a3b8)
    ];

    var f0 = [], f1 = [], f2 = [];
    for (var i = 0; i < COUNT; i++) {
      blocks.setColorAt(i, palette[(i * 7) % palette.length]);

      /* Formation 0: 10-Frame 3D Semantic Occupancy Grid */
      var col = i % 12;
      var row = Math.floor(i / 12) % 8;
      var stack = Math.floor(i / 96);
      var gx = (col - 5.5) * 1.05;
      var gz = (row - 3.5) * 1.15;
      var laneClear = Math.abs(gx + gz * 0.45) < 1.65;
      var heightBoost = laneClear ? 0.22 : (0.55 + ((col * 3 + row * 5) % 4) * 0.55);
      f0.push({
        x: gx,
        y: -2.4 + stack * 0.85 + heightBoost * 0.5,
        z: gz,
        sx: 0.82,
        sy: laneClear ? 0.28 : heightBoost,
        sz: 0.82,
        ry: 0
      });

      /* Formation 1: 3 Stacked Multimodal Reasoning Strata */
      var layer = i % 3;
      var idxInLayer = Math.floor(i / 3);
      var lx = (idxInLayer % 8) - 3.5;
      var lz = Math.floor(idxInLayer / 8) - 3.5;
      f1.push({
        x: lx * 1.05,
        y: (layer - 1) * 2.15,
        z: lz * 1.05,
        sx: 0.88,
        sy: 0.26,
        sz: 0.88,
        ry: layer * 0.35
      });

      /* Formation 2: Recursive Self-Improvement (RSI) Orbital Rings */
      var ring = i % 3;
      var ang = (Math.floor(i / 3) / (COUNT / 3)) * Math.PI * 2;
      var rad = 2.8 + ring * 1.25;
      var tilt = ring === 0 ? 0.45 : (ring === 1 ? -0.52 : 0.12);
      var rx = Math.cos(ang) * rad;
      var rz = Math.sin(ang) * rad;
      var ryPos = Math.sin(ang) * Math.sin(tilt) * rad;
      f2.push({
        x: rx,
        y: ryPos,
        z: rz * Math.cos(tilt),
        sx: 0.52,
        sy: 0.52,
        sz: 0.52,
        ry: -ang
      });
    }
    if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;

    var dummy = new THREE.Object3D();
    var smooth = function (t) { return t * t * (3 - 2 * t); };
    var lerp = function (a, b, t) { return a + (b - a) * t; };

    var resize = function () {
      var rect = canvas.parentElement.getBoundingClientRect();
      var w = Math.max(1, rect.width);
      var h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.fov = w < 700 ? 58 : 42;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    addEventListener("resize", resize);

    var renderScene = function (timeSec) {
      var p = Math.max(0, Math.min(1, storyState.progress));

      /* Blend Formations 0 -> 1 -> 2 */
      var isFirst = p < 0.5;
      var t = isFirst ? smooth(p / 0.5) : smooth((p - 0.5) / 0.5);
      var A = isFirst ? f0 : f1;
      var B = isFirst ? f1 : f2;

      for (var i = 0; i < COUNT; i++) {
        var a = A[i], b = B[i];
        dummy.position.set(lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t));
        dummy.scale.set(lerp(a.sx, b.sx, t), lerp(a.sy, b.sy, t), lerp(a.sz, b.sz, t));
        dummy.rotation.set(0, lerp(a.ry, b.ry, t) + (p > 0.5 ? timeSec * 0.12 : 0), 0);
        dummy.updateMatrix();
        blocks.setMatrixAt(i, dummy.matrix);
      }
      blocks.instanceMatrix.needsUpdate = true;

      /* Supporting objects transitions */
      grid.material.opacity = lerp(0.5, 0.14, smooth(Math.min(1, p * 1.4)));
      ribbonMesh.material.opacity = Math.max(0, 0.72 * (1 - p * 1.6));
      var coreVis = smooth(Math.max(0, (p - 0.35) / 0.55));
      coreGroup.scale.setScalar(Math.max(0.01, coreVis));
      if (!reduced) {
        coreOct.rotation.y = timeSec * 0.35;
        coreWire.rotation.y = -timeSec * 0.2;
        halo1.rotation.z = timeSec * 0.25;
        halo2.rotation.z = -timeSec * 0.18;
      }

      /* Camera choreography across the 3 Acts (+ gentle ambient + pointer offset) */
      var camX, camY, camZ;
      if (isFirst) {
        camX = lerp(9.8, -6.4, t);
        camY = lerp(5.8, 2.7, t);
        camZ = lerp(11.2, 10.6, t);
      } else {
        camX = lerp(-6.4, 2.4, t);
        camY = lerp(2.7, 4.2, t);
        camZ = lerp(10.6, 11.4, t);
      }
      var targetOffsetX = window.innerWidth >= 864 ? -2.2 : 0;
      var targetOffsetY = window.innerWidth >= 864 ? 0.1 : -1.1;
      camera.position.set(
        camX + storyState.mx * 0.85,
        camY - storyState.my * 0.45,
        camZ
      );
      camera.lookAt(targetOffsetX, targetOffsetY, 0);

      if (!reduced) {
        root.rotation.y = Math.sin(timeSec * 0.18) * 0.06 + (p * 0.38);
      }

      renderer.render(scene, camera);
    };

    if (!reduced && matchMedia("(hover: hover) and (pointer: fine)").matches && storyEl) {
      storyEl.addEventListener("pointermove", function (e) {
        var r = storyEl.getBoundingClientRect();
        storyState.mx = ((e.clientX - r.left) / r.width) - 0.5;
        storyState.my = ((e.clientY - r.top) / r.height) - 0.5;
      });
    }

    if ("IntersectionObserver" in window && storyEl) {
      new IntersectionObserver(function (entries) {
        storyState.visible = entries[0].isIntersecting;
      }, { threshold: 0.01 }).observe(storyEl);
    }

    renderScene(0);
    if (!reduced) {
      var tick = function (ms) {
        if (storyState.visible) renderScene(ms * 0.001);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ---------- 3. GSAP + ScrollTrigger Pinned 3D Choreography + Lenis ---------- */

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (!reduced && window.Lenis) {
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

  if (reduced) return;
  d.documentElement.classList.add("motion");
  var ease = "power3.out";

  /* Pinned 3D Scroll Narrative (Desktop >= 864px) + Interactive Dot Controls */
  var setupStoryTrigger = function () {
    if (!storyEl) return;
    if (window.innerWidth >= 864) {
      pinTrigger = ScrollTrigger.create({
        trigger: ".spatial-story",
        pin: ".story-pin",
        start: "top top",
        end: "+=1900",
        scrub: 0.75,
        refreshPriority: 10,
        onUpdate: function (self) {
          storyState.progress = self.progress;
          var idx = self.progress < 0.34 ? 0 : (self.progress < 0.70 ? 1 : 2);
          setBeat(idx);
        }
      });
    } else {
      ScrollTrigger.create({
        trigger: ".spatial-story",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
        onUpdate: function (self) {
          storyState.progress = Math.max(0, Math.min(1, (self.progress - 0.15) * 1.4));
        }
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var idx = parseInt(dot.getAttribute("data-goto"), 10) || 0;
        var targetProg = idx === 0 ? 0.08 : (idx === 1 ? 0.5 : 0.92);
        if (pinTrigger && window.innerWidth >= 864) {
          var destY = pinTrigger.start + (pinTrigger.end - pinTrigger.start) * targetProg;
          if (lenis) lenis.scrollTo(destY, { duration: 0.9 });
          else window.scrollTo({ top: destY, behavior: "smooth" });
        } else {
          setBeat(idx);
          gsap.to(storyState, { progress: targetProg, duration: 0.85, ease: "power2.inOut" });
        }
      });
    });
  };
  setupStoryTrigger();

  /* Clean Hero entrance (no CSS transform collision) */
  gsap.from(".hero-copy > *", { y: 14, opacity: 0, duration: .52, stagger: .045, delay: .04, ease: ease, clearProps: "all" });

  /* Count-up numbers */
  $("[data-count]").forEach(function (el) {
    var n = parseFloat(el.getAttribute("data-count")), dec = +el.getAttribute("data-dec") || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: n, duration: 1.1, delay: .22, ease: ease,
      onUpdate: function () { el.textContent = o.v.toFixed(dec); },
      onComplete: function () { el.textContent = n.toFixed(dec); }
    });
  });

  /* Flicker-free scroll reveal on cards (only pre-hide below-fold cards; force visible on pass) */
  var batchEls = $(".interests > li, .media-card, .exp-card, .bento-work .card, .pub-card");
  var pending = batchEls.filter(function (el) { return el.getBoundingClientRect().top > window.innerHeight * 0.95; });
  gsap.set(pending, { opacity: 0, y: 12 });
  ScrollTrigger.batch(pending, {
    start: "top 94%",
    once: true,
    onEnter: function (els) {
      gsap.to(els, { opacity: 1, y: 0, duration: .46, stagger: .05, ease: ease, clearProps: "transform,opacity" });
    },
    onLeave: function (els) {
      gsap.set(els, { opacity: 1, y: 0, clearProps: "transform,opacity" });
    }
  });

  /* Data bars grow */
  $(".bar i").forEach(function (i) {
    gsap.from(i, {
      scaleX: 0, duration: .72, ease: ease, transformOrigin: "0 50%",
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
