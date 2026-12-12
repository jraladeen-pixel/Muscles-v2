// 3D Heroic Muscle Atlas — High-Detail Sculpted T-Pose Male & Female Anatomy
(function () {
  "use strict";

  const state = {
    gender: "male",
    lang: "en",
    env: "gym",
    selectedMuscleKey: null,
    selectedMesh: null,
    localHitPoint: new THREE.Vector3(),
    activeCamView: "front"
  };

  // DOM Elements
  const container = document.getElementById("canvas-container");
  const muscleCard = document.getElementById("muscle-card");
  const hintPill = document.getElementById("hint-pill");
  const exerciseListEl = document.getElementById("exercise-list");
  const searchDrawer = document.getElementById("search-drawer");
  const searchInput = document.getElementById("muscle-search-input");
  const searchResultsEl = document.getElementById("search-results");

  // SVG Tether Elements
  const tetherSvg = document.getElementById("tether-svg");
  const tetherLine = document.getElementById("tether-line");
  const tetherLineGlow = document.getElementById("tether-line-glow");
  const tetherAnchorOuter = document.getElementById("tether-anchor-outer");
  const tetherAnchorInner = document.getElementById("tether-anchor-inner");
  const tetherCardDot = document.getElementById("tether-card-dot");

  // Three.js Scene & Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1.06, 4.15);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.set(0, 1.03, 0);
  controls.minDistance = 1.15;
  controls.maxDistance = 6.5;
  controls.maxPolarAngle = Math.PI * 0.92;
  controls.minPolarAngle = Math.PI * 0.08;

  // Dramatic Heroic Studio Lighting
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.48);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(2.2, 3.8, 3.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
  rimLight.position.set(-2.6, 2.4, -2.6);
  scene.add(rimLight);

  const secondaryRim = new THREE.DirectionalLight(0x38bdf8, 0.75);
  secondaryRim.position.set(2.5, 1.5, -2.5);
  scene.add(secondaryRim);

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.52);
  fillLight.position.set(-2.0, 0.9, 2.4);
  scene.add(fillLight);

  // Futuristic Pedestal Ring
  const ringGeo = new THREE.RingGeometry(0.52, 0.58, 72);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
  const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
  pedestalRing.rotation.x = -Math.PI / 2;
  pedestalRing.position.y = 0.004;
  scene.add(pedestalRing);

  const innerRingGeo = new THREE.RingGeometry(0.36, 0.38, 72);
  const innerRingMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.25 });
  const innerPedestalRing = new THREE.Mesh(innerRingGeo, innerRingMat);
  innerPedestalRing.rotation.x = -Math.PI / 2;
  innerPedestalRing.position.y = 0.003;
  scene.add(innerPedestalRing);

  // High-resolution procedural muscle fiber + normal bump textures
  function createMuscleTextures() {
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = 512;
    colorCanvas.height = 512;
    const cCtx = colorCanvas.getContext("2d");

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = 512;
    bumpCanvas.height = 512;
    const bCtx = bumpCanvas.getContext("2d");

    cCtx.fillStyle = "#b8444a";
    cCtx.fillRect(0, 0, 512, 512);
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, 512, 512);

    // Striated muscle bundles
    for (let y = 0; y < 512; y += 2) {
      const wave = Math.sin(y * 0.22) * 0.55 + Math.sin(y * 0.65) * 0.45;
      const r = Math.min(255, Math.max(90, Math.floor(178 + wave * 34 + (Math.random() - 0.5) * 18)));
      const g = Math.floor(r * 0.31);
      const b = Math.floor(r * 0.34);
      cCtx.fillStyle = `rgb(${r},${g},${b})`;
      cCtx.fillRect(0, y, 512, 2);

      const bumpVal = Math.min(255, Math.max(0, Math.floor(128 + wave * 65)));
      bCtx.fillStyle = `rgb(${bumpVal},${bumpVal},${bumpVal})`;
      bCtx.fillRect(0, y, 512, 2);
    }

    // Subtle fascia cross-sheen near ends
    const grad = cCtx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, "rgba(235, 240, 248, 0.24)");
    grad.addColorStop(0.14, "rgba(235, 240, 248, 0.0)");
    grad.addColorStop(0.86, "rgba(235, 240, 248, 0.0)");
    grad.addColorStop(1, "rgba(235, 240, 248, 0.24)");
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, 512, 512);

    const mapTex = new THREE.CanvasTexture(colorCanvas);
    mapTex.wrapS = THREE.RepeatWrapping;
    mapTex.wrapT = THREE.RepeatWrapping;
    mapTex.repeat.set(2, 2);

    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(2, 2);

    return { mapTex, bumpTex };
  }

  const { mapTex, bumpTex } = createMuscleTextures();

  function makeMuscleMaterial(tintHex) {
    return new THREE.MeshPhysicalMaterial({
      color: tintHex,
      map: mapTex,
      bumpMap: bumpTex,
      bumpScale: 0.0045,
      roughness: 0.38,
      metalness: 0.05,
      clearcoat: 0.28,
      clearcoatRoughness: 0.32,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0.0
    });
  }

  const fasciaMat = new THREE.MeshStandardMaterial({
    color: 0xdbe3ee,
    roughness: 0.45,
    metalness: 0.08
  });

  const deepCoreMat = new THREE.MeshStandardMaterial({
    color: 0x3b1820,
    roughness: 0.65,
    metalness: 0.05
  });

  let bodyGroup = new THREE.Group();
  scene.add(bodyGroup);
  let interactiveMeshes = [];

  // Custom sculpted organic muscle geometry (tapered teardrop/fusiform belly)
  function createFusiformGeometry(taperTop = 0.45, taperBottom = 0.45, flattenZ = 1.0, archX = 0.0, archZ = 0.0) {
    const geo = new THREE.SphereGeometry(1, 32, 26);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Taper ends smoothly so muscles attach like real fusiform/pennate bellies instead of round balls
      const t = (y + 1) * 0.5; // 0 at bottom, 1 at top
      const taper = y >= 0
        ? 1 - Math.pow(y, 1.7) * (1 - taperTop)
        : 1 - Math.pow(-y, 1.7) * (1 - taperBottom);

      x *= taper;
      z *= taper * flattenZ;

      // Subtle anatomical curvature around ribcage/limbs
      const bend = (1 - y * y);
      x += archX * bend;
      z += archZ * bend;

      pos.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function addMusclePart(parent, {
    key,
    pos = [0, 0, 0],
    rot = [0, 0, 0],
    scale = [1, 1, 1],
    tint = 0xc94f54,
    mirrorX = false,
    taperTop = 0.42,
    taperBottom = 0.42,
    flattenZ = 1.0,
    archX = 0.0,
    archZ = 0.0
  }) {
    const sides = mirrorX ? [-1, 1] : [1];
    const geo = createFusiformGeometry(taperTop, taperBottom, flattenZ, archX, archZ);

    sides.forEach((side) => {
      const mat = makeMuscleMaterial(tint);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0] * side, pos[1], pos[2]);
      mesh.rotation.set(rot[0], rot[1] * side, rot[2] * side);
      mesh.scale.set(scale[0], scale[1], scale[2]);
      mesh.userData.muscleKey = key;
      parent.add(mesh);
      interactiveMeshes.push(mesh);
    });
  }

  function addStructuralPart(parent, {
    pos = [0, 0, 0],
    rot = [0, 0, 0],
    scale = [1, 1, 1],
    mat = fasciaMat,
    mirrorX = false,
    taperTop = 0.65,
    taperBottom = 0.65
  }) {
    const sides = mirrorX ? [-1, 1] : [1];
    const geo = createFusiformGeometry(taperTop, taperBottom, 1.0, 0, 0);
    sides.forEach((side) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0] * side, pos[1], pos[2]);
      mesh.rotation.set(rot[0], rot[1] * side, rot[2] * side);
      mesh.scale.set(scale[0], scale[1], scale[2]);
      parent.add(mesh);
    });
  }

  // Build Heroic Superman-Proportioned Male & Athletic Heroic Female T-Pose Body
  function buildHeroicBody(gender) {
    scene.remove(bodyGroup);
    bodyGroup = new THREE.Group();
    interactiveMeshes = [];

    const isMale = gender === "male";

    // Heroic proportions: broad V-taper shoulders, chiseled waist, athletic limbs
    const shoulderX = isMale ? 0.252 : 0.202;
    const chestW = isMale ? 0.116 : 0.094;
    const chestD = isMale ? 0.086 : 0.076;
    const waistW = isMale ? 0.068 : 0.055;
    const hipW = isMale ? 0.076 : 0.088;
    const armScale = isMale ? 1.08 : 0.85;
    const legScale = isMale ? 1.05 : 0.96;
    const neckW = isMale ? 0.047 : 0.037;

    // Rich anatomical muscle shades for clear visual definition between adjacent heads
    const cDeep = isMale ? 0xad3b44 : 0xb84252;
    const cMid = isMale ? 0xc74b54 : 0xd05363;
    const cBright = isMale ? 0xd95c64 : 0xde6675;

    // --- INNER ANATOMICAL SKELETAL/CORE SUB-CHASSIS (prevents any gaps between muscles) ---
    addStructuralPart(bodyGroup, { pos: [0, 1.46, 0.005], scale: [chestW * 0.92, 0.17, chestD * 0.82], mat: deepCoreMat, taperTop: 0.78, taperBottom: 0.62 });
    addStructuralPart(bodyGroup, { pos: [0, 1.24, 0.004], scale: [waistW * 0.98, 0.14, 0.058], mat: deepCoreMat, taperTop: 0.85, taperBottom: 0.92 });
    addStructuralPart(bodyGroup, { pos: [0, 1.07, -0.004], scale: [hipW * 0.94, 0.095, 0.066], mat: deepCoreMat, taperTop: 0.88, taperBottom: 0.72 });
    // Linea Alba & Sternum Tendon Line (heroic center chest/ab groove)
    addStructuralPart(bodyGroup, { pos: [0, 1.53, chestD * 0.94], scale: [0.006, 0.085, 0.012], mat: fasciaMat });
    addStructuralPart(bodyGroup, { pos: [0, 1.28, 0.066], scale: [0.005, 0.135, 0.01], mat: fasciaMat });
    // Clavicles (Collarbones)
    addStructuralPart(bodyGroup, { pos: [isMale ? 0.11 : 0.09, 1.622, 0.048], rot: [0.08, -0.18, -0.1], scale: [isMale ? 0.105 : 0.085, 0.009, 0.011], mat: fasciaMat, mirrorX: true });
    // Spine groove fascia
    addStructuralPart(bodyGroup, { pos: [0, 1.42, -0.068], scale: [0.008, 0.24, 0.012], mat: fasciaMat });

    // --- 1. HEAD, JAW & NECK ---
    // Sculpted heroic cranium & brow/jaw
    addStructuralPart(bodyGroup, { pos: [0, 1.885, -0.006], scale: [0.072, 0.086, 0.084], mat: fasciaMat, taperTop: 0.68, taperBottom: 0.78 });
    addStructuralPart(bodyGroup, { pos: [0, 1.822, 0.032], scale: [isMale ? 0.051 : 0.044, 0.058, 0.054], mat: fasciaMat, taperTop: 0.85, taperBottom: 0.56 });
    // Nose bridge & chin definition
    addStructuralPart(bodyGroup, { pos: [0, 1.835, 0.078], rot: [-0.25, 0, 0], scale: [0.01, 0.022, 0.015], mat: fasciaMat });
    addStructuralPart(bodyGroup, { pos: [0, 1.772, 0.058], scale: [isMale ? 0.024 : 0.019, 0.015, 0.022], mat: fasciaMat });

    // Temporalis (Temples)
    addMusclePart(bodyGroup, {
      key: "temporalis",
      pos: [0.065, 1.876, 0.012],
      rot: [0.08, 0, -0.08],
      scale: [0.016, 0.034, 0.035],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.55,
      taperBottom: 0.45
    });

    // Masseter (Jawline Angle)
    addMusclePart(bodyGroup, {
      key: "masseter",
      pos: [isMale ? 0.051 : 0.045, 1.802, 0.03],
      rot: [0.14, 0.22, -0.16],
      scale: [0.017, 0.027, 0.024],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.6,
      taperBottom: 0.52
    });

    // Sternocleidomastoid (SCM — Front/Side Neck V-bands)
    addMusclePart(bodyGroup, {
      key: "sternocleidomastoid",
      pos: [neckW * 0.7, 1.708, 0.024],
      rot: [0.22, 0.16, -0.25],
      scale: [0.018 * (isMale ? 1.16 : 0.9), 0.068, 0.02],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.45,
      taperBottom: 0.42
    });

    // Splenius Capitis & Scalenes (Posterior/Lateral Neck)
    addMusclePart(bodyGroup, {
      key: "splenius_scalenes",
      pos: [neckW * 0.66, 1.72, -0.026],
      rot: [-0.14, 0, -0.11],
      scale: [0.023 * (isMale ? 1.16 : 0.9), 0.066, 0.025],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.52,
      taperBottom: 0.55
    });

    // --- 2. TRAPEZIUS (UPPER, MIDDLE & RHOMBOIDS, LOWER) ---
    // Upper Trapezius (Heroic Collar Slope)
    addMusclePart(bodyGroup, {
      key: "upper_trapezius",
      pos: [isMale ? 0.112 : 0.092, 1.644, -0.026],
      rot: [0.16, 0, -0.46],
      scale: [isMale ? 0.086 : 0.066, isMale ? 0.035 : 0.026, isMale ? 0.042 : 0.034],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.42,
      taperBottom: 0.55
    });

    // Middle Trapezius & Rhomboids
    addMusclePart(bodyGroup, {
      key: "mid_trapezius",
      pos: [0.054, 1.542, -0.066],
      rot: [0, 0.16, 0],
      scale: [0.055, 0.066, 0.024],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.55,
      taperBottom: 0.55
    });

    // Lower Trapezius
    addMusclePart(bodyGroup, {
      key: "lower_trapezius",
      pos: [0.034, 1.422, -0.063],
      rot: [0.1, 0.1, 0.25],
      scale: [0.04, 0.082, 0.02],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.65,
      taperBottom: 0.25
    });

    // --- 3. CHEST & SERRATUS ---
    // Pectoralis Major (Clavicular / Upper Head)
    addMusclePart(bodyGroup, {
      key: "pectoralis_clavicular",
      pos: [chestW * 0.76, 1.585, chestD * 0.78],
      rot: [-0.2, 0.26, -0.16],
      scale: [chestW * 0.8, 0.031, 0.033],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.5,
      taperBottom: 0.6
    });

    // Pectoralis Major (Sternal / Main Chest Plate)
    addMusclePart(bodyGroup, {
      key: "pectoralis_sternal",
      pos: [chestW * 0.76, 1.514, chestD * 0.86],
      rot: [0.06, 0.22, 0.04],
      scale: [chestW * 0.86, isMale ? 0.064 : 0.056, isMale ? 0.041 : 0.045],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.65,
      taperBottom: 0.52
    });

    // Serratus Anterior (Rib Finger Strips)
    for (let i = 0; i < 3; i++) {
      addMusclePart(bodyGroup, {
        key: "serratus_anterior",
        pos: [chestW * 1.08 - i * 0.008, 1.436 - i * 0.031, 0.028 - i * 0.005],
        rot: [0, 0.36, -0.44],
        scale: [0.024, 0.012, 0.034],
        tint: cBright,
        mirrorX: true,
        taperTop: 0.35,
        taperBottom: 0.35
      });
    }

    // --- 4. BACK (LATS & ERECTOR SPINAE) ---
    // Latissimus Dorsi (Heroic V-Taper Wings)
    addMusclePart(bodyGroup, {
      key: "latissimus_dorsi",
      pos: [isMale ? 0.122 : 0.098, 1.428, -0.034],
      rot: [0.08, -0.24, 0.23],
      scale: [isMale ? 0.066 : 0.05, 0.136, 0.04],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.68,
      taperBottom: 0.32
    });

    // Erector Spinae (Lower Back Twin Columns)
    addMusclePart(bodyGroup, {
      key: "erector_spinae",
      pos: [0.03, 1.24, -0.054],
      rot: [-0.05, 0, 0],
      scale: [0.027, 0.115, 0.027],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.45,
      taperBottom: 0.55
    });

    // --- 5. CORE (UPPER ABS, LOWER ABS, OBLIQUES) ---
    // Upper Rectus Abdominis (Two upper pairs of sculpted blocks)
    [1.388, 1.324].forEach((yPos, idx) => {
      addMusclePart(bodyGroup, {
        key: "rectus_abdominis_upper",
        pos: [0.031, yPos, 0.065 - idx * 0.002],
        rot: [0.04, 0.1, 0],
        scale: [0.029, 0.027, 0.021],
        tint: cBright,
        mirrorX: true,
        taperTop: 0.68,
        taperBottom: 0.68
      });
    });

    // Lower Rectus Abdominis
    [1.258, 1.186].forEach((yPos, idx) => {
      addMusclePart(bodyGroup, {
        key: "rectus_abdominis_lower",
        pos: [0.027, yPos, 0.062 - idx * 0.004],
        rot: [-0.05, 0.08, 0],
        scale: [0.027, 0.031 - idx * 0.002, 0.019],
        tint: cMid,
        mirrorX: true,
        taperTop: 0.65,
        taperBottom: 0.42
      });
    });

    // External & Internal Obliques
    addMusclePart(bodyGroup, {
      key: "obliques",
      pos: [waistW * 1.1, 1.27, 0.014],
      rot: [0.05, 0.1, -0.08],
      scale: [0.033, 0.106, 0.052],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.55,
      taperBottom: 0.55
    });

    // --- 6. SHOULDERS & ROTATOR CUFF (T-POSE) ---
    const shY = 1.595;
    // Anterior Deltoid
    addMusclePart(bodyGroup, {
      key: "anterior_deltoid",
      pos: [shoulderX, shY - 0.004, 0.031],
      rot: [0.14, 0.25, 0],
      scale: [0.055 * armScale, 0.045 * armScale, 0.041 * armScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.52,
      taperBottom: 0.45
    });

    // Lateral Deltoid
    addMusclePart(bodyGroup, {
      key: "lateral_deltoid",
      pos: [shoulderX + 0.022, shY + 0.011, -0.002],
      rot: [0, 0, -0.14],
      scale: [0.064 * armScale, 0.047 * armScale, 0.045 * armScale],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.55,
      taperBottom: 0.42
    });

    // Posterior Deltoid
    addMusclePart(bodyGroup, {
      key: "posterior_deltoid",
      pos: [shoulderX, shY - 0.004, -0.035],
      rot: [-0.14, -0.25, 0],
      scale: [0.055 * armScale, 0.043 * armScale, 0.039 * armScale],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.52,
      taperBottom: 0.45
    });

    // Infraspinatus & Teres Major/Minor
    addMusclePart(bodyGroup, {
      key: "infraspinatus_teres",
      pos: [shoulderX - 0.066, shY - 0.044, -0.052],
      rot: [0.1, -0.2, 0.35],
      scale: [0.05 * armScale, 0.033 * armScale, 0.025 * armScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.48,
      taperBottom: 0.48
    });

    // --- 7. ARMS IN HORIZONTAL T-POSE ---
    const upperArmX = shoulderX + 0.142 * armScale;
    const elbowX = shoulderX + 0.272 * armScale;
    const forearmX = shoulderX + 0.392 * armScale;
    const handX = shoulderX + 0.512 * armScale;

    // Biceps Brachii (Long Head)
    addMusclePart(bodyGroup, {
      key: "biceps_long_head",
      pos: [upperArmX, shY + 0.014, 0.023],
      rot: [0, 0.06, 0],
      scale: [0.094 * armScale, 0.031 * armScale, 0.029 * armScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.42,
      taperBottom: 0.42
    });

    // Biceps Brachii (Short Head)
    addMusclePart(bodyGroup, {
      key: "biceps_short_head",
      pos: [upperArmX - 0.005, shY - 0.006, 0.027],
      rot: [0, -0.05, 0],
      scale: [0.088 * armScale, 0.027 * armScale, 0.027 * armScale],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.42,
      taperBottom: 0.42
    });

    // Brachialis
    addMusclePart(bodyGroup, {
      key: "brachialis",
      pos: [upperArmX + 0.014, shY + 0.017, 0.002],
      rot: [0, 0, 0],
      scale: [0.082 * armScale, 0.025 * armScale, 0.027 * armScale],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.4,
      taperBottom: 0.4
    });

    // Triceps (Long Head)
    addMusclePart(bodyGroup, {
      key: "triceps_long_head",
      pos: [upperArmX - 0.008, shY - 0.018, -0.021],
      rot: [0, 0, 0],
      scale: [0.096 * armScale, 0.033 * armScale, 0.031 * armScale],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.38,
      taperBottom: 0.45
    });

    // Triceps (Lateral & Medial Heads)
    addMusclePart(bodyGroup, {
      key: "triceps_lateral_medial",
      pos: [upperArmX + 0.012, shY + 0.004, -0.027],
      rot: [0, 0, 0],
      scale: [0.09 * armScale, 0.029 * armScale, 0.027 * armScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.4,
      taperBottom: 0.42
    });

    // Elbow Tendon Complex
    addStructuralPart(bodyGroup, { pos: [elbowX, shY, 0], scale: [0.03, 0.026, 0.026], mat: fasciaMat, mirrorX: true });

    // Brachioradialis & Forearm Extensors
    addMusclePart(bodyGroup, {
      key: "brachioradialis_extensors",
      pos: [forearmX - 0.01, shY + 0.01, 0.004],
      rot: [0, 0, 0],
      scale: [0.104 * armScale, 0.026 * armScale, 0.027 * armScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.36,
      taperBottom: 0.48
    });

    // Forearm Flexors
    addMusclePart(bodyGroup, {
      key: "forearm_flexors",
      pos: [forearmX - 0.012, shY - 0.01, 0.007],
      rot: [0, 0, 0],
      scale: [0.102 * armScale, 0.025 * armScale, 0.026 * armScale],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.36,
      taperBottom: 0.48
    });

    // Athletic T-Pose Hands
    addStructuralPart(bodyGroup, { pos: [handX, shY, 0.004], scale: [0.052, 0.014, 0.032], mat: fasciaMat, mirrorX: true, taperTop: 0.45, taperBottom: 0.72 });

    // --- 8. GLUTES & HIP ---
    // Gluteus Maximus
    addMusclePart(bodyGroup, {
      key: "gluteus_maximus",
      pos: [hipW * 0.68, 1.05, -0.046],
      rot: [0.08, -0.18, 0],
      scale: [hipW * 0.72, 0.088, 0.056],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.6,
      taperBottom: 0.55
    });

    // Gluteus Medius & Minimus
    addMusclePart(bodyGroup, {
      key: "gluteus_medius",
      pos: [hipW * 0.96, 1.135, -0.022],
      rot: [0, -0.25, -0.14],
      scale: [0.038 * (isMale ? 1.0 : 1.14), 0.058, 0.046],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.55,
      taperBottom: 0.5
    });

    // Hip Flexors (Iliopsoas & TFL)
    addMusclePart(bodyGroup, {
      key: "hip_flexors_tfl",
      pos: [hipW * 0.92, 1.11, 0.036],
      rot: [0.14, 0.25, -0.18],
      scale: [0.031, 0.068, 0.033],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.48,
      taperBottom: 0.42
    });

    // --- 9. UPPER LEGS (QUADS, ADDUCTORS, HAMSTRINGS) ---
    const thighX = isMale ? 0.104 : 0.101;

    // Adductors
    addMusclePart(bodyGroup, {
      key: "adductors",
      pos: [thighX * 0.56, 0.88, 0.004],
      rot: [0, 0, 0.14],
      scale: [0.038 * legScale, 0.156, 0.047 * legScale],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.58,
      taperBottom: 0.35
    });

    // Rectus Femoris
    addMusclePart(bodyGroup, {
      key: "rectus_femoris",
      pos: [thighX, 0.84, 0.045],
      rot: [0.04, 0, 0],
      scale: [0.035 * legScale, 0.176, 0.033 * legScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.42,
      taperBottom: 0.38
    });

    // Vastus Lateralis (Outer Quad Sweep)
    addMusclePart(bodyGroup, {
      key: "vastus_lateralis",
      pos: [thighX + 0.035 * legScale, 0.83, 0.015],
      rot: [0.02, 0.1, -0.05],
      scale: [0.041 * legScale, 0.176, 0.047 * legScale],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.44,
      taperBottom: 0.4
    });

    // Vastus Medialis (VMO Inner Knee Teardrop)
    addMusclePart(bodyGroup, {
      key: "vastus_medialis",
      pos: [thighX - 0.028 * legScale, 0.72, 0.033],
      rot: [0.05, -0.15, 0.12],
      scale: [0.031 * legScale, 0.088, 0.033 * legScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.38,
      taperBottom: 0.52
    });

    // Hamstrings
    addMusclePart(bodyGroup, {
      key: "hamstrings",
      pos: [thighX, 0.84, -0.041],
      rot: [-0.03, 0, 0],
      scale: [0.053 * legScale, 0.176, 0.043 * legScale],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.45,
      taperBottom: 0.42
    });

    // Patella / Knee Tendon Complex
    addStructuralPart(bodyGroup, { pos: [thighX, 0.59, 0.012], scale: [0.043, 0.042, 0.045], mat: fasciaMat, mirrorX: true });

    // --- 10. LOWER LEGS (TIBIALIS ANTERIOR, GASTROCNEMIUS, SOLEUS) ---
    // Tibialis Anterior
    addMusclePart(bodyGroup, {
      key: "tibialis_anterior",
      pos: [thighX + 0.012, 0.37, 0.027],
      rot: [0.02, 0.1, 0],
      scale: [0.023 * legScale, 0.146, 0.025 * legScale],
      tint: cBright,
      mirrorX: true,
      taperTop: 0.48,
      taperBottom: 0.34
    });

    // Gastrocnemius (Upper Diamond Calf)
    addMusclePart(bodyGroup, {
      key: "gastrocnemius",
      pos: [thighX, 0.43, -0.031],
      rot: [-0.04, 0, 0],
      scale: [0.045 * legScale, 0.106, 0.041 * legScale],
      tint: cMid,
      mirrorX: true,
      taperTop: 0.45,
      taperBottom: 0.38
    });

    // Soleus (Lower & Deep Calf)
    addMusclePart(bodyGroup, {
      key: "soleus",
      pos: [thighX, 0.29, -0.021],
      rot: [-0.02, 0, 0],
      scale: [0.037 * legScale, 0.116, 0.033 * legScale],
      tint: cDeep,
      mirrorX: true,
      taperTop: 0.55,
      taperBottom: 0.34
    });

    // Achilles Tendon & Feet
    addStructuralPart(bodyGroup, { pos: [thighX, 0.12, -0.02], scale: [0.021, 0.075, 0.023], mat: fasciaMat, mirrorX: true, taperTop: 0.6, taperBottom: 0.5 });
    addStructuralPart(bodyGroup, { pos: [thighX, 0.032, 0.038], scale: [0.037, 0.026, 0.096], mat: fasciaMat, mirrorX: true, taperTop: 0.5, taperBottom: 0.65 });

    scene.add(bodyGroup);

    if (state.selectedMuscleKey) {
      highlightMuscleByKey(state.selectedMuscleKey, false);
    }
  }

  function highlightMuscleByKey(muscleKey, resetCameraFocus = false) {
    const accentHex = state.gender === "male" ? 0x38bdf8 : 0xf472b6;
    let firstMatchedMesh = null;

    interactiveMeshes.forEach((m) => {
      if (m.userData.muscleKey === muscleKey) {
        if (!firstMatchedMesh) firstMatchedMesh = m;
        m.material.emissive.setHex(accentHex);
        m.material.emissiveIntensity = 0.62;
      } else {
        m.material.emissive.setHex(0x000000);
        m.material.emissiveIntensity = 0.0;
      }
    });

    if (!state.selectedMesh && firstMatchedMesh) {
      state.selectedMesh = firstMatchedMesh;
      state.localHitPoint.set(0, 0, 0);
    }

    if (resetCameraFocus && firstMatchedMesh) {
      const worldCenter = new THREE.Vector3();
      firstMatchedMesh.getWorldPosition(worldCenter);
      const isBackMuscle = worldCenter.z < -0.015;
      animateCameraTo(
        new THREE.Vector3(worldCenter.x * 0.35, worldCenter.y, isBackMuscle ? -2.65 : 2.65),
        new THREE.Vector3(0, worldCenter.y, 0)
      );
    }
  }

  function renderMuscleCard() {
    const key = state.selectedMuscleKey;
    if (!key || !MUSCLE_DB[key]) {
      muscleCard.classList.add("hidden");
      hintPill.classList.remove("hidden");
      hideTether();
      return;
    }

    const data = MUSCLE_DB[key];
    const lang = state.lang;
    const strings = UI_STRINGS[lang];

    document.getElementById("card-region").textContent = data.region[lang];
    document.getElementById("card-muscle-name").textContent = data.name[lang];
    document.getElementById("card-muscle-sub").textContent = data.sub[lang];
    document.getElementById("card-function").textContent = data.fn[lang];

    const list = data[state.env] || [];
    exerciseListEl.innerHTML = "";

    list.forEach((ex, index) => {
      const rank = index + 1;
      const li = document.createElement("li");
      li.className = "exercise-item" + (rank === 1 ? " rank-1" : "");

      const badge = document.createElement("div");
      badge.className = "rank-badge";
      badge.textContent = rank === 1 ? "★1" : String(rank);

      const info = document.createElement("div");
      info.className = "exercise-info";

      const title = document.createElement("div");
      title.className = "exercise-title";
      title.textContent = rank === 1 ? `${ex.name[lang]} (${strings.bestTag})` : ex.name[lang];

      const cue = document.createElement("div");
      cue.className = "exercise-cue";
      cue.textContent = ex.cue[lang];

      info.appendChild(title);
      info.appendChild(cue);
      li.appendChild(badge);
      li.appendChild(info);
      exerciseListEl.appendChild(li);
    });

    muscleCard.classList.remove("hidden");
    hintPill.classList.add("hidden");
  }

  // Raycasting for Tap / Click Selection
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0, time: 0 };

  renderer.domElement.addEventListener("pointerdown", (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY, time: performance.now() };
  });

  renderer.domElement.addEventListener("pointerup", (e) => {
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    const dist = Math.hypot(dx, dy);
    const dt = performance.now() - pointerDownPos.time;

    if (dist > 8 || dt > 450) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);

    if (hits.length > 0) {
      const hit = hits[0];
      const mKey = hit.object.userData.muscleKey;
      state.selectedMuscleKey = mKey;
      state.selectedMesh = hit.object;
      state.localHitPoint.copy(hit.point);
      hit.object.worldToLocal(state.localHitPoint);

      highlightMuscleByKey(mKey, false);
      renderMuscleCard();
      searchDrawer.classList.add("hidden");
    }
  });

  function hideTether() {
    tetherSvg.style.opacity = "0";
  }

  function updateTether() {
    if (!state.selectedMuscleKey || !state.selectedMesh || muscleCard.classList.contains("hidden")) {
      hideTether();
      return;
    }

    const worldPt = state.localHitPoint.clone();
    state.selectedMesh.localToWorld(worldPt);
    const projected = worldPt.project(camera);

    const sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;

    const cardRect = muscleCard.getBoundingClientRect();
    let cx, cy;

    if (window.innerWidth >= 768) {
      cx = state.lang === "ar" ? cardRect.right : cardRect.left;
      cy = cardRect.top + 36;
    } else {
      cx = cardRect.left + cardRect.width * 0.5;
      cy = cardRect.top;
    }

    const midX = sx + (cx - sx) * 0.45;
    const midY = sy + (cy - sy) * 0.25;
    const points = `${sx.toFixed(1)},${sy.toFixed(1)} ${midX.toFixed(1)},${midY.toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}`;

    tetherSvg.style.opacity = "1";
    tetherLine.setAttribute("points", points);
    tetherLineGlow.setAttribute("points", points);

    tetherAnchorOuter.setAttribute("cx", sx.toFixed(1));
    tetherAnchorOuter.setAttribute("cy", sy.toFixed(1));
    tetherAnchorInner.setAttribute("cx", sx.toFixed(1));
    tetherAnchorInner.setAttribute("cy", sy.toFixed(1));

    tetherCardDot.setAttribute("cx", cx.toFixed(1));
    tetherCardDot.setAttribute("cy", cy.toFixed(1));
  }

  let camAnim = null;

  function animateCameraTo(targetPos, lookAtPos) {
    camAnim = {
      startPos: camera.position.clone(),
      endPos: targetPos,
      startTarget: controls.target.clone(),
      endTarget: lookAtPos,
      t: 0
    };
  }

  const CAM_VIEWS = {
    front: { pos: new THREE.Vector3(0, 1.06, 4.15), target: new THREE.Vector3(0, 1.03, 0) },
    back: { pos: new THREE.Vector3(0, 1.06, -4.15), target: new THREE.Vector3(0, 1.03, 0) },
    head: { pos: new THREE.Vector3(0.24, 1.78, 1.48), target: new THREE.Vector3(0, 1.74, 0) },
    legs: { pos: new THREE.Vector3(0.18, 0.56, 2.25), target: new THREE.Vector3(0, 0.54, 0) },
    reset: { pos: new THREE.Vector3(0, 1.06, 4.15), target: new THREE.Vector3(0, 1.03, 0) }
  };

  document.querySelectorAll(".cam-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      document.querySelectorAll(".cam-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const v = CAM_VIEWS[view];
      if (v) animateCameraTo(v.pos.clone(), v.target.clone());
    });
  });

  function setGender(gender) {
    state.gender = gender;
    document.body.classList.remove("theme-male", "theme-female");
    document.body.classList.add(gender === "male" ? "theme-male" : "theme-female");

    document.getElementById("tab-male").classList.toggle("active", gender === "male");
    document.getElementById("tab-female").classList.toggle("active", gender === "female");

    const accentHex = gender === "male" ? 0x38bdf8 : 0xf472b6;
    rimLight.color.setHex(accentHex);
    secondaryRim.color.setHex(accentHex);
    ringMat.color.setHex(accentHex);
    innerRingMat.color.setHex(accentHex);

    const prevKey = state.selectedMuscleKey;
    state.selectedMesh = null;
    buildHeroicBody(gender);
    if (prevKey) {
      state.selectedMuscleKey = prevKey;
      highlightMuscleByKey(prevKey, false);
      renderMuscleCard();
    }
  }

  document.getElementById("tab-male").addEventListener("click", () => setGender("male"));
  document.getElementById("tab-female").addEventListener("click", () => setGender("female"));

  document.querySelectorAll(".env-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.env = btn.dataset.env;
      document.querySelectorAll(".env-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMuscleCard();
    });
  });

  document.getElementById("btn-close-card").addEventListener("click", () => {
    state.selectedMuscleKey = null;
    state.selectedMesh = null;
    highlightMuscleByKey(null, false);
    renderMuscleCard();
  });

  function applyLanguage(lang) {
    state.lang = lang;
    const s = UI_STRINGS[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.getElementById("ui-badge").textContent = s.badge;
    document.getElementById("ui-title").textContent = s.title;
    document.getElementById("lang-label").textContent = s.langBtn;
    document.getElementById("ui-male-tab").textContent = s.maleTab;
    document.getElementById("ui-female-tab").textContent = s.femaleTab;
    searchInput.placeholder = s.searchPlaceholder;
    document.getElementById("ui-hint").textContent = s.hint;
    document.getElementById("ui-gym-tab").textContent = s.gymTab;
    document.getElementById("ui-home-tab").textContent = s.homeTab;
    document.getElementById("cam-front").textContent = s.camFront;
    document.getElementById("cam-back").textContent = s.camBack;
    document.getElementById("cam-head").textContent = s.camHead;
    document.getElementById("cam-legs").textContent = s.camLegs;
    document.getElementById("cam-reset").textContent = s.camReset;

    renderSearchResults(searchInput.value);
    if (state.selectedMuscleKey) renderMuscleCard();
  }

  document.getElementById("btn-lang").addEventListener("click", () => {
    applyLanguage(state.lang === "en" ? "ar" : "en");
  });

  function renderSearchResults(query) {
    const q = (query || "").trim().toLowerCase();
    const lang = state.lang;
    searchResultsEl.innerHTML = "";

    const entries = Object.entries(MUSCLE_DB).filter(([_, item]) => {
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.ar.toLowerCase().includes(q) ||
        item.sub.en.toLowerCase().includes(q) ||
        item.sub.ar.toLowerCase().includes(q) ||
        item.region.en.toLowerCase().includes(q) ||
        item.region.ar.toLowerCase().includes(q)
      );
    });

    entries.slice(0, 18).forEach(([key, item]) => {
      const btn = document.createElement("button");
      btn.className = "search-item";
      btn.innerHTML = `<span>${item.name[lang]}</span><small>${item.region[lang].split("•")[0].trim()}</small>`;
      btn.addEventListener("click", () => {
        state.selectedMuscleKey = key;
        state.selectedMesh = null;
        highlightMuscleByKey(key, true);
        renderMuscleCard();
        searchDrawer.classList.add("hidden");
      });
      searchResultsEl.appendChild(btn);
    });
  }

  document.getElementById("btn-search-toggle").addEventListener("click", () => {
    searchDrawer.classList.toggle("hidden");
    if (!searchDrawer.classList.contains("hidden")) {
      renderSearchResults(searchInput.value);
      searchInput.focus();
    }
  });

  searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  buildHeroicBody("male");
  applyLanguage("en");

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    if (bodyGroup) {
      bodyGroup.position.y = Math.sin(elapsed * 1.6) * 0.007;
    }
    pedestalRing.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.022);
    innerPedestalRing.scale.setScalar(1 - Math.sin(elapsed * 2.2) * 0.018);

    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + dt * 2.6);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    controls.update();
    updateTether();
    renderer.render(scene, camera);
  }

  animate();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
