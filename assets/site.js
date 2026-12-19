/* Haijun Huang — Spatial Lab V2
   Persistent Full-Viewport Custom-GLSL Three.js Universe + Pinned Scroll-Telling + Lenis */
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
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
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

  /* ---------- 4. Global Scroll Progress & Live Telemetry State ---------- */

  var progBar = d.getElementById("scroll-prog");
  var camCoordEl = d.getElementById("hud-cam-coords");
  var modeTagEl = d.getElementById("hud-mode-tag");
  var storyPctEl = d.getElementById("story-pct");
  var storyLabelEl = d.getElementById("story-stage-label");
  var storyEl = d.getElementById("spatial-story");
  var beats = $(".story-beat", storyEl);
  var tabs = $(".story-tab", storyEl);

  var state = {
    pageProg: 0,
    storyProg: 0,
    storyActive: 0,
    inStory: 0,
    act: 0,
    mx: 0,
    my: 0,
    smx: 0,
    smy: 0
  };

  var stageLabels = [
    "FORMATION // OCCUPANCY_GRID_168",
    "FORMATION // NEURO_SYMBOLIC_LATTICE",
    "FORMATION // RSI_ORBITAL_CORE"
  ];
  var modeTags = ["CORE_SYNC", "OCC_SCAN", "FACT_GRAPH", "RSI_EVOLVE"];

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

  /* ---------- 5. Persistent Custom-GLSL Three.js 3D Universe ---------- */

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
        renderer.toneMappingExposure = 1.18;
      }

      var scene = new THREE.Scene();
      var fogColor = new THREE.Color(isLight ? 0xf3f6fb : 0x03060d);
      scene.fog = new THREE.FogExp2(fogColor, 0.024);

      var camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 140);
      camera.position.set(0, 4.5, 16);

      /* Studio Lighting */
      scene.add(new THREE.AmbientLight(0x93c5fd, isLight ? 0.85 : 0.45));
      var keyLight = new THREE.DirectionalLight(0xe0f2fe, isLight ? 1.4 : 1.9);
      keyLight.position.set(12, 16, 14);
      scene.add(keyLight);
      var rimLight = new THREE.DirectionalLight(0x0071e3, 2.5);
      rimLight.position.set(-14, 6, -12);
      scene.add(rimLight);
      var cyanPt = new THREE.PointLight(0x00e5ff, 3.0, 32);
      cyanPt.position.set(2, 3, 4);
      scene.add(cyanPt);

      var universe = new THREE.Group();
      scene.add(universe);

      /* ---- GLSL 1: Holographic LiDAR Terrain & Pulsing Scan Ring ---- */
      var terrainUniforms = {
        uTime: { value: 0 },
        uDim: { value: 1.0 },
        uLightMode: { value: isLight ? 1.0 : 0.0 },
        uColorA: { value: new THREE.Color(0x0052d9) },
        uColorB: { value: new THREE.Color(0x00e5ff) }
      };
      var terrainMat = new THREE.ShaderMaterial({
        uniforms: terrainUniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        vertexShader: [
          "uniform float uTime;",
          "varying vec3 vPos;",
          "varying float vElev;",
          "void main() {",
          "  vec3 p = position;",
          "  float dist = length(p.xy);",
          "  float wave = sin(p.x * 0.24 + uTime * 0.4) * cos(p.y * 0.24 - uTime * 0.25) * 0.9;",
          "  float bowl = smoothstep(4.0, 26.0, dist) * 1.4;",
          "  p.z += wave + bowl * 0.35;",
          "  vElev = p.z;",
          "  vec4 wp = modelMatrix * vec4(p, 1.0);",
          "  vPos = wp.xyz;",
          "  gl_Position = projectionMatrix * viewMatrix * wp;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform float uTime;",
          "uniform float uDim;",
          "uniform float uLightMode;",
          "uniform vec3 uColorA;",
          "uniform vec3 uColorB;",
          "varying vec3 vPos;",
          "varying float vElev;",
          "void main() {",
          "  float r = length(vPos.xz);",
          "  vec2 gv = abs(fract(vPos.xz * 0.45 - 0.5) - 0.5);",
          "  float gx = smoothstep(0.045, 0.0, gv.x);",
          "  float gz = smoothstep(0.045, 0.0, gv.y);",
          "  float line = max(gx, gz);",
          "  float scanR = mod(uTime * 5.2, 34.0);",
          "  float scan = smoothstep(1.8, 0.0, abs(r - scanR)) * 0.95;",
          "  float fade = smoothstep(34.0, 4.0, r);",
          "  vec3 col = mix(uColorA, uColorB, clamp((vElev + 1.0) * 0.4 + scan, 0.0, 1.0));",
          "  float baseAlpha = (line * 0.42 + scan * 0.72) * fade * uDim;",
          "  float alpha = mix(baseAlpha, baseAlpha * 0.38, uLightMode);",
          "  if (alpha < 0.01) discard;",
          "  gl_FragColor = vec4(col, alpha);",
          "}"
        ].join("\n")
      });
      var terrainGeo = new THREE.PlaneGeometry(72, 72, 68, 68);
      var terrain = new THREE.Mesh(terrainGeo, terrainMat);
      terrain.rotation.x = -Math.PI * 0.5;
      terrain.position.y = -4.2;
      universe.add(terrain);

      /* ---- GLSL 2: Volumetric Fresnel AI Core + Gyroscopic Gimbal Rings ---- */
      var coreAssembly = new THREE.Group();
      universe.add(coreAssembly);

      var fresnelUniforms = {
        uTime: { value: 0 },
        uDim: { value: 1.0 },
        uColor1: { value: new THREE.Color(0x0052d9) },
        uColor2: { value: new THREE.Color(0x00f0ff) }
      };
      var fresnelMat = new THREE.ShaderMaterial({
        uniforms: fresnelUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: [
          "varying vec3 vNorm;",
          "varying vec3 vView;",
          "void main() {",
          "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
          "  vNorm = normalize(normalMatrix * normal);",
          "  vView = normalize(-mv.xyz);",
          "  gl_Position = projectionMatrix * mv;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform float uTime;",
          "uniform float uDim;",
          "uniform vec3 uColor1;",
          "uniform vec3 uColor2;",
          "varying vec3 vNorm;",
          "varying vec3 vView;",
          "void main() {",
          "  float ndv = max(dot(normalize(vNorm), normalize(vView)), 0.0);",
          "  float rim = pow(1.0 - ndv, 2.35);",
          "  float pulse = 0.72 + 0.28 * sin(uTime * 1.9);",
          "  vec3 col = mix(uColor1, uColor2, rim * pulse);",
          "  gl_FragColor = vec4(col, (0.14 + rim * 0.85) * uDim);",
          "}"
        ].join("\n")
      });

      var coreInnerMat = new THREE.MeshStandardMaterial({
        color: isLight ? 0x0a2e7a : 0x051430,
        emissive: isLight ? 0x0052d9 : 0x0077ff,
        emissiveIntensity: isLight ? 0.5 : 0.45,
        metalness: 0.85,
        roughness: 0.16,
        flatShading: true
      });
      var coreInner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.18, 1),
        coreInnerMat
      );
      var coreInnerWire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.24, 1),
        new THREE.MeshBasicMaterial({ color: isLight ? 0x0284c7 : 0x00f0ff, wireframe: true, transparent: true, opacity: 0.72 })
      );
      var coreShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 4), fresnelMat);
      var coreCage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.26, 1),
        new THREE.MeshBasicMaterial({ color: isLight ? 0x0052d9 : 0x38bdf8, wireframe: true, transparent: true, opacity: 0.36 })
      );
      coreAssembly.add(coreInner, coreInnerWire, coreShell, coreCage);

      var mkRing = function (rad, tube, color, op, rx, ry) {
        var r = new THREE.Mesh(
          new THREE.TorusGeometry(rad, tube, 14, 112),
          new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: op })
        );
        r.rotation.set(rx, ry, 0);
        return r;
      };
      var gimbal1 = mkRing(3.05, 0.032, 0x38bdf8, 0.62, Math.PI * 0.36, 0.2);
      var gimbal2 = mkRing(3.85, 0.022, 0x2563eb, 0.5, Math.PI * 0.56, -0.45);
      var gimbal3 = mkRing(4.65, 0.018, 0x7dd3fc, 0.34, Math.PI * 0.22, Math.PI * 0.34);
      coreAssembly.add(gimbal1, gimbal2, gimbal3);

      /* Orbiting satellite beacons on the gimbals */
      var satGeo = new THREE.OctahedronGeometry(0.16, 0);
      var satMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
      for (var s = 0; s < 4; s++) {
        var sat = new THREE.Mesh(satGeo, satMat);
        var sa = (s / 4) * Math.PI * 2;
        sat.position.set(Math.cos(sa) * 3.05, Math.sin(sa) * 3.05, 0);
        gimbal1.add(sat);
      }

      /* ---- GLSL 3: Optical LiDAR Depth Point-Cloud Field ---- */
      var PCOUNT = 820;
      var pPositions = new Float32Array(PCOUNT * 3);
      var pSizes = new Float32Array(PCOUNT);
      for (var pi = 0; pi < PCOUNT; pi++) {
        var pr = 4.5 + Math.random() * 26;
        var pa = Math.random() * Math.PI * 2;
        pPositions[pi * 3] = Math.cos(pa) * pr;
        pPositions[pi * 3 + 1] = (Math.random() - 0.38) * 18;
        pPositions[pi * 3 + 2] = Math.sin(pa) * pr;
        pSizes[pi] = 1.6 + Math.random() * 2.8;
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
      pGeo.setAttribute("aSize", new THREE.BufferAttribute(pSizes, 1));
      var pointUniforms = { uTime: { value: 0 }, uDim: { value: 1.0 } };
      var pMat = new THREE.ShaderMaterial({
        uniforms: pointUniforms,
        transparent: true,
        depthWrite: false,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        vertexShader: [
          "attribute float aSize;",
          "uniform float uTime;",
          "varying float vAlpha;",
          "void main() {",
          "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
          "  gl_PointSize = aSize * (160.0 / max(1.0, -mv.z));",
          "  vAlpha = 0.25 + 0.35 * sin(uTime * 1.4 + position.x * 0.5 + position.z * 0.5);",
          "  gl_Position = projectionMatrix * mv;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform float uDim;",
          "varying float vAlpha;",
          "void main() {",
          "  vec2 uv = gl_PointCoord - 0.5;",
          "  float d = length(uv);",
          "  if (d > 0.5) discard;",
          "  float glow = smoothstep(0.5, 0.05, d);",
          "  gl_FragColor = vec4(0.22, 0.78, 1.0, glow * vAlpha * uDim);",
          "}"
        ].join("\n")
      });
      var pointField = new THREE.Points(pGeo, pMat);
      universe.add(pointField);

      /* ---- Construct 4: 168 Morphing Semantic Occupancy Voxels + Graph Edges ---- */
      var COUNT = 168;
      var vGeo = new THREE.BoxGeometry(0.62, 0.62, 0.62);
      var vMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.48,
        roughness: 0.2,
        transparent: true,
        opacity: 0.9
      });
      var voxels = new THREE.InstancedMesh(vGeo, vMat, COUNT);
      universe.add(voxels);

      var egoCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-8.2, -2.5, 6.2),
        new THREE.Vector3(-3.0, -1.9, 2.5),
        new THREE.Vector3(1.2, -1.4, 0.2),
        new THREE.Vector3(5.4, -0.6, -3.4),
        new THREE.Vector3(8.8, 0.3, -6.8)
      ]);
      var egoRibbon = new THREE.Mesh(
        new THREE.TubeGeometry(egoCurve, 72, 0.06, 8, false),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.75 })
      );
      universe.add(egoRibbon);

      var palette = [
        new THREE.Color(0x0052d9),
        new THREE.Color(0x1a73ff),
        new THREE.Color(0x00d4ff),
        new THREE.Color(0x0ea5e9),
        new THREE.Color(0x94a3b8)
      ];

      var f0 = [], f1 = [], f2 = [];
      for (var i = 0; i < COUNT; i++) {
        voxels.setColorAt(i, palette[(i * 7) % palette.length]);

        /* Formation 0: 10-Frame 3D Semantic Occupancy Corridor */
        var col = i % 12;
        var row = Math.floor(i / 12) % 7;
        var stack = Math.floor(i / 84);
        var gx = (col - 5.5) * 1.12;
        var gz = (row - 3.0) * 1.25;
        var lane = Math.abs(gx + gz * 0.48) < 1.8;
        var hb = lane ? 0.24 : (0.58 + ((col * 3 + row * 5) % 4) * 0.62);
        f0.push({ x: gx, y: -2.8 + stack * 0.92 + hb * 0.5, z: gz, sx: 0.8, sy: hb, sz: 0.8, ry: 0 });

        /* Formation 1: 3 Stacked Multimodal Reasoning Fact Strata */
        var layer = i % 3;
        var sub = Math.floor(i / 3);
        var lx = (sub % 8) - 3.5;
        var lz = Math.floor(sub / 8) - 3.0;
        f1.push({ x: lx * 1.15, y: (layer - 1) * 2.3, z: lz * 1.15, sx: 0.85, sy: 0.24, sz: 0.85, ry: layer * 0.25 });

        /* Formation 2: 3 Inclined RSI Orbital Rings */
        var ring = i % 3;
        var ang = (Math.floor(i / 3) / (COUNT / 3)) * Math.PI * 2;
        var rad = 3.2 + ring * 1.35;
        var tilt = ring === 0 ? 0.52 : (ring === 1 ? -0.58 : 0.16);
        f2.push({
          x: Math.cos(ang) * rad,
          y: Math.sin(ang) * Math.sin(tilt) * rad,
          z: Math.sin(ang) * Math.cos(tilt) * rad,
          sx: 0.44, sy: 0.44, sz: 0.44, ry: -ang
        });
      }
      if (voxels.instanceColor) voxels.instanceColor.needsUpdate = true;

      /* Neural filament lattice (shown brightly in Act 02) */
      var edgePts = [];
      for (var ei = 0; ei < 84; ei++) {
        var a = f1[(ei * 3) % COUNT];
        var b = f1[(ei * 3 + 1) % COUNT];
        var c = f1[(ei * 3 + 2) % COUNT];
        edgePts.push(a.x, a.y, a.z, b.x, b.y, b.z, b.x, b.y, b.z, c.x, c.y, c.z);
      }
      var edgeGeo = new THREE.BufferGeometry();
      edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePts, 3));
      var edgeMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.0 });
      var neuralEdges = new THREE.LineSegments(edgeGeo, edgeMat);
      universe.add(neuralEdges);

      var dummy = new THREE.Object3D();
      var smooth = function (t) { return t * t * (3 - 2 * t); };
      var lerp = function (a, b, t) { return a + (b - a) * t; };

      var resize = function () {
        var w = Math.max(1, window.innerWidth);
        var h = Math.max(1, window.innerHeight);
        renderer.setSize(w, h, false);
        camera.fov = w < 720 ? 58 : 44;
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
          terrainUniforms.uLightMode.value = light ? 1.0 : 0.0;
          terrainMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
          terrainMat.needsUpdate = true;
          pMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
          pMat.needsUpdate = true;
          coreInnerMat.color.setHex(light ? 0x0a2e7a : 0x051430);
          coreInnerMat.emissive.setHex(light ? 0x0052d9 : 0x0077ff);
          coreInnerWire.material.color.setHex(light ? 0x0284c7 : 0x00f0ff);
          coreCage.material.color.setHex(light ? 0x0052d9 : 0x38bdf8);
          fresnelUniforms.uColor1.value.setHex(0x0052d9);
          fresnelUniforms.uColor2.value.setHex(light ? 0x0284c7 : 0x00f0ff);
          keyLight.intensity = light ? 1.4 : 1.9;
        }
      };

      var lastHudTick = 0;
      var camCur = { x: 0, y: 2.6, z: 11.6, lx: window.innerWidth >= 980 ? -3.4 : 0, ly: -0.15, sw: 0, vs: 0.01, cs: 1.18 };
      var firstFrame = true;

      var render = function (ms) {
        var t = ms * 0.001;
        state.smx += (state.mx - state.smx) * 0.06;
        state.smy += (state.my - state.smy) * 0.06;

        var sp = Math.max(0, Math.min(1, state.storyProg));
        var pp = state.pageProg;

        /* Fade background subtly once user scrolls past pinned 3D story into reading panels */
        var contentDim = pp > 0.34 ? lerp(1.0, isLight ? 0.36 : 0.48, smooth(Math.min(1, (pp - 0.34) / 0.18))) : 1.0;

        terrainUniforms.uTime.value = reduced ? 1.2 : t;
        terrainUniforms.uDim.value = contentDim * (isLight ? 0.65 : 1.0);
        fresnelUniforms.uTime.value = reduced ? 0.5 : t;
        fresnelUniforms.uDim.value = contentDim * (isLight ? 0.72 : 1.0);
        pointUniforms.uTime.value = reduced ? 0.8 : t;
        pointUniforms.uDim.value = contentDim * (isLight ? 0.25 : 0.9);

        /* Blend voxel formations: 0 -> 1 -> 2 */
        var isFirst = sp < 0.5;
        var morphT = isFirst ? smooth(sp / 0.5) : smooth((sp - 0.5) / 0.5);
        var A = isFirst ? f0 : f1;
        var B = isFirst ? f1 : f2;

        /* Emphasize core in Hero & Act 03; emphasize voxels inside pinned story */
        var heroFactor = 1.0 - smooth(Math.min(1, pp / 0.09));
        var targetSW = state.inStory;
        var targetCS = lerp(0.88, 1.18, heroFactor) * (targetSW > 0.2 ? lerp(0.16, 1.08, smooth(Math.max(0, (sp - 0.42) / 0.45))) : 1.0);
        var targetVS = targetSW > 0.2 ? 1.0 : lerp(0.01, 0.32, 1.0 - heroFactor);

        /* Cinematic Camera Targets */
        var wideDesk = window.innerWidth >= 980;
        var tx, ty, tz, tlx, tly;

        if (targetSW > 0.2) {
          if (isFirst) {
            tx = lerp(9.8, -6.5, morphT);
            ty = lerp(5.4, 2.8, morphT);
            tz = lerp(11.6, 10.6, morphT);
          } else {
            tx = lerp(-6.5, 2.8, morphT);
            ty = lerp(2.8, 4.4, morphT);
            tz = lerp(10.6, 11.4, morphT);
          }
          tlx = wideDesk ? -2.2 : 0;
          tly = wideDesk ? 0.0 : -0.9;
        } else if (heroFactor > 0.25) {
          tx = Math.sin(t * 0.25) * 0.6;
          ty = 2.6;
          tz = wideDesk ? 11.6 : 15.2;
          tlx = wideDesk ? -3.4 : 0;
          tly = wideDesk ? -0.15 : 0.4;
        } else {
          var orb = pp * Math.PI * 1.45;
          tx = Math.sin(orb) * 14.5;
          ty = 5.2 + Math.cos(orb * 0.8) * 1.8;
          tz = Math.cos(orb) * 14.5;
          tlx = 0;
          tly = -0.8;
        }

        var easeAmt = (firstFrame || reduced) ? 1.0 : 0.085;
        camCur.x += (tx - camCur.x) * easeAmt;
        camCur.y += (ty - camCur.y) * easeAmt;
        camCur.z += (tz - camCur.z) * easeAmt;
        camCur.lx += (tlx - camCur.lx) * easeAmt;
        camCur.ly += (tly - camCur.ly) * easeAmt;
        camCur.sw += (targetSW - camCur.sw) * easeAmt;
        camCur.vs += (targetVS - camCur.vs) * easeAmt;
        camCur.cs += (targetCS - camCur.cs) * easeAmt;
        firstFrame = false;

        for (var i = 0; i < COUNT; i++) {
          var a = A[i], b = B[i];
          var bob = reduced ? 0 : Math.sin(t * 1.15 + i * 0.14) * 0.08;
          dummy.position.set(lerp(a.x, b.x, morphT), lerp(a.y, b.y, morphT) + bob, lerp(a.z, b.z, morphT));
          dummy.scale.set(
            lerp(a.sx, b.sx, morphT) * camCur.vs,
            lerp(a.sy, b.sy, morphT) * camCur.vs,
            lerp(a.sz, b.sz, morphT) * camCur.vs
          );
          dummy.rotation.set(0, lerp(a.ry, b.ry, morphT) + (sp > 0.5 && !reduced ? t * 0.14 : 0), 0);
          dummy.updateMatrix();
          voxels.setMatrixAt(i, dummy.matrix);
        }
        voxels.instanceMatrix.needsUpdate = true;

        coreAssembly.scale.setScalar(Math.max(0.01, camCur.cs));
        egoRibbon.material.opacity = camCur.sw * Math.max(0, 0.78 * (1.0 - sp * 1.8));
        edgeMat.opacity = camCur.sw * Math.max(0, 0.65 * Math.sin(sp * Math.PI)) * (sp > 0.15 && sp < 0.85 ? 1.0 : 0.0);

        if (!reduced) {
          coreInner.rotation.y = t * 0.28;
          coreInnerWire.rotation.y = t * 0.28;
          coreInnerWire.rotation.x = -t * 0.14;
          coreCage.rotation.y = -t * 0.16;
          coreCage.rotation.x = t * 0.08;
          gimbal1.rotation.z = t * 0.34;
          gimbal2.rotation.z = -t * 0.22;
          gimbal3.rotation.y = t * 0.18;
          pointField.rotation.y = t * 0.018;
        }

        camera.position.set(
          camCur.x + state.smx * 1.35,
          camCur.y - state.smy * 0.85,
          camCur.z
        );
        camera.lookAt(camCur.lx, camCur.ly, 0);

        renderer.render(scene, camera);

        /* Throttle DOM telemetry text updates */
        if (ms - lastHudTick > 140) {
          lastHudTick = ms;
          if (camCoordEl) {
            camCoordEl.textContent = "CAM [" + camera.position.x.toFixed(1) + ", " + camera.position.y.toFixed(1) + ", " + camera.position.z.toFixed(1) + "]";
          }
          if (modeTagEl) {
            var mi = targetSW > 0.2 ? (state.act + 1) : 0;
            modeTagEl.textContent = modeTags[mi];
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
      /* Graceful fallback: CSS blueprint grid remains fully visible */
    }
  }

  addEventListener("spatial-theme-change", function (ev) {
    if (worldApi && ev.detail) worldApi.setTheme(!!ev.detail.light);
  });

  /* ---------- 6. GSAP ScrollTrigger Pinned Narrative + Lenis Smooth Scroll ---------- */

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
        var id = a.getAttribute("href");
        var t = d.querySelector(id);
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

  /* Active top-nav chapter highlight */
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
