/* Haijun Huang — AI Agent & Multimodal LLM 3D Architecture
   Hero + Act 01: 5-Layer Exploded Multimodal LLM & RAG Compute Stack
   Act 02: 3D AI Agent DAG & RSI Closed-Loop Bus (JD JoyCode + LexBench 4,017)
   Act 03: Contained 3D Spatial Occupancy Diorama (Momenta GTP STCOcc 10F) */
(function () {
  var d = document;
  var $ = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var isLight = d.documentElement.classList.contains("light");

  /* ---------- 1. UI Controls: ACL Tabs & Tongren Clinical Personas ---------- */

  $("[data-tabs]").forEach(function (box) {
    var btns = $(".tab-btn", box);
    var panes = $(".tab-pane", box);
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-tab");
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        panes.forEach(function (p) {
          p.classList.toggle("active", p.getAttribute("data-pane") === key);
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

  /* ---------- 2. Flicker-Free CSS IntersectionObserver Reveal ---------- */

  var reveals = $(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -36px 0px", threshold: 0.04 });

    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    });
  }

  /* ---------- 3. Safe Hero Stat Count-Up ---------- */

  if (!reduced) {
    $("[data-count]").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dec = parseInt(el.getAttribute("data-dec"), 10) || 0;
      var t0 = performance.now(), dur = 1050;
      var step = function (now) {
        var u = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - u, 3);
        el.textContent = (target * e).toFixed(dec);
        if (u < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- 4. Global Scroll State & Story Controls ---------- */

  var progBar = d.getElementById("scroll-prog");
  var storyPctEl = d.getElementById("story-pct");
  var storyLabelEl = d.getElementById("story-stage-label");
  var storyEl = d.getElementById("spatial-story");
  var beats = $(".story-beat", storyEl);
  var tabs = $(".story-tab", storyEl);
  var labelsRoot = d.getElementById("world-labels");

  var state = { pageProg: 0, storyProg: 0, inStory: 0, act: 0, mx: 0, my: 0, smx: 0, smy: 0 };

  var stageLabels = [
    "MULTIMODAL // EXPLODED_STACK",
    "AGENT_DAG // RSI_CLOSED_LOOP",
    "MOMENTA // STCOcc_10F_DIORAMA"
  ];

  var setAct = function (idx) {
    if (idx === state.act) return;
    state.act = idx;
    beats.forEach(function (b, i) { b.classList.toggle("active", i === idx); });
    tabs.forEach(function (t, i) { t.classList.toggle("active", i === idx); });
    if (storyPctEl) storyPctEl.textContent = "0" + (idx + 1) + " / 03";
    if (storyLabelEl) storyLabelEl.textContent = stageLabels[idx] || stageLabels[0];
  };

  var updatePageProgress = function () {
    var maxScroll = Math.max(1, d.documentElement.scrollHeight - window.innerHeight);
    state.pageProg = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (progBar) progBar.style.transform = "scaleX(" + state.pageProg.toFixed(4) + ")";
  };
  addEventListener("scroll", updatePageProgress, { passive: true });
  updatePageProgress();

  if (finePointer && !reduced) {
    addEventListener("pointermove", function (e) {
      state.mx = (e.clientX / window.innerWidth) - 0.5;
      state.my = (e.clientY / window.innerHeight) - 0.5;
    }, { passive: true });
  }

  /* ---------- 5. CanvasTexture & Physical Glass Slab Helpers ---------- */

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function makeTex(THREE, w, h, drawFn) {
    var c = d.createElement("canvas");
    c.width = w; c.height = h;
    drawFn(c.getContext("2d"), w, h);
    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  function makeSlab(THREE, w, thickness, depth, topTex, edgeColor, bodyColor) {
    var g = new THREE.Group();
    var matSide = new THREE.MeshStandardMaterial({
      color: bodyColor || 0x0a1326,
      metalness: 0.72,
      roughness: 0.24,
      transparent: true,
      opacity: 0.94
    });
    var matTop = new THREE.MeshBasicMaterial({ map: topTex });
    var box = new THREE.Mesh(
      new THREE.BoxGeometry(w, thickness, depth),
      [matSide, matSide, matTop, matSide, matSide, matSide]
    );
    var rim = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.02, thickness + 0.02, depth + 0.02)),
      new THREE.LineBasicMaterial({ color: edgeColor || 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    g.add(box, rim);
    return g;
  }

  function makeMonitor(THREE, w, h, tex, edgeColor) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x0a1224, metalness: 0.75, roughness: 0.24 })
    );
    var face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    face.position.z = 0.075;
    var rim = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.16)),
      new THREE.LineBasicMaterial({ color: edgeColor || 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    g.add(body, face, rim);
    return g;
  }

  /* ---------- 6. Three.js WebGL Engine ---------- */

  var canvas = d.getElementById("world3d");
  var worldApi = null;

  if (canvas && window.THREE) {
    try {
      var THREE = window.THREE;
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (THREE.ACESFilmicToneMapping) {
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
      }

      var scene = new THREE.Scene();
      var fogColor = new THREE.Color(isLight ? 0xf3f6fb : 0x03060d);
      scene.fog = new THREE.FogExp2(fogColor, 0.022);

      var camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 140);
      camera.position.set(6.8, 3.8, 9.8);

      scene.add(new THREE.AmbientLight(0xc2dcff, isLight ? 1.05 : 0.65));
      var sun = new THREE.DirectionalLight(0xe0f2fe, isLight ? 1.45 : 1.8);
      sun.position.set(10, 18, 12);
      scene.add(sun);
      var blueFill = new THREE.DirectionalLight(0x1a73ff, 2.0);
      blueFill.position.set(-10, 5, -10);
      scene.add(blueFill);
      var cyanPt = new THREE.PointLight(0x00e5ff, 2.2, 26);
      cyanPt.position.set(2, 4, 4);
      scene.add(cyanPt);

      /* Calm minimal background precision plane (WebGL1-safe!) */
      var bgGridUniforms = { uTime: { value: 0 }, uDim: { value: 1.0 }, uLight: { value: isLight ? 1.0 : 0.0 } };
      var bgGridMat = new THREE.ShaderMaterial({
        uniforms: bgGridUniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        vertexShader: [
          "varying vec3 vW;",
          "void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }"
        ].join("\n"),
        fragmentShader: [
          "uniform float uTime; uniform float uDim; uniform float uLight; varying vec3 vW;",
          "void main(){",
          "  float r = length(vW.xz);",
          "  vec2 gv = abs(fract(vW.xz * 0.42 - 0.5) - 0.5);",
          "  float g = max(smoothstep(0.032, 0.0, gv.x), smoothstep(0.032, 0.0, gv.y));",
          "  float pulse = smoothstep(1.5, 0.0, abs(r - mod(uTime * 4.5, 26.0)));",
          "  float fade = smoothstep(28.0, 4.0, r);",
          "  vec3 col = mix(vec3(0.08, 0.36, 0.88), vec3(0.0, 0.86, 1.0), pulse);",
          "  float a = (g * 0.22 + pulse * 0.42) * fade * uDim;",
          "  a = mix(a, a * 0.36, uLight);",
          "  if (a < 0.01) discard;",
          "  gl_FragColor = vec4(col, a);",
          "}"
        ].join("\n")
      });
      var bgGrid = new THREE.Mesh(new THREE.PlaneGeometry(58, 58, 1, 1), bgGridMat);
      bgGrid.rotation.x = -Math.PI * 0.5;
      bgGrid.position.y = -3.85;
      scene.add(bgGrid);

      /* Subtle sparse depth tokens/dust */
      var DCOUNT = 320;
      var dPos = new Float32Array(DCOUNT * 3);
      for (var di = 0; di < DCOUNT; di++) {
        var rr = 6 + Math.random() * 22;
        var aa = Math.random() * Math.PI * 2;
        dPos[di * 3] = Math.cos(aa) * rr;
        dPos[di * 3 + 1] = -2.5 + Math.random() * 12;
        dPos[di * 3 + 2] = Math.sin(aa) * rr;
      }
      var dGeo = new THREE.BufferGeometry();
      dGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
      var dMat = new THREE.PointsMaterial({ color: isLight ? 0x0284c7 : 0x38bdf8, size: 0.085, transparent: true, opacity: isLight ? 0.22 : 0.42 });
      var bgDust = new THREE.Points(dGeo, dMat);
      scene.add(bgDust);

      /* =====================================================================
         GROUP 1: 5-LAYER EXPLODED MULTIMODAL LLM & AGENT COMPUTE STACK
         (Hero + Act 01: ACL 2026 & ByteDance Hybrid RAG)
         ===================================================================== */
      var stackGroup = new THREE.Group();
      scene.add(stackGroup);

      /* Top layer texture (L4: Vision & Text Tokens) */
      var tokenTex = makeTex(THREE, 512, 384, function (ctx, w, h) {
        ctx.fillStyle = "#08142b"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        roundRect(ctx, 10, 10, w - 20, h - 20, 14); ctx.stroke();
        ctx.fillStyle = "#00f0ff"; ctx.font = "700 20px ui-monospace, Menlo, monospace";
        ctx.fillText("L5 // VISION & TEXT TOKENS", 26, 48);
        /* Placeholder patch grid for visual tokens */
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 4; c++) {
            ctx.fillStyle = (c < 2) ? "rgba(0, 212, 255, 0.26)" : "rgba(37, 99, 235, 0.34)";
            roundRect(ctx, 26 + c * 116, 74 + r * 86, 102, 70, 8);
            ctx.fill();
            ctx.strokeStyle = (c < 2) ? "#00f0ff" : "#60a5fa";
            ctx.lineWidth = 1.5; ctx.stroke();
          }
        }
        ctx.fillStyle = "#cbd5e1"; ctx.font = "600 16px ui-monospace, Menlo, monospace";
        ctx.fillText("IMAGE PATCHES             TEXT TOKENS", 46, 354);
      });

      /* Embed real photo patch thumbnail onto top slab */
      var thumbImg = new Image();
      thumbImg.onload = function () {
        var c = tokenTex.image, ctx = c.getContext("2d");
        ctx.save();
        roundRect(ctx, 26, 74, 218, 242, 10);
        ctx.clip();
        ctx.drawImage(thumbImg, 26, 74, 218, 242);
        ctx.restore();
        ctx.strokeStyle = "#00f0ff"; ctx.lineWidth = 3;
        roundRect(ctx, 26, 74, 218, 242, 10); ctx.stroke();
        ctx.fillStyle = "rgba(3, 8, 20, 0.72)";
        ctx.fillRect(26, 74, 218, 30);
        ctx.fillStyle = "#00f0ff"; ctx.font = "700 14px ui-monospace, Menlo, monospace";
        ctx.fillText("CGI 2025 · VISUAL PATCH", 36, 94);
        tokenTex.needsUpdate = true;
      };
      thumbImg.src = "/assets/img/shuttlecock.jpg";

      /* L3: Cross-Modal Attention Heatmap */
      var attnTex = makeTex(THREE, 512, 384, function (ctx, w, h) {
        ctx.fillStyle = "#071226"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#38bdf8"; ctx.font = "700 20px ui-monospace, Menlo, monospace";
        ctx.fillText("L4 // CROSS-MODAL ATTENTION", 26, 48);
        var vals = [
          [0.95, 0.25, 0.18, 0.62, 0.15, 0.80],
          [0.32, 0.88, 0.20, 0.14, 0.72, 0.22],
          [0.18, 0.30, 0.92, 0.45, 0.28, 0.35],
          [0.74, 0.18, 0.40, 0.96, 0.30, 0.68]
        ];
        for (var r = 0; r < 4; r++) {
          for (var c = 0; c < 6; c++) {
            var v = vals[r][c];
            ctx.fillStyle = "rgba(0, " + Math.round(110 + v * 130) + ", 255, " + (0.16 + v * 0.72).toFixed(2) + ")";
            roundRect(ctx, 26 + c * 77, 74 + r * 66, 68, 56, 6);
            ctx.fill();
          }
        }
        ctx.fillStyle = "#94a3b8"; ctx.font = "600 16px ui-monospace, Menlo, monospace";
        ctx.fillText("VISION ↔ LANGUAGE WEIGHT MATRIX", 26, 358);
      });

      /* L2: Fact Graph & ByteDance Hybrid RAG */
      var ragSlabTex = makeTex(THREE, 512, 384, function (ctx, w, h) {
        ctx.fillStyle = "#071024"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#00e5ff"; ctx.font = "700 20px ui-monospace, Menlo, monospace";
        ctx.fillText("L3 // FACT GRAPH & HYBRID RAG", 26, 48);
        ctx.fillStyle = "#e2e8f0"; ctx.font = "700 26px -apple-system, sans-serif";
        ctx.fillText("Object · Attr · Relation", 26, 98);
        var items = ["1024-D DENSE", "BM25 LEXICAL", "TOP-3 RERANK", "INTENT ROUTE"];
        items.forEach(function (txt, idx) {
          var bx = 26 + (idx % 2) * 238, by = 132 + Math.floor(idx / 2) * 84;
          ctx.fillStyle = idx < 2 ? "rgba(0, 113, 227, 0.34)" : "rgba(0, 212, 255, 0.16)";
          roundRect(ctx, bx, by, 222, 66, 10); ctx.fill();
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#f8fafc"; ctx.font = "700 18px ui-monospace, Menlo, monospace";
          ctx.fillText(txt, bx + 20, by + 40);
        });
        ctx.fillStyle = "#94a3b8"; ctx.font = "600 16px ui-monospace, Menlo, monospace";
        ctx.fillText("BYTEDANCE COMMERCE · 50+ SUBPAGES", 26, 352);
      });

      /* L1: ACL 2026 Deterministic Logic Gate */
      var logicSlabTex = makeTex(THREE, 512, 384, function (ctx, w, h) {
        ctx.fillStyle = "#061124"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#00f0ff"; ctx.font = "700 20px ui-monospace, Menlo, monospace";
        ctx.fillText("L2 // DETERMINISTIC LOGIC GATE", 26, 48);
        ctx.fillStyle = "rgba(0, 113, 227, 0.42)";
        roundRect(ctx, 26, 92, 460, 122, 16); ctx.fill();
        ctx.strokeStyle = "#00f0ff"; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.font = "700 42px ui-monospace, Menlo, monospace";
        ctx.fillText("AND / OR / NOT", 68, 168);
        ctx.fillStyle = "#38bdf8"; ctx.font = "700 28px ui-monospace, Menlo, monospace";
        ctx.fillText("BLINK NET +16", 26, 274);
        ctx.fillStyle = "#cbd5e1"; ctx.font = "600 19px ui-monospace, Menlo, monospace";
        ctx.fillText("Repaired 61 · Broken 45 · 0 False Edits", 26, 326);
      });

      /* L0: Agent Router & Skill Memory Base Slab */
      var baseSlabTex = makeTex(THREE, 512, 384, function (ctx, w, h) {
        ctx.fillStyle = "#080f20"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 4;
        roundRect(ctx, 10, 10, w - 20, h - 20, 14); ctx.stroke();
        ctx.fillStyle = "#60a5fa"; ctx.font = "700 20px ui-monospace, Menlo, monospace";
        ctx.fillText("L1 // AGENT ROUTER & SKILL MEMORY", 26, 48);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 32px -apple-system, sans-serif";
        ctx.fillText("JoyCode RSI · Auto-Model", 26, 112);
        /* Decorative precision PCB circuit traces */
        ctx.strokeStyle = "rgba(0, 212, 255, 0.55)"; ctx.lineWidth = 2.5;
        for (var k = 0; k < 5; k++) {
          var yy = 160 + k * 34;
          ctx.beginPath(); ctx.moveTo(26, yy); ctx.lineTo(180 + k * 45, yy); ctx.lineTo(220 + k * 45, yy + 14); ctx.lineTo(480, yy + 14); ctx.stroke();
        }
        ctx.fillStyle = "#00e5ff"; ctx.font = "700 20px ui-monospace, Menlo, monospace";
        ctx.fillText("LEXBENCH 4,017  ·  LEX MOLI 25.2k★", 26, 352);
      });

      var stackLayers = [
        makeSlab(THREE, 4.6, 0.24, 3.45, baseSlabTex, 0x2563eb, 0x091124),
        makeSlab(THREE, 4.6, 0.16, 3.45, logicSlabTex, 0x00f0ff, 0x081530),
        makeSlab(THREE, 4.6, 0.16, 3.45, ragSlabTex, 0x38bdf8, 0x09162e),
        makeSlab(THREE, 4.6, 0.16, 3.45, attnTex, 0x2563eb, 0x08142b),
        makeSlab(THREE, 4.6, 0.18, 3.45, tokenTex, 0x00e5ff, 0x0a1a36)
      ];

      /* Raised 3D miniature physical Token Cubes on top of L5 right half */
      var tokGeo = new THREE.BoxGeometry(0.42, 0.28, 0.42);
      for (var tr = 0; tr < 3; tr++) {
        for (var tc = 0; tc < 2; tc++) {
          var hTok = 0.28 + ((tr + tc) % 3) * 0.16;
          var tkMesh = new THREE.Mesh(
            tokGeo,
            new THREE.MeshStandardMaterial({
              color: tc === 0 ? 0x00d4ff : 0x2563eb,
              emissive: tc === 0 ? 0x0088cc : 0x1e40af,
              emissiveIntensity: 0.45,
              metalness: 0.5, roughness: 0.2
            })
          );
          tkMesh.scale.y = hTok / 0.28;
          tkMesh.position.set(0.65 + tc * 0.72, 0.09 + hTok * 0.5, -0.82 + tr * 0.78);
          stackLayers[4].add(tkMesh);
        }
      }

      /* Raised 3D Fact Graph Node Octahedrons on L3 */
      var nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
      var nodeMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
      [[-1.3, -0.7], [0.0, -0.4], [1.2, -0.6], [-0.8, 0.5], [0.8, 0.6]].forEach(function (xy) {
        var nd = new THREE.Mesh(nodeGeo, nodeMat);
        nd.position.set(xy[0], 0.24, xy[1]);
        stackLayers[2].add(nd);
      });

      stackLayers.forEach(function (sl, idx) {
        sl.position.y = (idx - 2) * 0.92;
        stackGroup.add(sl);
      });

      /* 4 vertical glowing corner data pillars + streaming optical pulses */
      var pillarCoords = [[-2.15, -1.58], [2.15, -1.58], [-2.15, 1.58], [2.15, 1.58]];
      var pillars = [], stackPulses = [];
      pillarCoords.forEach(function (pc, idx) {
        var pil = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, 5.2, 8),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
        );
        pil.position.set(pc[0], 0, pc[1]);
        stackGroup.add(pil);
        pillars.push(pil);

        var spk = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.12), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
        spk.position.set(pc[0], 0, pc[1]);
        stackGroup.add(spk);
        stackPulses.push({ mesh: spk, offset: idx * 0.25, dir: idx % 2 === 0 ? 1 : -1 });
      });

      /* =====================================================================
         GROUP 2: 3D AI AGENT DAG & RSI CLOSED-LOOP BUS
         (Act 02: JD JoyCode Skill RSI + Auto-Model Router + LexBench 4,017)
         ===================================================================== */
      var dagGroup = new THREE.Group();
      scene.add(dagGroup);

      /* Central Hero Module: LexBenchServer 4,017 Tasks */
      var lexTex = makeTex(THREE, 768, 480, function (ctx, w, h) {
        ctx.fillStyle = "#060e1f"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#0f1c36"; ctx.fillRect(0, 0, w, 52);
        ["#ef4444", "#f59e0b", "#22c55e"].forEach(function (c, i) {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(28 + i * 24, 26, 7, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#94a3b8"; ctx.font = "600 18px ui-monospace, Menlo, monospace";
        ctx.fillText("lexbench-server · Kestra 10× Scheduler", 118, 32);
        ctx.fillStyle = "#00f0ff"; ctx.font = "600 18px ui-monospace, Menlo, monospace";
        ctx.fillText("BROWSER-AGENT EXECUTION & EVAL", 38, 102);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 56px -apple-system, sans-serif";
        ctx.fillText("4,017 Tasks", 38, 172);
        ctx.fillStyle = "#38bdf8"; ctx.font = "600 22px ui-monospace, Menlo, monospace";
        ctx.fillText("3 Tiers · 98.7% Acc · 32m → 1.8m", 38, 216);
        ["Lex moli 25.2k★", "Agent-TARS", "browser-use", "skyvern"].forEach(function (name, idx) {
          var ax = 38 + (idx % 2) * 352, ay = 266 + Math.floor(idx / 2) * 86;
          ctx.fillStyle = idx === 0 ? "rgba(0, 113, 227, 0.36)" : "rgba(255,255,255,0.06)";
          roundRect(ctx, ax, ay, 332, 66, 12); ctx.fill();
          ctx.strokeStyle = idx === 0 ? "#00f0ff" : "rgba(148,197,255,0.3)"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#f8fafc"; ctx.font = "600 22px ui-monospace, Menlo, monospace";
          ctx.fillText(name, ax + 24, ay + 41);
        });
      });

      var mkNodeTex = function (kicker, title, line1, line2, accentHex) {
        return makeTex(THREE, 460, 260, function (ctx, w, h) {
          ctx.fillStyle = "#07132a"; ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = accentHex; ctx.lineWidth = 3;
          roundRect(ctx, 10, 10, w - 20, h - 20, 14); ctx.stroke();
          ctx.fillStyle = accentHex; ctx.font = "700 18px ui-monospace, Menlo, monospace";
          ctx.fillText(kicker, 28, 52);
          ctx.fillStyle = "#ffffff"; ctx.font = "700 32px -apple-system, sans-serif";
          ctx.fillText(title, 28, 106);
          ctx.fillStyle = "#cbd5e1"; ctx.font = "500 20px ui-monospace, Menlo, monospace";
          ctx.fillText(line1, 28, 168);
          ctx.fillText(line2, 28, 206);
        });
      };

      var nodeExec = makeMonitor(THREE, 3.8, 2.38, lexTex, 0x00f0ff);
      nodeExec.position.set(0, 0.25, 0.5);
      var nodePlan = makeMonitor(THREE, 2.35, 1.32, mkNodeTex("01 // AGENT NODE", "Planner", "Task Decomposition", "Multi-Step Search", "#38bdf8"), 0x38bdf8);
      nodePlan.position.set(-3.45, 1.85, -1.1);
      nodePlan.rotation.y = 0.26;
      var nodeCrit = makeMonitor(THREE, 2.35, 1.32, mkNodeTex("02 // VERIFIER", "Critic & Eval", "Trajectory Scoring", "98.7% Accuracy", "#00e5ff"), 0x00e5ff);
      nodeCrit.position.set(3.45, 1.85, -1.1);
      nodeCrit.rotation.y = -0.26;
      var nodeRsi = makeMonitor(THREE, 2.45, 1.38, mkNodeTex("03 // JD JOYCODE", "Skill Patch (RSI)", "Trajectory → Patch", "Self-Evolution Loop", "#00d4ff"), 0x00d4ff);
      nodeRsi.position.set(-3.35, -1.65, -0.8);
      nodeRsi.rotation.y = 0.26;
      var nodeAuto = makeMonitor(THREE, 2.45, 1.38, mkNodeTex("04 // JD JOYCODE", "Auto-Model Router", "Decision Policy", "Training Pipeline", "#2563eb"), 0x2563eb);
      nodeAuto.position.set(3.35, -1.65, -0.8);
      nodeAuto.rotation.y = -0.26;
      dagGroup.add(nodeExec, nodePlan, nodeCrit, nodeRsi, nodeAuto);

      /* Outer Closed-Loop Bus Tube (strictly behind & around monitor edges — zero text overlap!) */
      var dagLoop = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.45, 1.85, -1.65),
        new THREE.Vector3(0.0, 2.45, -1.9),
        new THREE.Vector3(3.45, 1.85, -1.65),
        new THREE.Vector3(4.55, 0.1, -1.45),
        new THREE.Vector3(3.35, -1.65, -1.35),
        new THREE.Vector3(0.0, -2.05, -1.2),
        new THREE.Vector3(-3.35, -1.65, -1.35),
        new THREE.Vector3(-4.55, 0.1, -1.45)
      ], true);
      var dagTube = new THREE.Mesh(
        new THREE.TubeGeometry(dagLoop, 120, 0.048, 8, true),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.78 })
      );
      dagGroup.add(dagTube);

      var dagPackets = [];
      for (var dp = 0; dp < 8; dp++) {
        var dm = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
        dagGroup.add(dm);
        dagPackets.push({ mesh: dm, offset: dp / 8 });
      }

      /* =====================================================================
         GROUP 3: CONTAINED 3D SPATIAL OCCUPANCY DIORAMA (Act 03: Momenta GTP)
         ===================================================================== */
      var occGroup = new THREE.Group();
      scene.add(occGroup);

      /* Beveled contained matte obsidian architectural plinth slab */
      var plinth = new THREE.Mesh(
        new THREE.BoxGeometry(9.6, 0.24, 9.6),
        new THREE.MeshStandardMaterial({ color: 0x091122, metalness: 0.2, roughness: 0.72 })
      );
      plinth.position.y = -0.12;
      var plinthEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(9.62, 0.26, 9.62)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
      );
      plinthEdge.position.y = -0.12;
      occGroup.add(plinth, plinthEdge);

      /* Contained road markings */
      var laneMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.5 });
      [-1.4, 1.4].forEach(function (lx) {
        var ln = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 9.0), laneMat);
        ln.rotation.x = -Math.PI * 0.5;
        ln.position.set(lx, 0.015, 0);
        occGroup.add(ln);
      });

      /* Sleek Autonomous Test Car + Spinning LiDAR */
      var ego = new THREE.Group();
      var chassis = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.46, 3.3), new THREE.MeshStandardMaterial({ color: 0x111c33, metalness: 0.8, roughness: 0.2 }));
      chassis.position.y = 0.44;
      var cabGeo = new THREE.CylinderGeometry(0.55, 0.82, 0.46, 4);
      cabGeo.rotateY(Math.PI * 0.25);
      cabGeo.scale(1.1, 1, 1.65);
      var cab = new THREE.Mesh(cabGeo, new THREE.MeshStandardMaterial({ color: 0x0b3a82, emissive: 0x0071e3, emissiveIntensity: 0.4, metalness: 0.9, roughness: 0.12 }));
      cab.position.set(0, 0.88, 0.14);
      var lidar = new THREE.Group();
      lidar.position.set(0, 1.24, 0.1);
      lidar.add(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.18, 16), new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x00f0ff, emissiveIntensity: 0.8 })));
      var scan = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.4, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
      scan.rotation.x = Math.PI * 0.5; scan.position.z = -2.2;
      lidar.add(scan);
      ego.add(chassis, cab, lidar);
      occGroup.add(ego);

      /* 3 Solid surrounding vehicles + 3D detection bboxes */
      [[-2.7, -2.1], [2.7, -1.2], [2.7, 2.3]].forEach(function (xz) {
        var box = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.82, 2.6), new THREE.MeshStandardMaterial({ color: 0x16294f, metalness: 0.6, roughness: 0.3 }));
        box.position.set(xz[0], 0.42, xz[1]);
        var wf = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.52, 1.0, 2.85)), new THREE.LineBasicMaterial({ color: 0x00e5ff }));
        wf.position.set(xz[0], 0.5, xz[1]);
        occGroup.add(box, wf);
      });

      /* Dense curb occupancy voxels + Hilbert SFC ribbon */
      var vCount = 40;
      var vInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.55, 0.5, 0.55), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.35, roughness: 0.25 }), vCount);
      var vCols = [new THREE.Color(0x0052d9), new THREE.Color(0x1a73ff), new THREE.Color(0x00d4ff)];
      var dObj = new THREE.Object3D();
      var sfcPts = [];
      for (var vi = 0; vi < vCount; vi++) {
        var sd = vi < 20 ? -1 : 1, loc = vi % 20, rw = Math.floor(loc / 2), cl = loc % 2;
        var vx = sd * (3.7 + cl * 0.68), vz = (rw - 4.5) * 0.86, vh = 0.55 + ((vi * 3) % 4) * 0.42;
        dObj.position.set(vx, vh * 0.25, vz);
        dObj.scale.set(1, vh, 1);
        dObj.updateMatrix();
        vInst.setMatrixAt(vi, dObj.matrix);
        vInst.setColorAt(vi, vCols[vi % vCols.length]);
        if (sd === -1 && loc < 12) sfcPts.push(new THREE.Vector3(vx, vh * 0.56 + 0.14, vz));
      }
      if (vInst.instanceColor) vInst.instanceColor.needsUpdate = true;
      occGroup.add(vInst);
      occGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sfcPts), 48, 0.045, 6, false), new THREE.MeshBasicMaterial({ color: 0x00f0ff })));

      /* ========== 3D-PROJECTED CALLOUT PINS (ACT 01 / 02 / 03 ONLY!) ========== */
      var pinDefs = [
        { group: stackGroup, local: new THREE.Vector3(2.4, 3.05, 0), text: "L5 // VISION + TEXT TOKENS", act: 0, cls: "" },
        { group: stackGroup, local: new THREE.Vector3(2.4, 1.5, 0), text: "L4 // CROSS-MODAL ATTENTION", act: 0, cls: "amber" },
        { group: stackGroup, local: new THREE.Vector3(2.4, 0.0, 0), text: "L3 // RAG 1024-D + BM25", act: 0, cls: "" },
        { group: stackGroup, local: new THREE.Vector3(2.4, -1.5, 0), text: "L2 // ACL AND · OR · NOT", act: 0, cls: "amber" },
        { group: occGroup, local: new THREE.Vector3(0, 1.75, 0.1), text: "STCOcc // 10-FRAME EGO", act: 2, cls: "" },
        { group: occGroup, local: new THREE.Vector3(2.7, 1.45, -1.2), text: "3D BBOX // 25-CLASS GT", act: 2, cls: "amber" }
      ];
      var pinEls = pinDefs.map(function (pd) {
        var el = d.createElement("span");
        el.className = "w-pin" + (pd.cls ? " " + pd.cls : "");
        el.textContent = pd.text;
        if (labelsRoot) labelsRoot.appendChild(el);
        return el;
      });
      var projVec = new THREE.Vector3();

      var resize = function () {
        var w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
        renderer.setSize(w, h, false);
        camera.fov = w < 720 ? 54 : 42;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      addEventListener("resize", resize);

      worldApi = {
        setTheme: function (light) {
          isLight = light;
          fogColor.setHex(light ? 0xf3f6fb : 0x03060d);
          scene.fog.color.copy(fogColor);
          bgGridUniforms.uLight.value = light ? 1.0 : 0.0;
          bgGridMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
          bgGridMat.needsUpdate = true;
          dMat.color.setHex(light ? 0x0284c7 : 0x38bdf8);
          dMat.opacity = light ? 0.22 : 0.42;
          sun.intensity = light ? 1.45 : 1.8;
        }
      };

      var camCur = { x: 6.8, y: 3.8, z: 9.8, lx: window.innerWidth >= 980 ? -2.6 : 0, ly: 0.0, gap: 0.92 };
      var firstFrame = true;
      var lerp = function (a, b, t) { return a + (b - a) * t; };
      var smooth = function (t) { return t * t * (3 - 2 * t); };

      var render = function (ms) {
        var t = ms * 0.001;
        state.smx += (state.mx - state.smx) * 0.06;
        state.smy += (state.my - state.smy) * 0.06;

        var pp = state.pageProg;
        var sp = Math.max(0, Math.min(1, state.storyProg));
        var heroZone = pp < 0.095;
        var storyZone = state.inStory > 0.5;
        var activeStage = storyZone ? state.act : (heroZone ? -1 : 3);
        var contentDim = pp > 0.34 ? lerp(1.0, isLight ? 0.28 : 0.38, smooth(Math.min(1, (pp - 0.34) / 0.16))) : 1.0;

        bgGridUniforms.uTime.value = reduced ? 1.4 : t;
        bgGridUniforms.uDim.value = contentDim;

        var blend = (firstFrame || reduced) ? 1.0 : 0.08;

        /* Explode gap widens smoothly from compact Hero tower (0.86) to Act 01 exploded stack (1.42) */
        var targetGap = (activeStage === 0) ? lerp(1.18, 1.48, Math.min(1, sp / 0.34)) : 0.86;
        camCur.gap = lerp(camCur.gap, targetGap, blend);
        stackLayers.forEach(function (sl, idx) {
          var bob = reduced ? 0 : Math.sin(t * 1.2 + idx * 0.55) * 0.035;
          sl.position.y = (idx - 2) * camCur.gap + bob;
        });
        var pilScaleY = (camCur.gap * 4 + 0.6) / 5.2;
        pillars.forEach(function (p) { p.scale.y = pilScaleY; });

        if (!reduced) {
          stackPulses.forEach(function (pk) {
            var u = ((t * 0.42 + pk.offset) % 1) * 2 - 1;
            pk.mesh.position.y = u * camCur.gap * 2.0 * pk.dir;
          });
          dagPackets.forEach(function (dp) {
            dagLoop.getPointAt((t * 0.16 + dp.offset) % 1, dp.mesh.position);
            dp.mesh.rotation.y = t * 2.4;
          });
          lidar.rotation.y = t * 1.5;
          bgDust.rotation.y = t * 0.014;
          if (activeStage === -1) {
            stackGroup.rotation.y = -0.35 + Math.sin(t * 0.25) * 0.16;
          } else if (activeStage === 0) {
            stackGroup.rotation.y = lerp(-0.28, 0.26, Math.min(1, sp / 0.34));
          } else if (activeStage === 2) {
            occGroup.rotation.y = -0.45 + Math.sin(t * 0.22) * 0.2;
          }
        }

        /* Show active construct cleanly (Reading bg keeps subtle calm stack far away, zero cars!) */
        var tStack = (activeStage === -1 || activeStage === 0) ? 1.0 : (activeStage === 3 ? 0.52 : 0.01);
        var tDag = activeStage === 1 ? 1.0 : 0.01;
        var tOcc = activeStage === 2 ? 1.0 : 0.01;

        stackGroup.scale.setScalar(lerp(stackGroup.scale.x, tStack, blend));
        stackGroup.visible = stackGroup.scale.x > 0.03;
        dagGroup.scale.setScalar(lerp(dagGroup.scale.x, tDag, blend));
        dagGroup.visible = dagGroup.scale.x > 0.03;
        occGroup.scale.setScalar(lerp(occGroup.scale.x, tOcc, blend));
        occGroup.visible = occGroup.scale.x > 0.03;

        /* Camera choreography */
        var wideDesk = window.innerWidth >= 980;
        var tx, ty, tz, tlx, tly;

        if (activeStage === -1) {
          /* Hero: majestic 5-layer Multimodal LLM Stack centered on RIGHT half */
          tx = 5.4; ty = 3.2; tz = wideDesk ? 9.6 : 12.6;
          tlx = wideDesk ? -2.35 : 0; tly = 0.05;
        } else if (activeStage === 0) {
          /* Act 01: Exploded stack eye-level inspection */
          var p0 = Math.min(1, sp / 0.34);
          tx = lerp(5.8, 3.8, p0); ty = lerp(2.8, 1.4, p0); tz = lerp(11.6, 12.2, p0);
          tlx = wideDesk ? -2.95 : 0; tly = 0.05;
        } else if (activeStage === 1) {
          /* Act 02: AI Agent DAG & RSI Closed-Loop Bus */
          var p1 = Math.max(0, Math.min(1, (sp - 0.34) / 0.35));
          tx = lerp(1.6, -1.2, p1); ty = lerp(1.4, 0.9, p1); tz = lerp(13.6, 12.8, p1);
          tlx = wideDesk ? -2.85 : 0; tly = 0.1;
        } else if (activeStage === 2) {
          /* Act 03: Contained 3D Spatial Occupancy Diorama */
          var p2 = Math.max(0, Math.min(1, (sp - 0.69) / 0.31));
          tx = lerp(9.2, 6.8, p2); ty = lerp(5.4, 4.4, p2); tz = lerp(11.8, 10.6, p2);
          tlx = wideDesk ? -3.1 : 0; tly = 0.25;
        } else {
          /* Reading cockpit: calm distant receding compute stack silhouette */
          var orb = pp * Math.PI * 0.9;
          tx = Math.sin(orb) * 14.5; ty = 5.4; tz = Math.cos(orb) * 14.5;
          tlx = 0; tly = 0.0;
        }

        camCur.x += (tx - camCur.x) * blend;
        camCur.y += (ty - camCur.y) * blend;
        camCur.z += (tz - camCur.z) * blend;
        camCur.lx += (tlx - camCur.lx) * blend;
        camCur.ly += (tly - camCur.ly) * blend;
        firstFrame = false;

        camera.position.set(camCur.x + state.smx * 1.1, camCur.y - state.smy * 0.6, camCur.z);
        camera.lookAt(camCur.lx, camCur.ly, 0);
        renderer.render(scene, camera);

        /* Project clean 3D callout pins ONLY inside #spatial-story on right half */
        var vw = window.innerWidth, vh = window.innerHeight;
        var showPins = wideDesk && storyZone;
        for (var k = 0; k < pinDefs.length; k++) {
          var pd = pinDefs[k], el = pinEls[k];
          if (!el) continue;
          if (!showPins || pd.act !== activeStage || pd.group.scale.x < 0.72) {
            el.style.opacity = "0"; continue;
          }
          projVec.copy(pd.local).applyMatrix4(pd.group.matrixWorld).project(camera);
          if (projVec.z > 1) { el.style.opacity = "0"; continue; }
          var sx = (projVec.x * 0.5 + 0.5) * vw;
          var sy = (-projVec.y * 0.5 + 0.5) * vh;
          el.style.transform = "translate3d(" + (sx - 40).toFixed(1) + "px," + (sy - 14).toFixed(1) + "px,0)";
          el.style.opacity = (sx > vw * 0.42 && sx < vw - 165 && sy > 76 && sy < vh - 56) ? "1" : "0";
        }
      };

      render(0);
      if (!reduced) {
        var loop = function (ms) { render(ms); requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    } catch (e) {
      /* Graceful fallback */
    }
  }

  addEventListener("spatial-theme-change", function (ev) {
    if (worldApi && ev.detail) worldApi.setTheme(!!ev.detail.light);
  });

  /* ---------- 7. GSAP ScrollTrigger Pinned Narrative + Lenis Smooth Scroll ---------- */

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
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64, duration: .95 }); }
      });
    });
  }

  var pinTrigger = null;
  if (storyEl && !reduced) {
    if (window.innerWidth >= 864) {
      pinTrigger = ScrollTrigger.create({
        trigger: ".story-section",
        pin: ".story-pin",
        start: "top top",
        end: "+=2000",
        scrub: 0.75,
        refreshPriority: 10,
        onToggle: function (self) { state.inStory = self.isActive ? 1 : 0; },
        onUpdate: function (self) {
          state.inStory = 1;
          state.storyProg = self.progress;
          setAct(self.progress < 0.34 ? 0 : (self.progress < 0.69 ? 1 : 2));
        }
      });
    } else {
      ScrollTrigger.create({
        trigger: ".story-section",
        start: "top 80%",
        end: "bottom 20%",
        onToggle: function (self) { state.inStory = self.isActive ? 1 : 0; }
      });
    }

    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-goto"), 10) || 0;
        var p = idx === 0 ? 0.08 : (idx === 1 ? 0.5 : 0.92);
        if (pinTrigger && window.innerWidth >= 864) {
          var y = pinTrigger.start + (pinTrigger.end - pinTrigger.start) * p;
          if (lenis) lenis.scrollTo(y, { duration: 0.9 });
          else window.scrollTo({ top: y, behavior: "smooth" });
        } else {
          setAct(idx);
          gsap.to(state, { storyProg: p, duration: 0.85, ease: "power2.inOut" });
        }
      });
    });
  }

  var navLinks = $(".hud-nav a");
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

  $(".sw").forEach(function (r) { r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 60); }); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
