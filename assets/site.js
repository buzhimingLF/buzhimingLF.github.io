/* Haijun Huang — Domain-Authentic 3D Digital Twin Universe
   Group A: Momenta GTP Ego-Vehicle + 3D LiDAR + BBoxes + STCOcc 10-Frame + Hilbert SFC
   Group B: CGI 2025 Real Photo -> ByteDance Hybrid RAG Graph -> ACL 2026 Logic Gate
   Group C: JD JoyCode RSI + Auto-Model Router + LexBenchServer (4,017) + Lex moli (25.2k★) */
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

  /* ---------- 4. Global Scroll State & Telemetry ---------- */

  var progBar = d.getElementById("scroll-prog");
  var camCoordEl = d.getElementById("hud-cam-coords");
  var modeTagEl = d.getElementById("hud-mode-tag");
  var storyPctEl = d.getElementById("story-pct");
  var storyLabelEl = d.getElementById("story-stage-label");
  var storyEl = d.getElementById("spatial-story");
  var beats = $(".story-beat", storyEl);
  var tabs = $(".story-tab", storyEl);
  var labelsRoot = d.getElementById("world-labels");

  var state = {
    pageProg: 0,
    storyProg: 0,
    inStory: 0,
    act: 0,
    mx: 0,
    my: 0,
    smx: 0,
    smy: 0
  };

  var stageLabels = [
    "MOMENTA // EGO_OCCUPANCY_CORRIDOR",
    "ACL + BYTEDANCE // VISION_TO_LOGIC",
    "JOYCODE + LEXBENCH // AGENT_RSI_LOOP"
  ];
  var modeTags = ["PERCEPTION_LIVE", "OCC_STCOcc_10F", "FACT_GRAPH_RAG", "AGENT_RSI_LOOP"];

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

  /* ---------- 5. HiDPI Procedural CanvasTexture Helper ---------- */

  function makeHudTexture(w, h, drawFn) {
    var c = d.createElement("canvas");
    c.width = w; c.height = h;
    var ctx = c.getContext("2d");
    drawFn(ctx, w, h);
    var tex = new window.THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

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

  function makeMonitorPanel(THREE, w3, h3, tex, borderHex) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(
      new THREE.BoxGeometry(w3 + 0.14, h3 + 0.14, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0b1222, metalness: 0.72, roughness: 0.25 })
    );
    var screen = new THREE.Mesh(
      new THREE.PlaneGeometry(w3, h3),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
    );
    screen.position.z = 0.048;
    var edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w3 + 0.16, h3 + 0.16, 0.09)),
      new THREE.LineBasicMaterial({ color: borderHex || 0x38bdf8, transparent: true, opacity: 0.72 })
    );
    g.add(body, screen, edges);
    return g;
  }

  /* ---------- 6. Domain-Authentic Three.js 3D Digital Twin ---------- */

  var canvas = d.getElementById("world3d");
  var worldApi = null;

  if (canvas && window.THREE) {
    try {
      var THREE = window.THREE;
      var renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (THREE.ACESFilmicToneMapping) {
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
      }

      var scene = new THREE.Scene();
      var fogColor = new THREE.Color(isLight ? 0xf3f6fb : 0x03060d);
      scene.fog = new THREE.FogExp2(fogColor, 0.022);

      var camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 140);
      camera.position.set(8.5, 4.4, 10.5);

      /* Lighting */
      scene.add(new THREE.AmbientLight(0xb6d4ff, isLight ? 0.95 : 0.58));
      var sun = new THREE.DirectionalLight(0xe0f2fe, isLight ? 1.35 : 1.75);
      sun.position.set(10, 18, 12);
      scene.add(sun);
      var rim = new THREE.DirectionalLight(0x0071e3, 2.2);
      rim.position.set(-12, 6, -10);
      scene.add(rim);
      var accentPt = new THREE.PointLight(0x00e5ff, 2.4, 30);
      accentPt.position.set(0, 3.5, 2);
      scene.add(accentPt);

      /* Subtle sparse depth LiDAR points */
      var PCOUNT = 460;
      var pPos = new Float32Array(PCOUNT * 3);
      for (var pi = 0; pi < PCOUNT; pi++) {
        var r = 6 + Math.random() * 26;
        var a = Math.random() * Math.PI * 2;
        pPos[pi * 3] = Math.cos(a) * r;
        pPos[pi * 3 + 1] = -2.2 + Math.random() * 14;
        pPos[pi * 3 + 2] = Math.sin(a) * r;
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      var pMat = new THREE.PointsMaterial({ color: isLight ? 0x0284c7 : 0x38bdf8, size: 0.09, transparent: true, opacity: isLight ? 0.25 : 0.48 });
      var bgPoints = new THREE.Points(pGeo, pMat);
      scene.add(bgPoints);

      /* ========== GROUP A: MOMENTA GTP AUTONOMOUS DRIVING & 3D OCCUPANCY ========== */
      var occGroup = new THREE.Group();
      scene.add(occGroup);

      /* Pulsing LiDAR HD Road Plane (GLSL ShaderMaterial — WebGL1-safe!) */
      var roadUniforms = {
        uTime: { value: 0 },
        uDim: { value: 1.0 },
        uLight: { value: isLight ? 1.0 : 0.0 }
      };
      var roadMat = new THREE.ShaderMaterial({
        uniforms: roadUniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        vertexShader: [
          "varying vec3 vW;",
          "void main(){",
          "  vec4 wp = modelMatrix * vec4(position, 1.0);",
          "  vW = wp.xyz;",
          "  gl_Position = projectionMatrix * viewMatrix * wp;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform float uTime;",
          "uniform float uDim;",
          "uniform float uLight;",
          "varying vec3 vW;",
          "void main(){",
          "  float r = length(vW.xz);",
          "  vec2 gv = abs(fract(vW.xz * 0.5 - 0.5) - 0.5);",
          "  float grid = max(smoothstep(0.035, 0.0, gv.x), smoothstep(0.035, 0.0, gv.y));",
          "  float scanR = mod(uTime * 5.8, 22.0);",
          "  float pulse = smoothstep(1.3, 0.0, abs(r - scanR));",
          "  float fade = smoothstep(26.0, 4.0, r);",
          "  /* Crisp 3-lane highway markings along Z axis */",
          "  float laneDash = step(0.42, fract((vW.z + uTime * 2.2) * 0.25));",
          "  float laneLine = (smoothstep(0.08, 0.0, abs(abs(vW.x) - 1.75)) * laneDash + smoothstep(0.09, 0.0, abs(abs(vW.x) - 5.2)));",
          "  vec3 col = mix(vec3(0.04, 0.34, 0.85), vec3(0.0, 0.90, 1.0), clamp(pulse + laneLine * 0.7, 0.0, 1.0));",
          "  float a = (grid * 0.26 + pulse * 0.72 + laneLine * 0.55) * fade * uDim;",
          "  a = mix(a, a * 0.42, uLight);",
          "  if (a < 0.01) discard;",
          "  gl_FragColor = vec4(col, a);",
          "}"
        ].join("\n")
      });
      var roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(54, 54, 1, 1), roadMat);
      roadMesh.rotation.x = -Math.PI * 0.5;
      roadMesh.position.y = -0.02;
      occGroup.add(roadMesh);

      /* Sculpted 3D Ego Vehicle + Spinning Roof LiDAR Rig */
      var egoCar = new THREE.Group();
      var chassisMat = new THREE.MeshStandardMaterial({ color: 0x101829, metalness: 0.78, roughness: 0.22 });
      var glassMat = new THREE.MeshStandardMaterial({ color: 0x0b3a82, emissive: 0x0071e3, emissiveIntensity: 0.32, metalness: 0.9, roughness: 0.1, transparent: true, opacity: 0.86 });
      var baseBody = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.58, 4.15), chassisMat);
      baseBody.position.y = 0.56;
      var cabinGeo = new THREE.CylinderGeometry(0.68, 0.98, 0.56, 4);
      cabinGeo.rotateY(Math.PI * 0.25);
      cabinGeo.scale(1.12, 1.0, 1.72);
      var cabin = new THREE.Mesh(cabinGeo, glassMat);
      cabin.position.set(0, 1.06, 0.16);
      var cabinEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(cabinGeo),
        new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.65 })
      );
      cabinEdge.position.set(0, 1.06, 0.16);
      var bodyEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.8, 0.6, 4.18)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
      );
      bodyEdge.position.y = 0.56;
      var headLight = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
      headLight.position.set(0, 0.58, -2.09);
      var tailLight = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
      tailLight.position.set(0, 0.58, 2.09);

      var wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 16);
      wheelGeo.rotateZ(Math.PI * 0.5);
      var wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
      [[-0.86, 0.32, -1.25], [0.86, 0.32, -1.25], [-0.86, 0.32, 1.25], [0.86, 0.32, 1.25]].forEach(function (wp) {
        var wh = new THREE.Mesh(wheelGeo, wheelMat);
        wh.position.set(wp[0], wp[1], wp[2]);
        egoCar.add(wh);
      });

      /* Spinning LiDAR dome & translucent sweep sector */
      var lidarRig = new THREE.Group();
      lidarRig.position.set(0, 1.48, 0.12);
      var lidarPuck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.25, 0.22, 20),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x00e5ff, emissiveIntensity: 0.65, metalness: 0.8, roughness: 0.2 })
      );
      var sweepCone = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, 7.6, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })
      );
      sweepCone.rotation.x = Math.PI * 0.5;
      sweepCone.position.z = -3.8;
      lidarRig.add(lidarPuck, sweepCone);
      egoCar.add(baseBody, cabin, cabinEdge, bodyEdge, headLight, tailLight, lidarRig);
      occGroup.add(egoCar);

      /* STCOcc 10-Frame Temporal Trajectory Frames (T-9 ... T-0) */
      var trailGroup = new THREE.Group();
      for (var tf = 1; tf <= 9; tf++) {
        var ghost = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1.62, 0.9, 3.6)),
          new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: Math.max(0.06, 0.38 - tf * 0.036) })
        );
        ghost.position.set(Math.sin(tf * 0.22) * 0.18, 0.55, tf * 1.45);
        trailGroup.add(ghost);
      }
      occGroup.add(trailGroup);

      /* Detected Traffic Vehicles with crisp 3D Wireframe Bounding Boxes (25-Class GT) */
      var detVehicles = [
        { x: -3.45, z: -5.6, w: 1.75, h: 1.45, l: 4.1, c: 0x00e5ff },
        { x: 3.45, z: -2.2, w: 1.82, h: 1.52, l: 4.3, c: 0x2563eb },
        { x: 3.45, z: -9.8, w: 1.95, h: 2.15, l: 5.4, c: 0x38bdf8 },
        { x: -3.45, z: 3.2, w: 1.72, h: 1.4, l: 3.9, c: 0x3b82f6 },
        { x: 0.0, z: -11.4, w: 1.78, h: 1.42, l: 4.0, c: 0x00f0ff }
      ];
      var detMeshes = [];
      detVehicles.forEach(function (v) {
        var dg = new THREE.Group();
        var inner = new THREE.Mesh(
          new THREE.BoxGeometry(v.w * 0.88, v.h * 0.72, v.l * 0.88),
          new THREE.MeshStandardMaterial({ color: 0x0f1c36, metalness: 0.65, roughness: 0.28, transparent: true, opacity: 0.82 })
        );
        inner.position.y = v.h * 0.38;
        var bbox = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(v.w, v.h, v.l)),
          new THREE.LineBasicMaterial({ color: v.c, transparent: true, opacity: 0.92 })
        );
        bbox.position.y = v.h * 0.5;
        dg.add(inner, bbox);
        dg.position.set(v.x, 0, v.z);
        dg.userData.baseZ = v.z;
        occGroup.add(dg);
        detMeshes.push(dg);
      });

      /* Low-profile Curb Semantic Occupancy Voxels (sparse, authentic BEV/Occ) */
      var VCOUNT = 64;
      var vMesh = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.68, 0.55, 0.68),
        new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.35, roughness: 0.28, transparent: true, opacity: 0.82 }),
        VCOUNT
      );
      var occColors = [new THREE.Color(0x0052d9), new THREE.Color(0x1a73ff), new THREE.Color(0x00d4ff), new THREE.Color(0x475569)];
      var dummy = new THREE.Object3D();
      var sfcPts = [];
      for (var vi = 0; vi < VCOUNT; vi++) {
        var side = vi < 32 ? -1 : 1;
        var local = vi % 32;
        var row = Math.floor(local / 2);
        var col = local % 2;
        var vx = side * (6.2 + col * 0.95);
        var vz = (row - 7.5) * 1.15;
        var vh = 0.55 + ((vi * 5) % 4) * 0.52;
        dummy.position.set(vx, vh * 0.28, vz);
        dummy.scale.set(1, vh, 1);
        dummy.updateMatrix();
        vMesh.setMatrixAt(vi, dummy.matrix);
        vMesh.setColorAt(vi, occColors[vi % occColors.length]);
        if (side === -1 && local < 16) {
          sfcPts.push(new THREE.Vector3(vx + (local % 2 ? 0.5 : -0.5), vh * 0.6 + 0.15, vz));
        }
      }
      if (vMesh.instanceColor) vMesh.instanceColor.needsUpdate = true;
      occGroup.add(vMesh);

      /* Hilbert / Z-Order Space-Filling Curve Path Ribbon */
      var sfcCurve = new THREE.CatmullRomCurve3(sfcPts);
      var sfcRibbon = new THREE.Mesh(
        new THREE.TubeGeometry(sfcCurve, 64, 0.055, 6, false),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.92 })
      );
      occGroup.add(sfcRibbon);

      /* ========== GROUP B: CGI 2025 -> BYTEDANCE RAG -> ACL 2026 PIPELINE ========== */
      var mmGroup = new THREE.Group();
      scene.add(mmGroup);

      /* Layer 1: Real photo texture (shuttlecock.jpg) with detection bounding box overlay */
      var imgCanvas = d.createElement("canvas");
      imgCanvas.width = 640; imgCanvas.height = 420;
      var ictx = imgCanvas.getContext("2d");
      var drawVisionOverlay = function (imgEl) {
        ictx.fillStyle = "#081226";
        ictx.fillRect(0, 0, 640, 420);
        if (imgEl) {
          ictx.drawImage(imgEl, 0, 0, 640, 420);
        }
        ictx.fillStyle = "rgba(4, 9, 20, 0.72)";
        ictx.fillRect(0, 0, 640, 42);
        ictx.fillStyle = "#38bdf8";
        ictx.font = "600 18px ui-monospace, Menlo, monospace";
        ictx.fillText("CGI 2025 · VISUAL INPUT FRAME (681 IMGS)", 18, 27);
        /* Crisp detection bounding box on shuttlecock */
        ictx.strokeStyle = "#00f0ff";
        ictx.lineWidth = 3;
        ictx.strokeRect(218, 92, 165, 160);
        ictx.fillStyle = "#0071e3";
        ictx.fillRect(218, 64, 210, 28);
        ictx.fillStyle = "#ffffff";
        ictx.font = "600 15px ui-monospace, Menlo, monospace";
        ictx.fillText("SHUTTLECOCK +6.0 mAP", 226, 83);
      };
      drawVisionOverlay(null);
      var imgTex = new THREE.CanvasTexture(imgCanvas);
      var loaderImg = new Image();
      loaderImg.onload = function () { drawVisionOverlay(loaderImg); imgTex.needsUpdate = true; };
      loaderImg.src = "/assets/img/shuttlecock.jpg";
      var plane1 = makeMonitorPanel(THREE, 4.1, 2.68, imgTex, 0x00d4ff);
      plane1.position.set(-1.3, 0.95, -2.5);
      plane1.rotation.y = -0.18;
      mmGroup.add(plane1);

      /* Layer 2: Structured Fact Extraction & Hybrid RAG 1024-D */
      var ragTex = makeHudTexture(640, 420, function (ctx, w, h) {
        ctx.fillStyle = "#071022";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
        ctx.lineWidth = 2;
        roundRect(ctx, 18, 18, w - 36, h - 36, 14);
        ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.font = "600 18px ui-monospace, Menlo, monospace";
        ctx.fillText("BYTEDANCE RAG · FACT EXTRACTION", 36, 56);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 28px -apple-system, sans-serif";
        ctx.fillText("Object · Attr · Relation Graph", 36, 102);
        var chips = ["1024-D Dense", "BM25 Lexical", "Top-3 Rerank", "Intent Router", "50+ Pages"];
        var cx = 36, cy = 138;
        chips.forEach(function (label, idx) {
          ctx.fillStyle = idx < 2 ? "rgba(0, 113, 227, 0.35)" : "rgba(56, 189, 248, 0.14)";
          roundRect(ctx, cx, cy, 172, 46, 10);
          ctx.fill();
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = "#e0f2fe";
          ctx.font = "600 16px ui-monospace, Menlo, monospace";
          ctx.fillText(label, cx + 18, cy + 29);
          cx += 188;
          if (cx > 440) { cx = 36; cy += 66; }
        });
        ctx.fillStyle = "#94a3b8";
        ctx.font = "500 16px ui-monospace, Menlo, monospace";
        ctx.fillText("EXTRACT  ->  VECTOR + BM25  ->  GROUNDED EVIDENCE", 36, 360);
      });
      var plane2 = makeMonitorPanel(THREE, 4.1, 2.68, ragTex, 0x2563eb);
      plane2.position.set(0.65, 0.1, 0.0);
      plane2.rotation.y = -0.18;
      mmGroup.add(plane2);

      /* Layer 3: ACL 2026 Deterministic Logic Gate */
      var aclTex = makeHudTexture(640, 420, function (ctx, w, h) {
        ctx.fillStyle = "#061124";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "rgba(0, 82, 217, 0.25)";
        roundRect(ctx, 32, 110, 576, 110, 16);
        ctx.fill();
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = "#00e5ff";
        ctx.font = "600 18px ui-monospace, Menlo, monospace";
        ctx.fillText("ACL 2026 · DETERMINISTIC PROGRAM", 36, 56);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 34px ui-monospace, Menlo, monospace";
        ctx.fillText("AND  /  OR  /  NOT", 126, 176);
        ctx.fillStyle = "#38bdf8";
        ctx.font = "700 26px ui-monospace, Menlo, monospace";
        ctx.fillText("BLINK NET +16", 38, 282);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "600 20px ui-monospace, Menlo, monospace";
        ctx.fillText("Repaired 61 · Broken 45", 38, 324);
        ctx.fillStyle = "#38bdf8";
        ctx.fillText("0 False Edits (Dev 50 / Coord 97)", 38, 362);
      });
      var plane3 = makeMonitorPanel(THREE, 4.1, 2.68, aclTex, 0x00f0ff);
      plane3.position.set(2.6, -0.75, 2.5);
      plane3.rotation.y = -0.18;
      mmGroup.add(plane3);

      /* Glowing laser ray connectors shooting cleanly between staggered Planes 1 -> 2 -> 3 */
      var rayPts = [
        -1.3, 0.95, -2.4,  0.65, 0.1, -0.05,
        -2.2, 0.1, -2.4,  -0.3, -0.7, -0.05,
         0.65, 0.1, 0.05,  2.6, -0.75, 2.45,
         1.6, 0.9, 0.05,   3.5, 0.05, 2.45
      ];
      var rayGeo = new THREE.BufferGeometry();
      rayGeo.setAttribute("position", new THREE.Float32BufferAttribute(rayPts, 3));
      var rays = new THREE.LineSegments(rayGeo, new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.78 }));
      mmGroup.add(rays);

      /* ========== GROUP C: JD JOYCODE RSI + LEXBENCHSERVER + LEX MOLI LOOP ========== */
      var rsiGroup = new THREE.Group();
      scene.add(rsiGroup);

      /* Main Hero Browser Frame: LexBenchServer 4,017 Tasks */
      var lexTex = makeHudTexture(768, 480, function (ctx, w, h) {
        ctx.fillStyle = "#060d1c";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#0f1c36";
        ctx.fillRect(0, 0, w, 52);
        ["#ef4444", "#f59e0b", "#22c55e"].forEach(function (c, i) {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(28 + i * 24, 26, 7, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 18px ui-monospace, Menlo, monospace";
        ctx.fillText("lexbench-server · Kestra 10× Scheduler", 118, 32);

        ctx.fillStyle = "#00e5ff";
        ctx.font = "600 18px ui-monospace, Menlo, monospace";
        ctx.fillText("BROWSER-AGENT EVALUATION BENCHMARK", 38, 102);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 58px -apple-system, sans-serif";
        ctx.fillText("4,017 Tasks", 38, 174);
        ctx.fillStyle = "#38bdf8";
        ctx.font = "600 22px ui-monospace, Menlo, monospace";
        ctx.fillText("3 Tiers · 98.7% Acc · 32m → 1.8m", 38, 218);

        var agents = ["Lex moli 25.2k★", "Agent-TARS", "browser-use", "skyvern"];
        agents.forEach(function (name, idx) {
          var ax = 38 + (idx % 2) * 352;
          var ay = 266 + Math.floor(idx / 2) * 86;
          ctx.fillStyle = idx === 0 ? "rgba(0, 113, 227, 0.36)" : "rgba(255, 255, 255, 0.06)";
          roundRect(ctx, ax, ay, 332, 66, 12);
          ctx.fill();
          ctx.strokeStyle = idx === 0 ? "#00f0ff" : "rgba(148, 197, 255, 0.3)";
          ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#f8fafc";
          ctx.font = "600 22px ui-monospace, Menlo, monospace";
          ctx.fillText(name, ax + 24, ay + 41);
        });
      });
      var lexMon = makeMonitorPanel(THREE, 4.3, 2.68, lexTex, 0x00f0ff);
      lexMon.position.set(0.2, 0.4, 0.35);
      rsiGroup.add(lexMon);

      /* Left Companion Monitor: JD JoyCode Skill Self-Evolution (RSI) */
      var rsiTex = makeHudTexture(512, 320, function (ctx, w, h) {
        ctx.fillStyle = "#08142b"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#38bdf8"; ctx.font = "600 16px ui-monospace, Menlo, monospace";
        ctx.fillText("JD.COM · JOYCODE", 28, 46);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 32px -apple-system, sans-serif";
        ctx.fillText("Skill Self-Evolution", 28, 98);
        ctx.fillStyle = "#94a3b8"; ctx.font = "500 18px ui-monospace, Menlo, monospace";
        ctx.fillText("Trajectory  →  Skill Patch", 28, 162);
        ctx.fillText("Verification → RSI Loop", 28, 200);
        ctx.fillStyle = "rgba(0, 212, 255, 0.16)";
        roundRect(ctx, 28, 234, 456, 52, 10); ctx.fill();
        ctx.fillStyle = "#00f0ff"; ctx.font = "700 19px ui-monospace, Menlo, monospace";
        ctx.fillText("RECURSIVE SELF-IMPROVEMENT", 76, 267);
      });
      var rsiMon = makeMonitorPanel(THREE, 2.95, 1.84, rsiTex, 0x2563eb);
      rsiMon.position.set(-3.75, -0.45, -1.1);
      rsiMon.rotation.y = 0.36;
      rsiGroup.add(rsiMon);

      /* Right Companion Monitor: Auto-Model Routing & Training */
      var autoTex = makeHudTexture(512, 320, function (ctx, w, h) {
        ctx.fillStyle = "#08142b"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#00e5ff"; ctx.font = "600 16px ui-monospace, Menlo, monospace";
        ctx.fillText("JD.COM · JOYCODE", 28, 46);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 32px -apple-system, sans-serif";
        ctx.fillText("Auto-Model Router", 28, 98);
        ctx.fillStyle = "#94a3b8"; ctx.font = "500 18px ui-monospace, Menlo, monospace";
        ctx.fillText("Decision Policy Strategy", 28, 162);
        ctx.fillText("Auto-Model Training Pipe", 28, 200);
        ctx.fillStyle = "rgba(37, 99, 235, 0.25)";
        roundRect(ctx, 28, 234, 456, 52, 10); ctx.fill();
        ctx.fillStyle = "#93c5fd"; ctx.font = "700 19px ui-monospace, Menlo, monospace";
        ctx.fillText("ADAPTIVE DISPATCH CORE", 96, 267);
      });
      var autoMon = makeMonitorPanel(THREE, 2.95, 1.84, autoTex, 0x38bdf8);
      autoMon.position.set(4.15, -0.45, -1.1);
      autoMon.rotation.y = -0.36;
      rsiGroup.add(autoMon);

      /* Closed-Loop RSI Feedback Tube routed cleanly OUTSIDE & BEHIND monitors (zero text overlap!) */
      var loopCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.8, -1.65, -1.3),
        new THREE.Vector3(0.2, -1.85, -0.45),
        new THREE.Vector3(4.2, -1.65, -1.3),
        new THREE.Vector3(4.5, 1.05, -1.5),
        new THREE.Vector3(0.2, 2.25, -1.2),
        new THREE.Vector3(-4.1, 1.05, -1.5)
      ], true);
      var loopTube = new THREE.Mesh(
        new THREE.TubeGeometry(loopCurve, 96, 0.045, 8, true),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.7 })
      );
      rsiGroup.add(loopTube);

      var packets = [];
      for (var pk = 0; pk < 6; pk++) {
        var pkt = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.14, 0),
          new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        rsiGroup.add(pkt);
        packets.push({ mesh: pkt, offset: pk / 6 });
      }

      /* ========== 3D-PROJECTED SEMANTIC CALLOUT PINS ========== */
      var pinDefs = [
        { id: "p-ego", group: occGroup, local: new THREE.Vector3(0, 2.05, 0.1), text: "EGO // STCOcc 10-FRAME", act: [0], cls: "" },
        { id: "p-bbox", group: occGroup, local: new THREE.Vector3(3.45, 2.15, -2.2), text: "3D BBOX // 25-CLASS GT", act: [0], cls: "amber" },
        { id: "p-sfc", group: occGroup, local: new THREE.Vector3(-6.2, 1.9, 0.8), text: "SFC // HILBERT · Z-ORDER", act: [0], cls: "" },
        { id: "p-img", group: mmGroup, local: new THREE.Vector3(-1.3, 2.55, -2.5), text: "CGI 2025 // INPUT FRAME", act: [1], cls: "" },
        { id: "p-rag", group: mmGroup, local: new THREE.Vector3(0.65, 1.72, 0.0), text: "BYTEDANCE // 1024-D + BM25", act: [1], cls: "amber" },
        { id: "p-acl", group: mmGroup, local: new THREE.Vector3(2.6, 0.86, 2.5), text: "ACL 2026 // AND · OR · NOT", act: [1], cls: "" },
        { id: "p-lex", group: rsiGroup, local: new THREE.Vector3(0.2, 2.05, 0.35), text: "LEXBENCH // 4,017 TASKS", act: [2], cls: "" },
        { id: "p-rsi", group: rsiGroup, local: new THREE.Vector3(-3.75, 0.82, -1.1), text: "JOYCODE // SKILL RSI", act: [2], cls: "amber" },
        { id: "p-auto", group: rsiGroup, local: new THREE.Vector3(4.15, 0.82, -1.1), text: "AUTO-MODEL // ROUTER", act: [2], cls: "" }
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
        var w = Math.max(1, window.innerWidth);
        var h = Math.max(1, window.innerHeight);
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
          roadUniforms.uLight.value = light ? 1.0 : 0.0;
          roadMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
          roadMat.needsUpdate = true;
          pMat.color.setHex(light ? 0x0284c7 : 0x38bdf8);
          pMat.opacity = light ? 0.25 : 0.48;
          sun.intensity = light ? 1.35 : 1.75;
        }
      };

      var camCur = { x: 8.6, y: 4.5, z: 10.6, lx: window.innerWidth >= 980 ? -2.8 : 0, ly: 0.4 };
      var firstFrame = true;
      var lastHudTick = 0;
      var smooth = function (t) { return t * t * (3 - 2 * t); };
      var lerp = function (a, b, t) { return a + (b - a) * t; };

      var render = function (ms) {
        var t = ms * 0.001;
        state.smx += (state.mx - state.smx) * 0.06;
        state.smy += (state.my - state.smy) * 0.06;

        var pp = state.pageProg;
        var sp = Math.max(0, Math.min(1, state.storyProg));
        var heroZone = pp < 0.095;
        var storyZone = state.inStory > 0.5;
        var activeStage = storyZone ? state.act : (heroZone ? 0 : 3);
        var contentDim = pp > 0.34 ? lerp(1.0, isLight ? 0.32 : 0.42, smooth(Math.min(1, (pp - 0.34) / 0.16))) : 1.0;

        roadUniforms.uTime.value = reduced ? 1.4 : t;
        roadUniforms.uDim.value = contentDim * (activeStage === 1 || activeStage === 2 ? 0.28 : 1.0);

        /* Animate Ego Vehicle LiDAR + Surrounding traffic + RSI packets */
        if (!reduced) {
          lidarRig.rotation.y = t * 1.45;
          detMeshes.forEach(function (dg, idx) {
            dg.position.z = dg.userData.baseZ + Math.sin(t * 0.65 + idx * 1.1) * 0.6;
          });
          packets.forEach(function (pk) {
            var u = (t * 0.18 + pk.offset) % 1;
            loopCurve.getPointAt(u, pk.mesh.position);
            pk.mesh.rotation.y = t * 2.5;
          });
          bgPoints.rotation.y = t * 0.015;
        }

        /* Show active domain construct smoothly */
        var targetOcc = (activeStage === 0 || activeStage === 3) ? 1.0 : 0.01;
        var targetMm = activeStage === 1 ? 1.0 : 0.01;
        var targetRsi = activeStage === 2 ? 1.0 : 0.01;
        var blend = (firstFrame || reduced) ? 1.0 : 0.08;

        occGroup.scale.setScalar(lerp(occGroup.scale.x, targetOcc, blend));
        occGroup.visible = occGroup.scale.x > 0.03;
        mmGroup.scale.setScalar(lerp(mmGroup.scale.x, targetMm, blend));
        mmGroup.visible = mmGroup.scale.x > 0.03;
        rsiGroup.scale.setScalar(lerp(rsiGroup.scale.x, targetRsi, blend));
        rsiGroup.visible = rsiGroup.scale.x > 0.03;

        /* Camera choreography per domain construct */
        var wideDesk = window.innerWidth >= 980;
        var tx, ty, tz, tlx, tly;

        if (activeStage === 0) {
          if (storyZone) {
            var p0 = Math.min(1, sp / 0.34);
            tx = lerp(9.2, 6.6, p0);
            ty = lerp(4.8, 3.4, p0);
            tz = lerp(11.4, 8.6, p0);
            tlx = wideDesk ? -3.1 : 0;
            tly = wideDesk ? 0.4 : -0.35;
          } else {
            tx = 9.0 + Math.sin(t * 0.25) * 0.45;
            ty = 4.6;
            tz = wideDesk ? 12.2 : 14.5;
            tlx = wideDesk ? -4.4 : 0;
            tly = wideDesk ? 0.4 : 0.2;
          }
        } else if (activeStage === 1) {
          var p1 = Math.max(0, Math.min(1, (sp - 0.34) / 0.35));
          tx = lerp(3.4, 0.8, p1);
          ty = lerp(2.2, 1.4, p1);
          tz = lerp(15.8, 14.8, p1);
          tlx = wideDesk ? -2.1 : 0;
          tly = 0.05;
        } else if (activeStage === 2) {
          var p2 = Math.max(0, Math.min(1, (sp - 0.69) / 0.31));
          tx = lerp(1.4, -0.8, p2);
          ty = lerp(2.0, 1.5, p2);
          tz = lerp(16.2, 15.2, p2);
          tlx = wideDesk ? -2.6 : 0;
          tly = 0.0;
        } else {
          /* Calm receding road perspective behind reading cards */
          var orb = pp * Math.PI * 0.9;
          tx = Math.sin(orb) * 14.0;
          ty = 6.2;
          tz = Math.cos(orb) * 14.0;
          tlx = 0; tly = 0.0;
        }

        camCur.x += (tx - camCur.x) * blend;
        camCur.y += (ty - camCur.y) * blend;
        camCur.z += (tz - camCur.z) * blend;
        camCur.lx += (tlx - camCur.lx) * blend;
        camCur.ly += (tly - camCur.ly) * blend;
        firstFrame = false;

        camera.position.set(
          camCur.x + state.smx * 1.15,
          camCur.y - state.smy * 0.65,
          camCur.z
        );
        camera.lookAt(camCur.lx, camCur.ly, 0);

        renderer.render(scene, camera);

        /* Project 3D semantic callout pins cleanly on desktop during Hero + Story */
        var vw = window.innerWidth, vh = window.innerHeight;
        var showPins = wideDesk && (activeStage < 3);
        for (var k = 0; k < pinDefs.length; k++) {
          var pd = pinDefs[k], el = pinEls[k];
          if (!el) continue;
          if (!showPins || pd.act.indexOf(activeStage) === -1 || pd.group.scale.x < 0.72) {
            el.style.opacity = "0";
            continue;
          }
          projVec.copy(pd.local).applyMatrix4(pd.group.matrixWorld).project(camera);
          if (projVec.z > 1) {
            el.style.opacity = "0";
            continue;
          }
          var sx = (projVec.x * 0.5 + 0.5) * vw;
          var sy = (-projVec.y * 0.5 + 0.5) * vh;
          el.style.transform = "translate3d(" + (sx - 40).toFixed(1) + "px," + (sy - 14).toFixed(1) + "px,0)";
          el.style.opacity = (storyZone && sx > vw * 0.42 && sx < vw - 155 && sy > 76 && sy < vh - 56) ? "1" : "0";
        }

        if (ms - lastHudTick > 140) {
          lastHudTick = ms;
          if (camCoordEl) {
            camCoordEl.textContent = "CAM [" + camera.position.x.toFixed(1) + ", " + camera.position.y.toFixed(1) + ", " + camera.position.z.toFixed(1) + "]";
          }
          if (modeTagEl) {
            modeTagEl.textContent = modeTags[activeStage] || modeTags[0];
          }
        }
      };

      render(0);
      if (!reduced) {
        var loop = function (ms) {
          render(ms);
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
      }
    } catch (e) {
      /* Graceful fallback to blueprint CSS grid */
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
          var idx = self.progress < 0.34 ? 0 : (self.progress < 0.69 ? 1 : 2);
          setAct(idx);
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

  $(".sw").forEach(function (r) {
    r.addEventListener("change", function () { setTimeout(ScrollTrigger.refresh, 60); });
  });
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
