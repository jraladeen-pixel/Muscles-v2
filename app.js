// 3D Heroic Muscle Atlas — Three.js Interactive T-Pose Male & Female Anatomy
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

  // Three.js Setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1.08, 4.35);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.set(0, 1.04, 0);
  controls.minDistance = 1.35;
  controls.maxDistance = 6.8;
  controls.maxPolarAngle = Math.PI * 0.92;
  controls.minPolarAngle = Math.PI * 0.08;

  // Cinematic 3-Point Studio Lighting (Heroic Sculpt)
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(2.4, 3.6, 3.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.25);
  rimLight.position.set(-2.8, 2.5, -2.8);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
  fillLight.position.set(-2.2, 0.8, 2.5);
  scene.add(fillLight);

  // Subtle Sci-Fi Pedestal Ring beneath feet
  const ringGeo = new THREE.RingGeometry(0.55, 0.62, 64);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
  const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
  pedestalRing.rotation.x = -Math.PI / 2;
  pedestalRing.position.y = 0.005;
  scene.add(pedestalRing);

  const innerDiscGeo = new THREE.CircleGeometry(0.55, 64);
  const innerDiscMat = new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.5 });
  const innerDisc = new THREE.Mesh(innerDiscGeo, innerDiscMat);
  innerDisc.rotation.x = -Math.PI / 2;
  innerDisc.position.y = 0.002;
  scene.add(innerDisc);

  // Procedural Muscle Striation Texture (realistic fibrous grain)
  function createMuscleFiberTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#b84a4a";
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 2) {
      const shade = 155 + Math.floor(Math.sin(y * 0.35) * 28 + (Math.random() - 0.5) * 22);
      ctx.fillStyle = `rgb(${shade}, ${Math.floor(shade * 0.34)}, ${Math.floor(shade * 0.36)})`;
      ctx.fillRect(0, y, 256, 1.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 3);
    return tex;
  }

  const fiberTexture = createMuscleFiberTexture();

  // Materials
  function makeMuscleMaterial(tintHex) {
    return new THREE.MeshPhysicalMaterial({
      color: tintHex,
      map: fiberTexture,
      roughness: 0.42,
      metalness: 0.06,
      clearcoat: 0.22,
      clearcoatRoughness: 0.38,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0.0
    });
  }

  const tendonMat = new THREE.MeshStandardMaterial({
    color: 0xd8dee9,
    roughness: 0.5,
    metalness: 0.05
  });

  const jointMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.55,
    metalness: 0.1
  });

  // Store interactive meshes for raycasting
  let bodyGroup = new THREE.Group();
  scene.add(bodyGroup);
  let interactiveMeshes = [];

  // Helper to create sculpted ellipsoid/capsule muscle bellies
  function addMusclePart(parent, {
    key,
    pos = [0, 0, 0],
    rot = [0, 0, 0],
    scale = [1, 1, 1],
    tint = 0xc94f54,
    mirrorX = false,
    geoType = "sphere"
  }) {
    const sides = mirrorX ? [-1, 1] : [1];
    sides.forEach((side) => {
      let geo;
      if (geoType === "cylinder") {
        geo = new THREE.CylinderGeometry(0.85, 1.0, 2.0, 24, 1);
      } else if (geoType === "box") {
        geo = new THREE.BoxGeometry(1.6, 1.6, 1.6, 4, 4, 4);
      } else {
        geo = new THREE.SphereGeometry(1, 28, 22);
      }

      const mat = makeMuscleMaterial(tint);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0] * side, pos[1], pos[2]);
      mesh.rotation.set(rot[0], rot[1] * side, rot[2] * side);
      mesh.scale.set(scale[0], scale[1], scale[2]);
      mesh.userData.muscleKey = key;
      mesh.userData.baseColor = new THREE.Color(tint);
      parent.add(mesh);
      interactiveMeshes.push(mesh);
    });
  }

  function addStaticPart(parent, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], mat = tendonMat, mirrorX = false }) {
    const sides = mirrorX ? [-1, 1] : [1];
    sides.forEach((side) => {
      const geo = new THREE.SphereGeometry(1, 20, 16);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0] * side, pos[1], pos[2]);
      mesh.rotation.set(rot[0], rot[1] * side, rot[2] * side);
      mesh.scale.set(scale[0], scale[1], scale[2]);
      parent.add(mesh);
    });
  }

  // Build Heroic T-Pose Male or Athletic Heroic T-Pose Female Anatomy
  function buildHeroicBody(gender) {
    // Clear previous
    scene.remove(bodyGroup);
    bodyGroup = new THREE.Group();
    interactiveMeshes = [];

    const isMale = gender === "male";

    // Proportions tuned for Heroic Superman-like Male vs Heroic Athletic Female (T-Pose)
    const shoulderX = isMale ? 0.255 : 0.205;
    const chestW = isMale ? 0.118 : 0.095;
    const chestD = isMale ? 0.088 : 0.078;
    const waistW = isMale ? 0.072 : 0.058;
    const hipW = isMale ? 0.078 : 0.088;
    const armScale = isMale ? 1.08 : 0.86;
    const legScale = isMale ? 1.05 : 0.96;
    const neckW = isMale ? 0.048 : 0.038;

    // Color variations for realistic anatomical separation
    const cDeep = isMale ? 0xb8434a : 0xc24b58;
    const cMid = isMale ? 0xcf5258 : 0xd65c68;
    const cBright = isMale ? 0xdc6266 : 0xe06c76;

    // --- 1. CRANIUM, JAW & NECK ---
    // Cranium base
    addStaticPart(bodyGroup, { pos: [0, 1.88, -0.005], scale: [0.074, 0.088, 0.086], mat: tendonMat });
    // Facial mask / chin structure
    addStaticPart(bodyGroup, { pos: [0, 1.825, 0.032], scale: [0.054, 0.062, 0.056], mat: tendonMat });

    // Temporalis (Temples / Upper Jaw)
    addMusclePart(bodyGroup, {
      key: "temporalis",
      pos: [0.066, 1.875, 0.015],
      rot: [0.1, 0, -0.1],
      scale: [0.018, 0.034, 0.036],
      tint: cMid,
      mirrorX: true
    });

    // Masseter (Jawline Angle)
    addMusclePart(bodyGroup, {
      key: "masseter",
      pos: [0.052, 1.805, 0.032],
      rot: [0.15, 0.2, -0.18],
      scale: [0.018, 0.028, 0.025],
      tint: cBright,
      mirrorX: true
    });

    // Sternocleidomastoid (Front/Side Neck)
    addMusclePart(bodyGroup, {
      key: "sternocleidomastoid",
      pos: [neckW * 0.72, 1.71, 0.026],
      rot: [0.22, 0.15, -0.26],
      scale: [0.019 * (isMale ? 1.15 : 0.92), 0.068, 0.022],
      tint: cBright,
      mirrorX: true
    });

    // Splenius Capitis & Scalenes (Rear/Side Neck)
    addMusclePart(bodyGroup, {
      key: "splenius_scalenes",
      pos: [neckW * 0.68, 1.72, -0.025],
      rot: [-0.15, 0, -0.12],
      scale: [0.024 * (isMale ? 1.15 : 0.92), 0.066, 0.026],
      tint: cDeep,
      mirrorX: true
    });

    // --- 2. TRAPEZIUS (UPPER, MID, LOWER) ---
    // Upper Trapezius (Heroic Collar Slope)
    addMusclePart(bodyGroup, {
      key: "upper_trapezius",
      pos: [isMale ? 0.115 : 0.095, 1.645, -0.028],
      rot: [0.18, 0, -0.48],
      scale: [isMale ? 0.088 : 0.068, isMale ? 0.036 : 0.027, isMale ? 0.044 : 0.035],
      tint: cMid,
      mirrorX: true
    });

    // Middle Trapezius & Rhomboids
    addMusclePart(bodyGroup, {
      key: "mid_trapezius",
      pos: [0.056, 1.54, -0.066],
      rot: [0, 0.15, 0],
      scale: [0.056, 0.068, 0.026],
      tint: cBright,
      mirrorX: true
    });

    // Lower Trapezius
    addMusclePart(bodyGroup, {
      key: "lower_trapezius",
      pos: [0.036, 1.42, -0.062],
      rot: [0.12, 0.1, 0.24],
      scale: [0.042, 0.082, 0.022],
      tint: cDeep,
      mirrorX: true
    });

    // --- 3. CHEST (CLAVICULAR & STERNAL PECTORALS) & SERRATUS ---
    // Clavicular Head (Upper Chest)
    addMusclePart(bodyGroup, {
      key: "pectoralis_clavicular",
      pos: [chestW * 0.78, 1.585, chestD * 0.76],
      rot: [-0.22, 0.25, -0.18],
      scale: [chestW * 0.82, 0.032, 0.034],
      tint: cBright,
      mirrorX: true
    });

    // Sternal Head (Main Chest Plate)
    addMusclePart(bodyGroup, {
      key: "pectoralis_sternal",
      pos: [chestW * 0.78, 1.515, chestD * 0.85],
      rot: [0.08, 0.22, 0.05],
      scale: [chestW * 0.88, isMale ? 0.066 : 0.058, isMale ? 0.042 : 0.046],
      tint: cMid,
      mirrorX: true
    });

    // Serratus Anterior (Rib Finger Strips)
    for (let i = 0; i < 3; i++) {
      addMusclePart(bodyGroup, {
        key: "serratus_anterior",
        pos: [chestW * 1.12 - i * 0.008, 1.435 - i * 0.032, 0.026 - i * 0.005],
        rot: [0, 0.35, -0.42],
        scale: [0.024, 0.013, 0.034],
        tint: cBright,
        mirrorX: true
      });
    }

    // --- 4. BACK (LATS & ERECTOR SPINAE) ---
    // Latissimus Dorsi (Heroic V-Taper Wings)
    addMusclePart(bodyGroup, {
      key: "latissimus_dorsi",
      pos: [isMale ? 0.125 : 0.102, 1.43, -0.036],
      rot: [0.08, -0.25, 0.22],
      scale: [isMale ? 0.068 : 0.052, 0.135, 0.042],
      tint: cMid,
      mirrorX: true
    });

    // Erector Spinae (Lower Back Twin Columns)
    addMusclePart(bodyGroup, {
      key: "erector_spinae",
      pos: [0.032, 1.24, -0.054],
      rot: [-0.06, 0, 0],
      scale: [0.028, 0.115, 0.028],
      tint: cBright,
      mirrorX: true
    });

    // --- 5. CORE (UPPER ABS, LOWER ABS, OBLIQUES) ---
    // Upper Rectus Abdominis (2 rows of upper blocks)
    [1.385, 1.32].forEach((yPos, idx) => {
      addMusclePart(bodyGroup, {
        key: "rectus_abdominis_upper",
        pos: [0.032, yPos, 0.066 - idx * 0.002],
        rot: [0.04, 0.1, 0],
        scale: [0.03, 0.028, 0.022],
        tint: cBright,
        mirrorX: true
      });
    });

    // Lower Rectus Abdominis
    [1.255, 1.185].forEach((yPos, idx) => {
      addMusclePart(bodyGroup, {
        key: "rectus_abdominis_lower",
        pos: [0.028, yPos, 0.063 - idx * 0.004],
        rot: [-0.05, 0.08, 0],
        scale: [0.028, 0.032 - idx * 0.003, 0.02],
        tint: cMid,
        mirrorX: true
      });
    });

    // External & Internal Obliques (Side Waist)
    addMusclePart(bodyGroup, {
      key: "obliques",
      pos: [waistW * 1.12, 1.27, 0.015],
      rot: [0.05, 0.1, -0.08],
      scale: [0.034, 0.105, 0.054],
      tint: cDeep,
      mirrorX: true
    });

    // --- 6. SHOULDERS & ROTATOR CUFF (T-POSE) ---
    const shY = 1.595;
    // Anterior Deltoid (Front Cap)
    addMusclePart(bodyGroup, {
      key: "anterior_deltoid",
      pos: [shoulderX, shY - 0.005, 0.032],
      rot: [0.15, 0.25, 0],
      scale: [0.056 * armScale, 0.046 * armScale, 0.042 * armScale],
      tint: cBright,
      mirrorX: true
    });

    // Lateral Deltoid (Outer Cap)
    addMusclePart(bodyGroup, {
      key: "lateral_deltoid",
      pos: [shoulderX + 0.022, shY + 0.01, -0.002],
      rot: [0, 0, -0.15],
      scale: [0.064 * armScale, 0.048 * armScale, 0.046 * armScale],
      tint: cMid,
      mirrorX: true
    });

    // Posterior Deltoid (Rear Cap)
    addMusclePart(bodyGroup, {
      key: "posterior_deltoid",
      pos: [shoulderX, shY - 0.005, -0.036],
      rot: [-0.15, -0.25, 0],
      scale: [0.056 * armScale, 0.044 * armScale, 0.04 * armScale],
      tint: cDeep,
      mirrorX: true
    });

    // Infraspinatus & Teres Major/Minor (Rear Shoulder Blade Tie-In)
    addMusclePart(bodyGroup, {
      key: "infraspinatus_teres",
      pos: [shoulderX - 0.068, shY - 0.045, -0.052],
      rot: [0.1, -0.2, 0.35],
      scale: [0.052 * armScale, 0.034 * armScale, 0.026 * armScale],
      tint: cBright,
      mirrorX: true
    });

    // --- 7. ARMS IN HORIZONTAL T-POSE (BICEPS, BRACHIALIS, TRICEPS, FOREARMS) ---
    const upperArmX = shoulderX + 0.145 * armScale;
    const elbowX = shoulderX + 0.275 * armScale;
    const forearmX = shoulderX + 0.395 * armScale;
    const handX = shoulderX + 0.515 * armScale;

    // Biceps Long Head (Outer/Upper Peak in T-Pose)
    addMusclePart(bodyGroup, {
      key: "biceps_long_head",
      pos: [upperArmX, shY + 0.014, 0.024],
      rot: [0, 0.08, 0],
      scale: [0.095 * armScale, 0.032 * armScale, 0.03 * armScale],
      tint: cBright,
      mirrorX: true
    });

    // Biceps Short Head (Inner Biceps Belly)
    addMusclePart(bodyGroup, {
      key: "biceps_short_head",
      pos: [upperArmX - 0.005, shY - 0.006, 0.028],
      rot: [0, -0.06, 0],
      scale: [0.09 * armScale, 0.028 * armScale, 0.028 * armScale],
      tint: cMid,
      mirrorX: true
    });

    // Brachialis (Deep Lateral Wedge between Biceps & Triceps)
    addMusclePart(bodyGroup, {
      key: "brachialis",
      pos: [upperArmX + 0.015, shY + 0.018, 0.002],
      rot: [0, 0, 0],
      scale: [0.082 * armScale, 0.026 * armScale, 0.028 * armScale],
      tint: cDeep,
      mirrorX: true
    });

    // Triceps Long Head (Lower/Inner Sweep in T-Pose)
    addMusclePart(bodyGroup, {
      key: "triceps_long_head",
      pos: [upperArmX - 0.008, shY - 0.018, -0.022],
      rot: [0, 0, 0],
      scale: [0.098 * armScale, 0.034 * armScale, 0.032 * armScale],
      tint: cMid,
      mirrorX: true
    });

    // Triceps Lateral & Medial Heads (Outer Horseshoe)
    addMusclePart(bodyGroup, {
      key: "triceps_lateral_medial",
      pos: [upperArmX + 0.012, shY + 0.004, -0.028],
      rot: [0, 0, 0],
      scale: [0.092 * armScale, 0.03 * armScale, 0.028 * armScale],
      tint: cBright,
      mirrorX: true
    });

    // Elbow joint tendon cap
    addStaticPart(bodyGroup, { pos: [elbowX, shY, 0], scale: [0.032, 0.028, 0.028], mat: jointMat, mirrorX: true });

    // Brachioradialis & Forearm Extensors (Top/Outer Forearm)
    addMusclePart(bodyGroup, {
      key: "brachioradialis_extensors",
      pos: [forearmX - 0.01, shY + 0.011, 0.004],
      rot: [0, 0, 0],
      scale: [0.105 * armScale, 0.027 * armScale, 0.028 * armScale],
      tint: cBright,
      mirrorX: true
    });

    // Forearm Flexors (Inner/Bottom Forearm)
    addMusclePart(bodyGroup, {
      key: "forearm_flexors",
      pos: [forearmX - 0.012, shY - 0.011, 0.008],
      rot: [0, 0, 0],
      scale: [0.102 * armScale, 0.026 * armScale, 0.027 * armScale],
      tint: cDeep,
      mirrorX: true
    });

    // Hands (T-Pose open athletic hands)
    addStaticPart(bodyGroup, { pos: [handX, shY, 0.005], scale: [0.052, 0.016, 0.034], mat: tendonMat, mirrorX: true });

    // --- 8. GLUTES & HIP ---
    // Gluteus Maximus
    addMusclePart(bodyGroup, {
      key: "gluteus_maximus",
      pos: [hipW * 0.68, 1.05, -0.048],
      rot: [0.08, -0.18, 0],
      scale: [hipW * 0.72, 0.088, 0.058],
      tint: cMid,
      mirrorX: true
    });

    // Gluteus Medius & Minimus (Upper/Outer Hip Shelf)
    addMusclePart(bodyGroup, {
      key: "gluteus_medius",
      pos: [hipW * 0.96, 1.135, -0.024],
      rot: [0, -0.25, -0.15],
      scale: [0.038 * (isMale ? 1.0 : 1.14), 0.058, 0.048],
      tint: cBright,
      mirrorX: true
    });

    // Hip Flexors (Iliopsoas & TFL)
    addMusclePart(bodyGroup, {
      key: "hip_flexors_tfl",
      pos: [hipW * 0.92, 1.11, 0.038],
      rot: [0.15, 0.25, -0.18],
      scale: [0.032, 0.068, 0.034],
      tint: cDeep,
      mirrorX: true
    });

    // --- 9. UPPER LEGS (QUADS, ADDUCTORS, HAMSTRINGS) ---
    const thighX = isMale ? 0.105 : 0.102;

    // Adductors (Inner Thigh)
    addMusclePart(bodyGroup, {
      key: "adductors",
      pos: [thighX * 0.56, 0.88, 0.004],
      rot: [0, 0, 0.14],
      scale: [0.038 * legScale, 0.155, 0.048 * legScale],
      tint: cDeep,
      mirrorX: true
    });

    // Rectus Femoris (Central Quad)
    addMusclePart(bodyGroup, {
      key: "rectus_femoris",
      pos: [thighX, 0.84, 0.046],
      rot: [0.04, 0, 0],
      scale: [0.036 * legScale, 0.175, 0.034 * legScale],
      tint: cBright,
      mirrorX: true
    });

    // Vastus Lateralis (Outer Quad Sweep)
    addMusclePart(bodyGroup, {
      key: "vastus_lateralis",
      pos: [thighX + 0.036 * legScale, 0.83, 0.015],
      rot: [0.02, 0.1, -0.05],
      scale: [0.042 * legScale, 0.175, 0.048 * legScale],
      tint: cMid,
      mirrorX: true
    });

    // Vastus Medialis (VMO Inner Knee Teardrop)
    addMusclePart(bodyGroup, {
      key: "vastus_medialis",
      pos: [thighX - 0.028 * legScale, 0.72, 0.034],
      rot: [0.05, -0.15, 0.12],
      scale: [0.032 * legScale, 0.088, 0.034 * legScale],
      tint: cBright,
      mirrorX: true
    });

    // Hamstrings (Biceps Femoris & Semitendinosus)
    addMusclePart(bodyGroup, {
      key: "hamstrings",
      pos: [thighX, 0.84, -0.042],
      rot: [-0.03, 0, 0],
      scale: [0.054 * legScale, 0.175, 0.044 * legScale],
      tint: cDeep,
      mirrorX: true
    });

    // Knee Joint Tendon Complex
    addStaticPart(bodyGroup, { pos: [thighX, 0.59, 0.012], scale: [0.044, 0.042, 0.046], mat: tendonMat, mirrorX: true });

    // --- 10. LOWER LEGS (TIBIALIS ANTERIOR, GASTROCNEMIUS, SOLEUS) ---
    // Tibialis Anterior (Front Shin)
    addMusclePart(bodyGroup, {
      key: "tibialis_anterior",
      pos: [thighX + 0.012, 0.37, 0.028],
      rot: [0.02, 0.1, 0],
      scale: [0.024 * legScale, 0.145, 0.026 * legScale],
      tint: cBright,
      mirrorX: true
    });

    // Gastrocnemius (Upper Diamond Calf)
    addMusclePart(bodyGroup, {
      key: "gastrocnemius",
      pos: [thighX, 0.43, -0.032],
      rot: [-0.04, 0, 0],
      scale: [0.046 * legScale, 0.105, 0.042 * legScale],
      tint: cMid,
      mirrorX: true
    });

    // Soleus (Lower & Deep Calf)
    addMusclePart(bodyGroup, {
      key: "soleus",
      pos: [thighX, 0.29, -0.022],
      rot: [-0.02, 0, 0],
      scale: [0.038 * legScale, 0.115, 0.034 * legScale],
      tint: cDeep,
      mirrorX: true
    });

    // Achilles Tendon & Feet
    addStaticPart(bodyGroup, { pos: [thighX, 0.12, -0.02], scale: [0.022, 0.075, 0.024], mat: tendonMat, mirrorX: true });
    addStaticPart(bodyGroup, { pos: [thighX, 0.035, 0.038], scale: [0.038, 0.028, 0.095], mat: tendonMat, mirrorX: true });

    scene.add(bodyGroup);

    // Re-apply selection highlight if a muscle was already selected
    if (state.selectedMuscleKey) {
      highlightMuscleByKey(state.selectedMuscleKey, false);
    }
  }

  // Highlight all meshes matching muscleKey (both left & right sides glow subtly, tapped mesh gets anchor)
  function highlightMuscleByKey(muscleKey, resetCameraFocus = false) {
    const accentHex = state.gender === "male" ? 0x38bdf8 : 0xf472b6;
    let firstMatchedMesh = null;

    interactiveMeshes.forEach((m) => {
      if (m.userData.muscleKey === muscleKey) {
        if (!firstMatchedMesh) firstMatchedMesh = m;
        m.material.emissive.setHex(accentHex);
        m.material.emissiveIntensity = 0.58;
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
      // Orient camera to front or back depending on Z position of muscle
      const isBackMuscle = worldCenter.z < -0.015;
      animateCameraTo(
        new THREE.Vector3(worldCenter.x * 0.35, worldCenter.y, isBackMuscle ? -2.75 : 2.75),
        new THREE.Vector3(0, worldCenter.y, 0)
      );
    }
  }

  // Render Muscle Card & Ranked Exercise List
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

  // Raycasting for Tap / Click Selection (distinguishing tap vs drag)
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

    // Only treat clean taps/clicks as muscle selections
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

  // Artistic 3D-to-2D Tether Line Updater
  function hideTether() {
    tetherSvg.style.opacity = "0";
  }

  function updateTether() {
    if (!state.selectedMuscleKey || !state.selectedMesh || muscleCard.classList.contains("hidden")) {
      hideTether();
      return;
    }

    // Project 3D hit point on muscle to 2D screen coordinates
    const worldPt = state.localHitPoint.clone();
    state.selectedMesh.localToWorld(worldPt);
    const projected = worldPt.project(camera);

    const sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;

    // Card anchor point (top-center on mobile, left/right edge on desktop)
    const cardRect = muscleCard.getBoundingClientRect();
    let cx, cy;

    if (window.innerWidth >= 768) {
      cx = state.lang === "ar" ? cardRect.right : cardRect.left;
      cy = cardRect.top + 36;
    } else {
      cx = cardRect.left + cardRect.width * 0.5;
      cy = cardRect.top;
    }

    // Create sleek 2-segment angled sci-fi elbow callout line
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

  // Smooth Camera Transitions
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
    front: { pos: new THREE.Vector3(0, 1.08, 4.35), target: new THREE.Vector3(0, 1.04, 0) },
    back: { pos: new THREE.Vector3(0, 1.08, -4.35), target: new THREE.Vector3(0, 1.04, 0) },
    head: { pos: new THREE.Vector3(0.25, 1.78, 1.55), target: new THREE.Vector3(0, 1.74, 0) },
    legs: { pos: new THREE.Vector3(0.2, 0.58, 2.35), target: new THREE.Vector3(0, 0.55, 0) },
    reset: { pos: new THREE.Vector3(0, 1.08, 4.35), target: new THREE.Vector3(0, 1.04, 0) }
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

  // Gender Tab Switching (Male = Bluish, Female = Pinkish, Dark Background)
  function setGender(gender) {
    state.gender = gender;
    document.body.classList.remove("theme-male", "theme-female");
    document.body.classList.add(gender === "male" ? "theme-male" : "theme-female");

    document.getElementById("tab-male").classList.toggle("active", gender === "male");
    document.getElementById("tab-female").classList.toggle("active", gender === "female");

    const accentHex = gender === "male" ? 0x38bdf8 : 0xf472b6;
    rimLight.color.setHex(accentHex);
    ringMat.color.setHex(accentHex);

    // Preserve currently selected muscle key across gender switch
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

  // Gym vs Home Switcher
  document.querySelectorAll(".env-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.env = btn.dataset.env;
      document.querySelectorAll(".env-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMuscleCard();
    });
  });

  // Close Card Button
  document.getElementById("btn-close-card").addEventListener("click", () => {
    state.selectedMuscleKey = null;
    state.selectedMesh = null;
    highlightMuscleByKey(null, false);
    renderMuscleCard();
  });

  // Bilingual Toggle (English / Arabic with RTL support)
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

  // Muscle Search Drawer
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

  // Window Resize
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Initialize Body & Animation Loop
  buildHeroicBody("male");
  applyLanguage("en");

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    // Subtle heroic breathing & floating energy ring
    if (bodyGroup) {
      bodyGroup.position.y = Math.sin(elapsed * 1.6) * 0.008;
    }
    pedestalRing.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.025);

    // Smooth camera transitions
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

  // Register Service Worker for Offline iPhone PWA Support
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
