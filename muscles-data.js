// Detailed Granular Muscle Database (46 distinct anatomical groups, EN + AR)
// Each exercise list is ordered from #1 (Best overall hypertrophic/mechanical stimulus) to #4.

const UI_STRINGS = {
  en: {
    badge: "3D HEROIC ANATOMY",
    title: "Muscle Atlas",
    langBtn: "عربي",
    maleTab: "Male",
    femaleTab: "Female",
    searchPlaceholder: "Search any muscle (e.g., Masseter, Rear Delt, Soleus)...",
    hint: "Tap any muscle on the 3D body • Drag to rotate • Pinch to zoom",
    gymTab: "Gym (1 = Best)",
    homeTab: "Home (1 = Best)",
    camFront: "Front",
    camBack: "Back",
    camHead: "Head & Neck",
    camLegs: "Legs",
    camReset: "Reset",
    bestTag: "#1 BEST"
  },
  ar: {
    badge: "تشريح ثلاثي الأبعاد",
    title: "أطلس العضلات",
    langBtn: "EN",
    maleTab: "رجل",
    femaleTab: "امرأة",
    searchPlaceholder: "ابحث عن أي عضلة (مثل: الفك، الكتف الخلفي، السمانة)...",
    hint: "اضغط على أي عضلة في الجسم • اسحب للتدوير • قرّب للتكبير",
    gymTab: "النادي (١ = الأفضل)",
    homeTab: "المنزل (١ = الأفضل)",
    camFront: "أمام",
    camBack: "خلف",
    camHead: "الرأس والرقبة",
    camLegs: "الأرجل",
    camReset: "إعادة",
    bestTag: "١# الأفضل"
  }
};

const MUSCLE_DB = {
  temporalis: {
    region: { en: "HEAD & JAW • CRANIAL", ar: "الرأس والفك • جانبي" },
    name: { en: "Temporalis", ar: "العضلة الصدغية (Temporalis)" },
    sub: { en: "Upper Jaw & Temple Elevator", ar: "رافعة الفك العلوي والصدغ" },
    fn: {
      en: "Elevates and retracts the mandible during jaw closure and clenching.",
      ar: "ترفع الفك السفلي وتسحبه للخلف أثناء إغلاق الفم والمضغ."
    },
    gym: [
      { name: { en: "Controlled Jaw Clench Isometric (Mouthguard)", ar: "عضّ متساوي القياس مع واقي أسنان" }, cue: { en: "5 sec holds, light-moderate tension", ar: "ثبات ٥ ثوانٍ بضغط خفيف إلى متوسط" } },
      { name: { en: "Resisted Jaw Opening (Hand Resistance)", ar: "فتح الفك بمقاومة اليد" }, cue: { en: "Slow eccentric control under chin", ar: "تحكم بطيء أسفل الذقن" } },
      { name: { en: "Mandibular Retraction Holds", ar: "سحب الفك للخلف مع الثبات" }, cue: { en: "Keep neck neutral, 10 reps", ar: "حافظ على استقامة الرقبة، ١٠ تكرارات" } }
    ],
    home: [
      { name: { en: "Mastic Gum / Hard Chewing Protocol", ar: "مضغ علكة صلبة (المستكة)" }, cue: { en: "Equal time on left & right sides", ar: "وقت متساوٍ للجانبين الأيمن والأيسر" } },
      { name: { en: "Thumb-Under-Chin Resistance", ar: "مقاومة الإبهام أسفل الذقن" }, cue: { en: "3 sets × 12 controlled reps", ar: "٣ مجموعات × ١٢ تكراراً" } },
      { name: { en: "Isometric Bite Hold", ar: "ثبات العضّ الخفيف" }, cue: { en: "Avoid excessive TMJ strain", ar: "تجنب الضغط الزائد على مفصل الفك" } }
    ]
  },

  masseter: {
    region: { en: "HEAD & JAW • MANDIBULAR", ar: "الرأس والفك • زاوية الفك" },
    name: { en: "Masseter", ar: "العضلة الماضغة (Masseter)" },
    sub: { en: "Primary Jawline & Chewing Muscle", ar: "عضلة زاوية الفك الأساسية" },
    fn: {
      en: "Primary powerhouse muscle that elevates the mandible and defines the lower lateral jawline.",
      ar: "العضلة الرئيسية المسؤولة عن إغلاق الفك وإبراز عرض وزاوية الفك السفلي."
    },
    gym: [
      { name: { en: "Silicone Jaw Exerciser Bite Reps", ar: "تمارين العضّ بأداة السيليكون" }, cue: { en: "Use molar teeth, 3 × 15 slow reps", ar: "استخدم الأضراس الخلفية، ٣ × ١٥ تكراراً" } },
      { name: { en: "Isometric Bite Hold (Mouthguard)", ar: "ثبات العضّ بواقي الفم" }, cue: { en: "8 sec hold × 6 reps", ar: "ثبات ٨ ثوانٍ × ٦ تكرارات" } },
      { name: { en: "Resisted Lateral Jaw Shift", ar: "تحريك الفك جانبياً بمقاومة" }, cue: { en: "Gentle fingertip resistance", ar: "مقاومة خفيفة بأطراف الأصابع" } }
    ],
    home: [
      { name: { en: "Mastic Gum Bilateral Chewing", ar: "مضغ المستكة بالتساوي" }, cue: { en: "15 mins per side, controlled pace", ar: "١٥ دقيقة لكل جانب بوتيرة هادئة" } },
      { name: { en: "Fist-Under-Chin Jaw Press", ar: "ضغط الفك مقابل قبضة اليد" }, cue: { en: "3 sets × 12 slow reps", ar: "٣ مجموعات × ١٢ تكراراً بطيئاً" } },
      { name: { en: "Chin-Tuck + Clench Hold", ar: "سحب الذقن مع ثبات خفيف" }, cue: { en: "Aligns jaw & deep neck stabilizers", ar: "ينسّق الفك مع عضلات الرقبة" } }
    ]
  },

  sternocleidomastoid: {
    region: { en: "NECK • ANTEROLATERAL", ar: "الرقبة • أمامي جانبي" },
    name: { en: "Sternocleidomastoid (SCM)", ar: "العضلة القصية الترقوية الخشائية" },
    sub: { en: "Front & Side Neck Flexor/Rotator", ar: "عضلة ثني وتدوير الرقبة الأمامية" },
    fn: {
      en: "Flexes the neck forward when both sides contract and rotates the head to the opposite side unilaterally.",
      ar: "تثني الرقبة للأمام عند انقباض الجانبين وتدير الرأس للجهة المقابلة."
    },
    gym: [
      { name: { en: "Neck Harness Front & Lateral Flexion", ar: "ثني الرقبة الأمامي والجانبي بالحزام" }, cue: { en: "Light weight, strict 3-sec eccentric", ar: "وزن خفيف ونزول بطيء ٣ ثوانٍ" } },
      { name: { en: "Plate-Loaded Supine Neck Curl", ar: "تمرين ثني الرقبة المستلقي بقرص وزن" }, cue: { en: "Tuck chin to chest smoothly", ar: "قرّب الذقن إلى الصدر بسلاسة" } },
      { name: { en: "Cable Lateral Neck Flexion", ar: "ميلان الرقبة الجانبي بالكابل" }, cue: { en: "Use padded head strap, high reps", ar: "استخدم حزام رأس مبطن وتكرارات عالية" } },
      { name: { en: "4-Way Neck Machine Flexion", ar: "جهاز الرقبة رباعي الاتجاهات" }, cue: { en: "Controlled range, zero jerking", ar: "مدى حركي منضبط دون اندفاع" } }
    ],
    home: [
      { name: { en: "Supine Chin-to-Chest Neck Curls", ar: "ثني الرقبة مستلقياً على السرير" }, cue: { en: "3 sets × 15-20 slow reps", ar: "٣ مجموعات × ١٥-٢٠ تكراراً بطيئاً" } },
      { name: { en: "Side-Lying Lateral Neck Raises", ar: "رفع الرأس الجانبي مستلقياً على الجنب" }, cue: { en: "Pause 1 sec at top, both sides", ar: "توقف ثانية في الأعلى لكل جانب" } },
      { name: { en: "Hand-Resisted Isometric Neck Press", ar: "ضغط الرقبة الثابت ضد اليد" }, cue: { en: "Front & side holds, 10 sec each", ar: "ثبات أمامي وجانبي ١٠ ثوانٍ" } },
      { name: { en: "Towel-Resisted Neck Flexion", ar: "ثني الرقبة بمقاومة المنشفة" }, cue: { en: "Wrap towel behind head, pull gently", ar: "لف المنشفة خلف الرأس واسحب برفق" } }
    ]
  },

  splenius_scalenes: {
    region: { en: "NECK • POSTERIOR & DEEP LATERAL", ar: "الرقبة • خلفي وعميق" },
    name: { en: "Splenius Capitis & Scalenes", ar: "العضلة الطحالية والأخمعية (الرقبة الخلفية)" },
    sub: { en: "Rear Neck Extensors & Posture Stabilizers", ar: "باسطات الرقبة الخلفية ومثبتات القوام" },
    fn: {
      en: "Extends the head and neck backward, stabilizes cervical spine posture, and assists rib elevation.",
      ar: "تمد الرأس والرقبة للخلف وتثبت الفقرات العنقية وتحافظ على استقامة القوام."
    },
    gym: [
      { name: { en: "Neck Harness Neck Extensions", ar: "مد الرقبة للخلف بحزام الرقبة" }, cue: { en: "Full stretch at bottom, pause at top", ar: "إطالة كاملة بالأسفل وثبات بالأعلى" } },
      { name: { en: "Prone Bench Plate Neck Extension", ar: "مد الرقبة على البنش بقرص وزن" }, cue: { en: "Hold padded plate on back of head", ar: "ثبّت القرص المبطن خلف الرأس" } },
      { name: { en: "Cable Cervical Extension", ar: "مد الرقبة الخلفي بالكابل" }, cue: { en: "15-20 controlled reps", ar: "١٥-٢٠ تكراراً بتحكم كامل" } },
      { name: { en: "Farmer's Walk with Cervical Retraction", ar: "مشي المزارع مع سحب الرقبة للخلف" }, cue: { en: "Heavy dumbbells, tall neutral neck", ar: "دمبل ثقيل مع إبقاء الرقبة مستقيمة" } }
    ],
    home: [
      { name: { en: "Prone Off-Bed Neck Extensions", ar: "مد الرقبة للخلف على حافة السرير" }, cue: { en: "3 sets × 20 slow reps", ar: "٣ مجموعات × ٢٠ تكراراً بطيئاً" } },
      { name: { en: "Towel-Resisted Rear Neck Extension", ar: "مد الرقبة الخلفي بمقاومة المنشفة" }, cue: { en: "Hold towel ends forward, extend back", ar: "امسك طرفي المنشفة للأمام وادفع للخلف" } },
      { name: { en: "Wall Isometric Head Press", ar: "ضغط مؤخرة الرأس على الجدار" }, cue: { en: "4 × 15 sec holds, chin tucked", ar: "٤ × ١٥ ثانية مع سحب الذقن" } },
      { name: { en: "Wrestler's Neck Bridge (Assisted)", ar: "جسر الرقبة بمساعدة اليدين" }, cue: { en: "Support weight with hands/arms", ar: "ادعم وزن الجسم باليدين دائماً" } }
    ]
  },

  upper_trapezius: {
    region: { en: "SHOULDER & NECK • UPPER BACK", ar: "الكتف والرقبة • أعلى الظهر" },
    name: { en: "Upper Trapezius", ar: "الترابيس العلوي (Upper Trapezius)" },
    sub: { en: "Scapular Elevator & Collar Muscle", ar: "عضلة رفع لوح الكتف والياقة" },
    fn: {
      en: "Elevates the shoulder girdle (shrugging) and upwardly rotates the scapula.",
      ar: "ترفع حزام الكتف للأعلى وتدعم تدوير لوح الكتف."
    },
    gym: [
      { name: { en: "Barbell / Trap-Bar Shrugs", ar: "هز الأكتاف بالبار أو التراب بار" }, cue: { en: "2-sec squeeze at top, no rolling", ar: "عصر ثانيتين بالأعلى دون تدوير الكتف" } },
      { name: { en: "Incline Bench Dumbbell Shrugs", ar: "هز الأكتاف بالدمبل على بنش مائل" }, cue: { en: "Aligns pull with upper trap fibers", ar: "يطابق زاوية ألياف الترابيس العلوي" } },
      { name: { en: "Cable Behind-the-Back Shrugs", ar: "هز الأكتاف بالكابل خلف الظهر" }, cue: { en: "Constant tension throughout", ar: "شد مستمر طوال الحركة" } },
      { name: { en: "Heavy Farmer's Carries", ar: "مشي المزارع بأوزان ثقيلة" }, cue: { en: "Deep loaded stretch + isometric hold", ar: "إطالة وثبات قوي تحت الحمل" } }
    ],
    home: [
      { name: { en: "Backpack / Loaded Bag Shrugs", ar: "هز الأكتاف بحقيبة محملة بالأوزان" }, cue: { en: "3-sec peak contraction each rep", ar: "انقباض ٣ ثوانٍ في كل تكرار" } },
      { name: { en: "Pike Push-Up Scapular Shrugs", ar: "هز الأكتاف بوضعية البايك" }, cue: { en: "Drive shoulders toward ears under load", ar: "ادفع الكتفين نحو الأذنين" } },
      { name: { en: "Towel Isometric Overhead Shrug", ar: "هز الأكتاف الثابت بالمنشفة" }, cue: { en: "Pull towel apart while shrugging up", ar: "اسحب المنشفة للخارج مع رفع الكتفين" } },
      { name: { en: "Water Jug Farmer's Walk", ar: "المشي مع حمل عبوات مياه ثقيلة" }, cue: { en: "Walk 45 sec × 4 sets", ar: "امشِ ٤٥ ثانية × ٤ مجموعات" } }
    ]
  },

  mid_trapezius: {
    region: { en: "UPPER BACK • SCAPULAR", ar: "أعلى الظهر • بين اللوحين" },
    name: { en: "Middle Trapezius & Rhomboids", ar: "الترابيس الأوسط والمعينيات (Rhomboids)" },
    sub: { en: "Scapular Retractors (Mid-Back Thickness)", ar: "عضلات ضم لوحي الكتف وسماكة الظهر" },
    fn: {
      en: "Retracts (pulls together) the shoulder blades toward the spine and stabilizes posture.",
      ar: "تسحب لوحي الكتف معاً نحو العمود الفقري وتعطي سماكة لمنتصف الظهر."
    },
    gym: [
      { name: { en: "Chest-Supported T-Bar / Machine Row", ar: "تجديف مدعوم الصدر بالماكينة أو التي بار" }, cue: { en: "Wide grip, drive elbows out & squeeze", ar: "قبضة واسعة وعصر لوحي الكتف" } },
      { name: { en: "Seated Cable Row (Wide Neutral Grip)", ar: "تجديف الكابل الجالس بقبضة واسعة" }, cue: { en: "Pull to lower chest, pause 1 sec", ar: "اسحب لأسفل الصدر وتوقف ثانية" } },
      { name: { en: "Incline Dumbbell Kelso Shrugs", ar: "هز الكتف الخلفي بالدمبل على بنش مائل" }, cue: { en: "Keep arms straight, retract scapulae only", ar: "أبقِ الذراعين مستقيمين وضم اللوحين فقط" } },
      { name: { en: "Bent-Over Barbell Row", ar: "تجديف البار المنحني" }, cue: { en: "45° torso angle, full stretch", ar: "ميلان الجذع ٤٥ درجة وإطالة كاملة" } }
    ],
    home: [
      { name: { en: "Inverted Table / Doorway Row", ar: "التجديف العكسي أسفل طاولة متينة" }, cue: { en: "Chest to edge, squeeze shoulder blades", ar: "ارفع الصدر للحافة واعصر اللوحين" } },
      { name: { en: "Prone Floor T-Raises", ar: "رفع الذراعين حرف T على الأرض" }, cue: { en: "Thumbs up, hold 2 sec at top", ar: "الإبهام للأعلى وثبات ثانيتين" } },
      { name: { en: "Doorframe Scapular Rows", ar: "سحب الجسم على إطار الباب" }, cue: { en: "Focus on pinching upper back", ar: "ركز على تقريب لوحي الكتف" } },
      { name: { en: "Loaded Backpack Bent-Over Row", ar: "تجديف منحني بحقيبة ظهر محملة" }, cue: { en: "4 sets × 12-15 controlled reps", ar: "٤ مجموعات × ١٢-١٥ تكراراً" } }
    ]
  },

  lower_trapezius: {
    region: { en: "MID BACK • LOWER SCAPULAR", ar: "منتصف الظهر • أسفل اللوحين" },
    name: { en: "Lower Trapezius", ar: "الترابيس السفلي (Lower Trapezius)" },
    sub: { en: "Scapular Depressor & Overhead Stabilizer", ar: "خافض لوح الكتف ومثبت الرفع العلوي" },
    fn: {
      en: "Depresses the shoulder blades downward and stabilizes the scapula during overhead motion.",
      ar: "يسحب لوحي الكتف للأسفل ويثبت الكتف أثناء رفع الذراعين فوق الرأس."
    },
    gym: [
      { name: { en: "Incline Bench Dumbbell Y-Raises", ar: "رفع الدمبل حرف Y على بنش مائل" }, cue: { en: "30° incline, thumbs up, light weight", ar: "ميلان ٣٠ درجة وإبهام للأعلى" } },
      { name: { en: "Cable Y-Raise (Low Pulley)", ar: "سحب الكابل حرف Y من الأسفل" }, cue: { en: "Cross cables, finish in overhead Y", ar: "قاطع الكابلين وانتهِ بشكل حرف Y" } },
      { name: { en: "Straight-Arm Lat Pulldown (High Pause)", ar: "سحب علوي بذراعين مستقيمتين" }, cue: { en: "Depress shoulders down away from ears", ar: "اخفض الكتفين بعيداً عن الأذنين" } },
      { name: { en: "Dip Bar Scapular Depressions", ar: "خفض الكتفين على متوازي المتوازي" }, cue: { en: "Lock elbows, push body tall", ar: "اقفل المرفقين وادفع الجسم للأعلى" } }
    ],
    home: [
      { name: { en: "Prone Floor Y-Raises", ar: "رفع الذراعين حرف Y مستلقياً على البطن" }, cue: { en: "3 sets × 15 reps, 2-sec top hold", ar: "٣ مجموعات × ١٥ تكراراً مع ثبات" } },
      { name: { en: "Wall Slides with Lift-Off", ar: "انزلاق الذراعين على الجدار مع الرفع" }, cue: { en: "Keep lower back flat against wall", ar: "ألصق أسفل الظهر بالجدار" } },
      { name: { en: "Chair / Countertop Scapular Dips", ar: "خفض الكتفين بين كرسيين" }, cue: { en: "Push shoulders down smoothly", ar: "ادفع الكتفين للأسفل بسلاسة" } },
      { name: { en: "Prone Swimmers", ar: "تمرين السباحة الأرضي" }, cue: { en: "Slow controlled shoulder circles", ar: "دوائر كتف بطيئة ومنضبطة" } }
    ]
  },

  pectoralis_clavicular: {
    region: { en: "CHEST • UPPER PECTORAL", ar: "الصدر • الصدر العلوي" },
    name: { en: "Pectoralis Major (Clavicular Head)", ar: "الصدر العلوي (Clavicular Pectoralis)" },
    sub: { en: "Upper Chest Shelf", ar: "الجزء الترقوي العلوي للصدر" },
    fn: {
      en: "Flexes the humerus upward and across the upper chest, creating upper pectoral fullness.",
      ar: "يرفع العضد للأمام والأعلى باتجاه الترقوة لبناء امتلاء الصدر العلوي."
    },
    gym: [
      { name: { en: "Incline Dumbbell Press (30° Bench)", ar: "ضغط الدمبل على بنش مائل ٣٠ درجة" }, cue: { en: "Deep stretch at bottom, press smoothly", ar: "إطالة عميقة بالأسفل وضغط سلس" } },
      { name: { en: "Incline Smith Machine / Barbell Press", ar: "ضغط البار أو السميث المائل" }, cue: { en: "Touch upper chest just below collarbone", ar: "انزل بالبار أسفل عظمة الترقوة" } },
      { name: { en: "Low-to-High Cable Fly", ar: "تفتيح الكابل من الأسفل للأعلى" }, cue: { en: "Scoop hands up to collarbone height", ar: "ارفع اليدين لمستوى الترقوة" } },
      { name: { en: "Reverse-Grip Bench Press", ar: "ضغط البنش بقبضة معكوسة" }, cue: { en: "Tuck elbows, drives upper pec fibers", ar: "ضم المرفقين لتفعيل الصدر العلوي" } }
    ],
    home: [
      { name: { en: "Feet-Elevated Decline Push-Ups", ar: "ضغط مائل مع رفع القدمين على كرسي" }, cue: { en: "Hands slightly wider than shoulders", ar: "اليدان أعرض قليلاً من الكتفين" } },
      { name: { en: "Pike-to-Incline Push-Up Transition", ar: "ضغط مائل عميق بمدى كامل" }, cue: { en: "3-sec lowering phase", ar: "نزول بطيء لمدة ٣ ثوانٍ" } },
      { name: { en: "Low-to-High Towel / Sheet Fly", ar: "تفتيح علوي باستخدام ملاءة الباب" }, cue: { en: "Bring hands upward and together", ar: "اجمع اليدين للأعلى وللداخل" } },
      { name: { en: "Backpack Decline Push-Ups", ar: "ضغط مع رفع القدمين وحقيبة وزن" }, cue: { en: "4 sets × 10-15 reps", ar: "٤ مجموعات × ١٠-١٥ تكراراً" } }
    ]
  },

  pectoralis_sternal: {
    region: { en: "CHEST • MID & LOWER PECTORAL", ar: "الصدر • الصدر الأوسط والسفلي" },
    name: { en: "Pectoralis Major (Sternal Head)", ar: "الصدر الأوسط والسفلي (Sternal Pectoralis)" },
    sub: { en: "Main Chest Plate & Outer Sweep", ar: "كتلة الصدر الرئيسية والخط السفلي" },
    fn: {
      en: "Horizontally adducts and depresses the arm across the torso; forms the primary mass of the chest.",
      ar: "يقرّب الذراع أفقياً نحو منتصف الجسم ويشكّل الكتلة الرئيسية لعضلة الصدر."
    },
    gym: [
      { name: { en: "Flat Dumbbell Bench Press", ar: "ضغط الدمبل المستوي" }, cue: { en: "45° elbow tuck, deep pec stretch", ar: "زاوية مرفق ٤٥ درجة وإطالة كاملة" } },
      { name: { en: "Seated Pec-Deck / Cable Chest Fly", ar: "تفتيح الصدر بالماكينة أو الكابل" }, cue: { en: "Keep slight elbow bend, hug motion", ar: "انثناء بسيط بالمرفق وحركة احتضان" } },
      { name: { en: "Barbell Flat Bench Press", ar: "ضغط البار المستوي" }, cue: { en: "Arch upper back slightly, control bar", ar: "تقوس خفيف بأعلى الظهر وتحكم بالبار" } },
      { name: { en: "Weighted Chest Dips (Forward Lean)", ar: "متوازي الصدر مع ميلان للأمام" }, cue: { en: "Lean torso 30° forward for lower pecs", ar: "امل بالجذع ٣٠ درجة للأمام" } }
    ],
    home: [
      { name: { en: "Deficit Push-Ups (Hands on Books/Blocks)", ar: "ضغط عميق مع رفع اليدين على كتب" }, cue: { en: "Drop chest below hand level for stretch", ar: "انزل بالصدر أسفل مستوى اليدين" } },
      { name: { en: "Standard Tempo Push-Ups", ar: "تمرين الضغط بتحكم بطيء" }, cue: { en: "3 sec down, explosive up", ar: "٣ ثوانٍ للنزول وصعود قوي" } },
      { name: { en: "Wide-Grip Archer Push-Ups", ar: "ضغط آرتشر الواسع (أحادي الجانب)" }, cue: { en: "Shift weight onto working pec", ar: "انقل الوزن نحو جهة الصدر العاملة" } },
      { name: { en: "Floor Sliding Towel Flys", ar: "تفتيح الصدر بالمنشفة على الأرض" }, cue: { en: "Slide hands out & squeeze back in", ar: "ابعد اليدين للخارج واعصر للداخل" } }
    ]
  },

  serratus_anterior: {
    region: { en: "RIBCAGE • LATERAL", ar: "القفص الصدري • جانبي" },
    name: { en: "Serratus Anterior", ar: "العضلة المنشارية الأمامية (Serratus Anterior)" },
    sub: { en: "Boxer's Muscle (Rib Finger-Like Strips)", ar: "عضلة الملاكم (أصابع الأضلاع الجانبية)" },
    fn: {
      en: "Protracts the scapula forward around the ribcage and stabilizes the shoulder blade.",
      ar: "تدفع لوح الكتف للأمام حول القفص الصدري وتمنح الشكل المنشاري على الأضلاع."
    },
    gym: [
      { name: { en: "Cable Serratus Punch (Protraction Press)", ar: "لكمة المنشارية بالكابل" }, cue: { en: "Keep elbow straight, push shoulder forward", ar: "أبقِ المرفق مستقيماً وادفع الكتف للأمام" } },
      { name: { en: "Incline Barbell / Dumbbell Scapular Press", ar: "ضغط لوح الكتف على بنش مائل" }, cue: { en: "Push weights extra 2 inches at top", ar: "ادفع الوزن ٥ سم إضافية في الأعلى" } },
      { name: { en: "Dumbbell Pullover", ar: "بول أوفر بالدمبل" }, cue: { en: "Full ribcage expansion, keep ribs down", ar: "إطالة كاملة للقفص الصدري" } },
      { name: { en: "Ab Wheel Rollout with Protraction", ar: "عجلة البطن مع تقويس أعلى الظهر" }, cue: { en: "Push floor away throughout movement", ar: "ادفع الأرض بعيداً طوال الحركة" } }
    ],
    home: [
      { name: { en: "Push-Up Plus (Scapular Push-Ups)", ar: "تمرين الضغط بلس (دفع لوحي الكتف)" }, cue: { en: "At top of push-up, round upper back up", ar: "في أعلى الضغط ادفع أعلى الظهر للأعلى" } },
      { name: { en: "Forearm Plank Protraction Holds", ar: "بلانك الساعد مع دفع الكتفين" }, cue: { en: "4 × 30 sec pushing elbows into floor", ar: "٤ × ٣٠ ثانية مع دفع المرفقين للأرض" } },
      { name: { en: "Wall Slide with Forward Reach", ar: "انزلاق الجدار مع مد الذراعين للأمام" }, cue: { en: "Reach elbows forward at 90°-135°", ar: "مد المرفقين للأمام عند زاوية ١٣٥ درجة" } },
      { name: { en: "Bear Crawl Holds", ar: "وضعية مشية الدب الثابتة" }, cue: { en: "Knees 1 inch off floor, push palms hard", ar: "ارفع الركبتين قليلاً وادفع الكفين بقوة" } }
    ]
  },

  anterior_deltoid: {
    region: { en: "SHOULDER • FRONT", ar: "الكتف • الكتف الأمامي" },
    name: { en: "Anterior Deltoid", ar: "الكتف الأمامي (Anterior Deltoid)" },
    sub: { en: "Front Shoulder Cap", ar: "الرأس الأمامي لعضلة الكتف" },
    fn: {
      en: "Raises the arm forward (shoulder flexion) and assists all overhead and incline pressing.",
      ar: "يرفع الذراع للأمام ويساهم بقوة في جميع تمارين الضغط العلوي والمائل."
    },
    gym: [
      { name: { en: "Seated Dumbbell Overhead Press", ar: "ضغط الكتف بالدمبل جالساً" }, cue: { en: "Elbows slightly forward in scapular plane", ar: "المرفقان للأمام قليلاً بزاوية مريحة" } },
      { name: { en: "Standing Barbell Military Press", ar: "الضغط العسكري بالبار واقفاً" }, cue: { en: "Brace core tight, press straight overhead", ar: "شد البطن بقوة وادفع البار للأعلى" } },
      { name: { en: "Cable Front Raise (Rope / Handle)", ar: "رفرفة أمامية بالكابل" }, cue: { en: "Raise to eye level, slow 3-sec descent", ar: "ارفع لمستوى العين وانزل ببطء" } },
      { name: { en: "Machine Shoulder Press", ar: "ضغط الكتف على الماكينة" }, cue: { en: "Control bottom stretch without bouncing", ar: "تحكم في النزول دون ارتداد" } }
    ],
    home: [
      { name: { en: "Elevated Pike Push-Ups", ar: "ضغط البايك مع رفع القدمين" }, cue: { en: "Hips high, head travels forward of hands", ar: "ارفع الورك وأنزل الرأس أمام اليدين" } },
      { name: { en: "Wall Handstand Push-Ups (or Negatives)", ar: "ضغط الوقوف على اليدين بمحاذاة الجدار" }, cue: { en: "3-5 sec controlled eccentric descent", ar: "نزول بطيء من ٣ إلى ٥ ثوانٍ" } },
      { name: { en: "Backpack Overhead Press", ar: "ضغط علوي بحقيبة محملة" }, cue: { en: "4 sets × 12-15 reps", ar: "٤ مجموعات × ١٢-١٥ تكراراً" } },
      { name: { en: "Towel / Water Bottle Front Raises", ar: "رفرفة أمامية بعبوات المياه" }, cue: { en: "Pause 1 sec at shoulder height", ar: "توقف ثانية عند مستوى الكتف" } }
    ]
  },

  lateral_deltoid: {
    region: { en: "SHOULDER • SIDE", ar: "الكتف • الكتف الجانبي" },
    name: { en: "Lateral Deltoid", ar: "الكتف الجانبي (Lateral Deltoid)" },
    sub: { en: "Side Shoulder Width Cap", ar: "الرأس الجانبي المسؤول عن عرض الأكتاف" },
    fn: {
      en: "Abducts the arm outward to the side; directly creates broad V-taper shoulder width.",
      ar: "يرفع الذراع للجانب ويعطي العرض والامتلاء الجانبي للكتفين."
    },
    gym: [
      { name: { en: "Cable Lateral Raise (Wrist Cuff / Handle)", ar: "رفرفة جانبية بالكابل" }, cue: { en: "Set pulley at wrist height for max tension", ar: "اضبط البكرة عند مستوى المعصم" } },
      { name: { en: "Dumbbell Lateral Raise (Slight Lean)", ar: "رفرفة جانبية بالدمبل مع ميلان خفيف" }, cue: { en: "Lead with elbows, raise to shoulder level", ar: "ارفع بالمرفقين لمستوى الكتف" } },
      { name: { en: "Seated Machine Lateral Raise", ar: "رفرفة جانبية على الماكينة" }, cue: { en: "Strict form, 12-20 reps", ar: "أداء صارم ١٢-٢٠ تكراراً" } },
      { name: { en: "Wide-Grip Upright Row (Cable/EZ-Bar)", ar: "سحب عمودي واسع بالكابل أو البار المتعرج" }, cue: { en: "Pull elbows out to chest height only", ar: "ارفع المرفقين لمستوى الصدر فقط" } }
    ],
    home: [
      { name: { en: "Leaning Single-Arm Lateral Raise (Water Jug)", ar: "رفرفة جانبية أحادية بعبوة ماء مع الميلان" }, cue: { en: "Hold doorframe, lean away 20°", ar: "امسك إطار الباب وامل للخارج ٢٠ درجة" } },
      { name: { en: "Side-Lying Floor Lateral Raise", ar: "رفرفة جانبية مستلقياً على الجنب" }, cue: { en: "Targets stretched bottom range strongly", ar: "يستهدف بداية الحركة بقوة عالية" } },
      { name: { en: "Isometric Doorframe Lateral Push", ar: "دفع جانبي ثابت ضد إطار الباب" }, cue: { en: "Push back of wrist into frame 10 sec", ar: "ادفع المعصم ضد الإطار ١٠ ثوانٍ" } },
      { name: { en: "High-Rep Backpack Side Raises", ar: "رفرفة جانبية بتكرارات عالية بحقيبة" }, cue: { en: "4 sets × 18-25 controlled reps", ar: "٤ مجموعات × ١٨-٢٥ تكراراً" } }
    ]
  },

  posterior_deltoid: {
    region: { en: "SHOULDER • REAR", ar: "الكتف • الكتف الخلفي" },
    name: { en: "Posterior Deltoid", ar: "الكتف الخلفي (Posterior Deltoid)" },
    sub: { en: "Rear Shoulder 3D Cap", ar: "الرأس الخلفي لعضلة الكتف" },
    fn: {
      en: "Horizontally abducts and extends the arm backward, balancing shoulder posture and creating 3D depth.",
      ar: "يسحب الذراع للخلف أفقياً ويمنح الكتف الاستدارة ثلاثية الأبعاد."
    },
    gym: [
      { name: { en: "Reverse Pec-Deck Machine Fly", ar: "تفتيح الكتف الخلفي على الماكينة" }, cue: { en: "Sweep hands wide, avoid pinching traps", ar: "افتح الذراعين للخارج دون ضم الترابيس" } },
      { name: { en: "Cross-Cable Rear Delt Fly", ar: "تفتيح الكتف الخلفي بالكابل المتقاطع" }, cue: { en: "Pull along 45° rear-outward angle", ar: "اسحب بزاوية ٤٥ درجة للخلف والخارج" } },
      { name: { en: "Chest-Supported Incline Rear Delt Row", ar: "سحب الكتف الخلفي على بنش مائل" }, cue: { en: "Elbows flared 60°-75° from torso", ar: "افتح المرفقين بزاوية ٦٠-٧٥ درجة" } },
      { name: { en: "Rope Face Pulls (External Rotation)", ar: "فيس بول بالحبل مع تدوير خارجي" }, cue: { en: "Pull toward forehead, thumbs back", ar: "اسحب نحو الجبهة والإبهام للخلف" } }
    ],
    home: [
      { name: { en: "Bed-Sheet / Towel Rear Delt Rows", ar: "سحب الكتف الخلفي بملاءة مثبتة بالباب" }, cue: { en: "Elbows high and wide, squeeze rear delts", ar: "المرفقان عالياً وللخارج" } },
      { name: { en: "Bent-Over Rear Delt Flys (Water Bottles)", ar: "تفتيح خلفي منحني بعبوات المياه" }, cue: { en: "Torso parallel to floor, 20 reps", ar: "الجذع موازٍ للأرض، ٢٠ تكراراً" } },
      { name: { en: "Prone Floor W-to-T Raises", ar: "رفع الذراعين W إلى T على الأرض" }, cue: { en: "Keep forehead resting down, pause 2 sec", ar: "أبقِ الجبهة على الأرض وتوقف ثانيتين" } },
      { name: { en: "Side-Lying Rear Delt Sweep", ar: "سحب خلفي مستلقياً على الجانب" }, cue: { en: "Sweep arm across and back slowly", ar: "حرك الذراع للخلف ببطء وتحكم" } }
    ]
  },

  infraspinatus_teres: {
    region: { en: "UPPER BACK • ROTATOR CUFF", ar: "أعلى الظهر • الكفة المدورة" },
    name: { en: "Infraspinatus & Teres Major/Minor", ar: "تحت الشوكية والمدورة الكبرى والصغرى" },
    sub: { en: "Rotator Cuff & Upper Lat Tie-In", ar: "عضلات الكفة المدورة وربط الإبط" },
    fn: {
      en: "Externally rotates and stabilizes the shoulder joint while assisting shoulder extension.",
      ar: "تدوّر مفصل الكتف للخارج وتثبته وتساعد في سحب الذراع للخلف."
    },
    gym: [
      { name: { en: "Cable External Rotation (Elbow at Side)", ar: "تدوير الكتف الخارجي بالكابل" }, cue: { en: "Towel roll under arm, smooth 15 reps", ar: "ضع منشفة صغيرة تحت الإبط، ١٥ تكراراً" } },
      { name: { en: "Face Pull with High External Rotation", ar: "فيس بول عالي مع تدوير خارجي" }, cue: { en: "Finish in double-biceps pose", ar: "انتهِ بوضعية استعراض البايسبس" } },
      { name: { en: "Neutral-Grip Lat Pulldown", ar: "سحب علوي بقبضة متوازية" }, cue: { en: "Strongly engages teres major tie-in", ar: "يفعّل المدورة الكبرى بقوة" } },
      { name: { en: "90/90 Cable External Rotation", ar: "تدوير خارجي بزاوية ٩٠ درجة بالكابل" }, cue: { en: "Light weight, strict shoulder control", ar: "وزن خفيف وتحكم كامل بالكتف" } }
    ],
    home: [
      { name: { en: "Side-Lying External Rotation", ar: "تدوير الكتف الخارجي مستلقياً على الجنب" }, cue: { en: "Use light bottle, 3 × 15 slow reps", ar: "استخدم عبوة خفيفة، ٣ × ١٥ تكراراً" } },
      { name: { en: "Prone 90/90 External Rotations", ar: "تدوير الكتف بزاوية ٩٠ على البطن" }, cue: { en: "Rotate forearms upward, pause 2 sec", ar: "ارفع الساعدين للأعلى وتوقف ثانيتين" } },
      { name: { en: "Doorframe Isometric External Rotation", ar: "تدوير خارجي ثابت ضد إطار الباب" }, cue: { en: "Press back of hand into frame 10 sec", ar: "ادفع ظهر اليد ضد الإطار ١٠ ثوانٍ" } },
      { name: { en: "Towel Pull-Apart + External Rotate", ar: "سحب المنشفة مع تدوير الكتف للخارج" }, cue: { en: "Elbows pinned to ribs", ar: "ثبّت المرفقين بجانب الأضلاع" } }
    ]
  },

  biceps_long_head: {
    region: { en: "UPPER ARM • OUTER BICEPS", ar: "الذراع • الرأس الطويل للبايسبس" },
    name: { en: "Biceps Brachii (Long Head)", ar: "البايسبس - الرأس الطويل (Biceps Long Head)" },
    sub: { en: "Outer Biceps & Peak Builder", ar: "الجزء الخارجي وقمة عضلة البايسبس" },
    fn: {
      en: "Flexes the elbow and supinates the forearm; forms the outer sweep and peak of the biceps.",
      ar: "يثني المرفق ويدوّر الساعد للخارج، ويشكّل القمة والارتفاع الخارجي للبايسبس."
    },
    gym: [
      { name: { en: "Incline Bench Dumbbell Curl", ar: "مرجحة البايسبس بالدمبل على بنش مائل" }, cue: { en: "Arms hang behind torso for deep stretch", ar: "الذراعان خلف الجذع لأقصى إطالة" } },
      { name: { en: "Bayesian Behind-the-Body Cable Curl", ar: "مرجحة الكابل خلف الجسم (Bayesian)" }, cue: { en: "Step forward of low pulley, strict curl", ar: "تقدم خطوة أمام البكرة السفلية" } },
      { name: { en: "Close-Grip EZ-Bar Curl", ar: "مرجحة البار المتعرج بقبضة ضيقة" }, cue: { en: "Emphasizes outer long head peak", ar: "يركز على الرأس الطويل الخارجي" } },
      { name: { en: "Dumbbell Hammer Curl", ar: "مرجحة المطرقة بالدمبل (Hammer Curl)" }, cue: { en: "Neutral grip, zero body swing", ar: "قبضة متوازية دون تأرجح الجسم" } }
    ],
    home: [
      { name: { en: "Bed-Sheet / Doorway Bodyweight Curl", ar: "مرجحة وزن الجسم بملاءة الباب" }, cue: { en: "Keep elbows high, curl forehead to hands", ar: "أبقِ المرفقين عالياً واسحب الجسم" } },
      { name: { en: "Seated Incline Chair Backpack Curl", ar: "مرجحة بحقيبة وزن على كرسي مائل" }, cue: { en: "Let elbow drop behind torso", ar: "أنزل المرفق خلف مستوى الجذع" } },
      { name: { en: "Chin-Ups (Close Supinated Grip)", ar: "عقلة بقبضة ضيقة معكوسة" }, cue: { en: "3-sec lowering phase for huge tension", ar: "نزول بطيء ٣ ثوانٍ لشد قوي" } },
      { name: { en: "Towel-Loop Hammer Curls (Loaded Bag)", ar: "مرجحة مطرقة بمنشفة وحقيبة محملة" }, cue: { en: "Hold towel ends vertically", ar: "امسك طرفي المنشفة بقبضة عمودية" } }
    ]
  },

  biceps_short_head: {
    region: { en: "UPPER ARM • INNER BICEPS", ar: "الذراع • الرأس القصير للبايسبس" },
    name: { en: "Biceps Brachii (Short Head)", ar: "البايسبس - الرأس القصير (Biceps Short Head)" },
    sub: { en: "Inner Biceps Thickness", ar: "الجزء الداخلي وسماكة البايسبس" },
    fn: {
      en: "Flexes and supinates the arm when elbows are in front of the torso; builds inner arm thickness.",
      ar: "يثني الذراع ويدوّره عندما يكون المرفق أمام الجسم، ويبني سماكة البايسبس الداخلية."
    },
    gym: [
      { name: { en: "Preacher Curl (EZ-Bar or Machine)", ar: "مرجحة الارتكاز (Preacher Curl)" }, cue: { en: "Full bottom stretch, squeeze hard at top", ar: "إطالة كاملة بالأسفل وعصر بالأعلى" } },
      { name: { en: "Dumbbell Concentration Curl", ar: "مرجحة التركيز بالدمبل" }, cue: { en: "Brace elbow against inner thigh, supinate", ar: "ثبّت المرفق على الفخذ ودوّر المعصم" } },
      { name: { en: "Wide-Grip Barbell / Cable Curl", ar: "مرجحة البار أو الكابل بقبضة واسعة" }, cue: { en: "Elbows tucked to ribs", ar: "المرفقان ملاصقان للأضلاع" } },
      { name: { en: "Spider Curl on Incline Bench", ar: "مرجحة العنكبوت (Spider Curl)" }, cue: { en: "Chest on bench, arms vertical", ar: "الصدر على البنش والذراعان عموديان" } }
    ],
    home: [
      { name: { en: "Seated Thigh-Braced Concentration Curl", ar: "مرجحة التركيز على الفخذ بحقيبة وزن" }, cue: { en: "Rotate pinky upward at top of rep", ar: "دوّر الخنصر للأعلى في قمة الحركة" } },
      { name: { en: "Under-Table Isometric + Eccentric Curl", ar: "مرجحة عكسية تحت طاولة ثقيلة" }, cue: { en: "4 sets × 10 slow reps", ar: "٤ مجموعات × ١٠ تكرارات بطيئة" } },
      { name: { en: "Shoulder-Width Chin-Ups", ar: "عقلة معكوسة بعرض الكتفين" }, cue: { en: "Full extension at bottom", ar: "فرد كامل للذراعين بالأسفل" } },
      { name: { en: "Self-Resisted One-Arm Curl", ar: "مرجحة بمقاومة اليد الأخرى" }, cue: { en: "Opposite hand applies steady resistance", ar: "قاوم الحركة باليد الأخرى بانتظام" } }
    ]
  },

  brachialis: {
    region: { en: "UPPER ARM • DEEP LATERAL", ar: "الذراع • العضلة العضدية العميقة" },
    name: { en: "Brachialis", ar: "العضلة العضدية (Brachialis)" },
    sub: { en: "Deep Elbow Flexor (Pushes Biceps Up)", ar: "مثنية المرفق العميقة (ترفع البايسبس للأعلى)" },
    fn: {
      en: "Pure elbow flexor lying beneath the biceps; increasing its size pushes the biceps higher.",
      ar: "مثنية المرفق النقية أسفل البايسبس، وتضخمها يدفع البايسبس للأعلى ويزيد محيط الذراع."
    },
    gym: [
      { name: { en: "Rope Cable Hammer Curl", ar: "مرجحة الحبل بالكابل (قبضة مطرقة)" }, cue: { en: "Keep wrists neutral, squeeze at top", ar: "أبقِ المعصم محايداً واعصر بالأعلى" } },
      { name: { en: "Cross-Body Dumbbell Hammer Curl", ar: "مرجحة مطرقة متقاطعة أمام الصدر" }, cue: { en: "Curl dumbbell toward opposite shoulder", ar: "ارفع الدمبل باتجاه الكتف المقابل" } },
      { name: { en: "Reverse-Grip EZ-Bar Curl", ar: "مرجحة البار المتعرج بقبضة علوية معكوسة" }, cue: { en: "Overhand grip, strict elbow hinge", ar: "قبضة علوية وحركة مرفق صافية" } },
      { name: { en: "Preacher Hammer Curl", ar: "مرجحة مطرقة على بنش الارتكاز" }, cue: { en: "Zero shoulder swing", ar: "دون أي تحريك للكتف" } }
    ],
    home: [
      { name: { en: "Neutral-Grip Backpack Hammer Curl", ar: "مرجحة مطرقة بحقيبة محملة" }, cue: { en: "Hold side straps with thumbs up", ar: "امسك الأحزمة الجانبية والإبهام للأعلى" } },
      { name: { en: "Towel Neutral-Grip Chin-Ups", ar: "عقلة بقبضة متوازية باستخدام منشفة" }, cue: { en: "Drape towel over bar/doorway pull-up bar", ar: "علّق منشفة على العقلة وامسكها عمودياً" } },
      { name: { en: "Overhand Towel Reverse Curls", ar: "مرجحة علوية بمنشفة وحقيبة وزن" }, cue: { en: "Palms facing down, 3-sec lowering", ar: "راحتا اليد للأسفل ونزول ٣ ثوانٍ" } },
      { name: { en: "Doorframe Neutral-Grip Body Curls", ar: "سحب الجسم بقبضة عمودية" }, cue: { en: "3 sets × 12-15 reps", ar: "٣ مجموعات × ١٢-١٥ تكراراً" } }
    ]
  },

  triceps_long_head: {
    region: { en: "UPPER ARM • REAR INNER TRICEPS", ar: "الذراع • الرأس الطويل للترايسبس" },
    name: { en: "Triceps Brachii (Long Head)", ar: "الترايسبس - الرأس الطويل (Triceps Long Head)" },
    sub: { en: "Largest Triceps Head (Overhead Stretch)", ar: "أكبر رؤوس الترايسبس" },
    fn: {
      en: "Extends the elbow and shoulder; crosses the shoulder joint so overhead positions stretch it maximally.",
      ar: "يمد المرفق والكتف، ويحصل على أقصى تحفيز عندما تكون الذراع مرفوعة فوق الرأس."
    },
    gym: [
      { name: { en: "Overhead Cable Triceps Extension", ar: "مد الترايسبس العلوي بالكابل" }, cue: { en: "Deep stretch behind head, lock out", ar: "إطالة عميقة خلف الرأس وفرد كامل" } },
      { name: { en: "Incline EZ-Bar Skullcrushers", ar: "ترايسبس خلف الرأس بالبار المتعرج (مائل)" }, cue: { en: "Lower bar behind crown of head", ar: "أنزل البار خلف أعلى الرأس" } },
      { name: { en: "Seated Single-Arm Overhead Dumbbell Ext.", ar: "مد الترايسبس العلوي بالدمبل ذراع واحدة" }, cue: { en: "Control bottom stretch smoothly", ar: "تحكم في الإطالة السفلية بسلاسة" } },
      { name: { en: "Cross-Body Cable Triceps Extension", ar: "مد الترايسبس المتقاطع بالكابل" }, cue: { en: "Aligns arm path with long head fibers", ar: "يطابق مسار ألياف الرأس الطويل" } }
    ],
    home: [
      { name: { en: "Bodyweight Triceps Extensions (Counter/Wall)", ar: "مد الترايسبس بوزن الجسم على طاولة أو جدار" }, cue: { en: "Drop forehead below hands, extend hard", ar: "أنزل الجبهة أسفل اليدين وادفع بقوة" } },
      { name: { en: "Overhead Backpack Triceps Extension", ar: "مد الترايسبس العلوي بحقيبة وزن" }, cue: { en: "Keep elbows pointed upward", ar: "أبقِ المرفقين متجهين للأعلى" } },
      { name: { en: "Floor Skullcrushers (Loaded Bag)", ar: "ترايسبس خلف الرأس مستلقياً على الأرض" }, cue: { en: "4 sets × 12-15 controlled reps", ar: "٤ مجموعات × ١٢-١٥ تكراراً" } },
      { name: { en: "Sphinx-to-Plank Push-Ups", ar: "ضغط أبو الهول إلى بلانك" }, cue: { en: "Press through palms from forearm plank", ar: "ادفع بالكفين من وضعية بلانك الساعد" } }
    ]
  },

  triceps_lateral_medial: {
    region: { en: "UPPER ARM • OUTER HORSESHOE", ar: "الذراع • الرأس الجانبي والإنسي للترايسبس" },
    name: { en: "Triceps (Lateral & Medial Heads)", ar: "الترايسبس - الرأس الجانبي والإنسي" },
    sub: { en: "Outer Horseshoe & Lockout Power", ar: "شكل حدوة الحصان وقوة الدفع" },
    fn: {
      en: "Produces the visible outer horseshoe sweep of the upper arm and drives heavy pressing lockouts.",
      ar: "يشكّل الانحناء الخارجي (حدوة الحصان) للذراع ويوفر القوة في نهاية تمارين الدفع."
    },
    gym: [
      { name: { en: "Cable Triceps Pushdown (Rope or Bar)", ar: "دفع الترايسبس للأسفل بالكابل" }, cue: { en: "Pin elbows at sides, flare rope at bottom", ar: "ثبّت المرفقين وافتح الحبل بالأسفل" } },
      { name: { en: "Close-Grip Barbell Bench Press", ar: "ضغط البنش بالبار بقبضة ضيقة" }, cue: { en: "Hands shoulder-width, elbows tucked", ar: "اليدان بعرض الكتف والمرفقان للداخل" } },
      { name: { en: "Weighted Upright Triceps Dips", ar: "متوازي الترايسبس بجذع مستقيم" }, cue: { en: "Stay upright to bias triceps over chest", ar: "حافظ على استقامة الجذع للتركيز على الترايسبس" } },
      { name: { en: "JM Press (Smith Machine / Barbell)", ar: "تمرين JM Press بالبار أو السميث" }, cue: { en: "Hybrid close press & extension", ar: "دمج بين الضغط الضيق ومد الترايسبس" } }
    ],
    home: [
      { name: { en: "Diamond / Close-Grip Push-Ups", ar: "ضغط الماسة أو القبضة الضيقة" }, cue: { en: "Elbows track back close to ribs", ar: "المرفقان يتحركان للخلف بجانب الأضلاع" } },
      { name: { en: "Chair / Bench Triceps Dips", ar: "متوازي الترايسبس على حافة كرسي" }, cue: { en: "Keep back close to chair, full lockout", ar: "أبقِ الظهر قريباً من الكرسي وافرد الذراعين" } },
      { name: { en: "Close-Grip Decline Push-Ups", ar: "ضغط ضيق مع رفع القدمين" }, cue: { en: "3-sec down, pause at bottom", ar: "نزول ٣ ثوانٍ وتوقف بالأسفل" } },
      { name: { en: "Single-Arm Floor Kickbacks (Water Jug)", ar: "ركلة الترايسبس الخلفية بعبوة ماء" }, cue: { en: "Hold peak contraction 2 seconds", ar: "اثبت في أعلى انقباض ثانيتين" } }
    ]
  },

  brachioradialis_extensors: {
    region: { en: "FOREARM • OUTER & TOP", ar: "الساعد • العضلة العضدية الكعبرية والباسطات" },
    name: { en: "Brachioradialis & Forearm Extensors", ar: "العضلة العضدية الكعبرية وباسطات الساعد" },
    sub: { en: "Upper Forearm Mass & Wrist Extensors", ar: "كتلة الساعد العلوية وباسطات المعصم" },
    fn: {
      en: "Flexes the elbow in neutral/pronated grip and extends the wrist; builds thick upper forearms.",
      ar: "تثني المرفق في القبضة المحايدة والعلوية وتمد المعصم، وتعطي سماكة لأعلى الساعد."
    },
    gym: [
      { name: { en: "Reverse-Grip Barbell / Cable Curl", ar: "مرجحة علوية معكوسة بالبار أو الكابل" }, cue: { en: "Keep wrists flat, curl smoothly", ar: "أبقِ المعصمين مستقيمين وارفع بسلاسة" } },
      { name: { en: "Seated Dumbbell Wrist Extensions", ar: "مد المعصم للأعلى بالدمبل جالساً" }, cue: { en: "Forearms on thighs, palms down, 20 reps", ar: "الساعدان على الفخذين وراحة اليد للأسفل" } },
      { name: { en: "Rope Hammer Curls (Heavy)", ar: "مرجحة الحبل الثقيلة" }, cue: { en: "Squeeze rope hard throughout", ar: "اقبض على الحبل بقوة طوال الحركة" } },
      { name: { en: "Wrist Roller (Forward & Reverse)", ar: "بكرة الساعد (Wrist Roller)" }, cue: { en: "Roll weight all the way up and down", ar: "لف الوزن للأعلى والأسفل بالكامل" } }
    ],
    home: [
      { name: { en: "Broomstick + Rope + Backpack Wrist Roller", ar: "بكرة الساعد المنزلية بعصا وحقيبة" }, cue: { en: "3 full rolls up & down", ar: "٣ لفات كاملة صعوداً وهبوطاً" } },
      { name: { en: "Overhand Towel Curls (Loaded Bag)", ar: "مرجحة علوية بمنشفة وحقيبة محملة" }, cue: { en: "Palms down, 4 sets × 15 reps", ar: "راحتا اليد للأسفل، ٤ × ١٥ تكراراً" } },
      { name: { en: "Kneeling Fingertip / Knuckle Wrist Extensions", ar: "رفع المعصم على الركبتين" }, cue: { en: "Backs of hands on floor, rock gently", ar: "ظهر اليد على الأرض مع تحكم لطيف" } },
      { name: { en: "Water Bottle Wrist Extensions", ar: "مد المعصم بعبوة ماء" }, cue: { en: "20-25 slow reps per arm", ar: "٢٠-٢٥ تكراراً بطيئاً لكل ذراع" } }
    ]
  },

  forearm_flexors: {
    region: { en: "FOREARM • INNER & GRIP", ar: "الساعد • قابضات الساعد والقبضة" },
    name: { en: "Forearm Flexors (Carpi & Digitorum)", ar: "قابضات الساعد والأصابع (Forearm Flexors)" },
    sub: { en: "Inner Forearm & Crushing Grip", ar: "الساعد الداخلي وقوة القبضة" },
    fn: {
      en: "Flexes the wrist and fingers inward; forms the dense inner forearm belly and grip strength.",
      ar: "تثني المعصم والأصابع للداخل وتبني كتلة الساعد الداخلية وقوة القبضة."
    },
    gym: [
      { name: { en: "Behind-the-Back Barbell Wrist Curl", ar: "ثني المعصم بالبار خلف الظهر" }, cue: { en: "Let bar roll to fingertips, curl wrist up", ar: "دحرج البار لأطراف الأصابع واثنِ المعصم" } },
      { name: { en: "Seated Dumbbell Wrist Curl", ar: "ثني المعصم بالدمبل جالساً" }, cue: { en: "Palms facing up on bench/thighs", ar: "راحتا اليد للأعلى على البنش أو الفخذ" } },
      { name: { en: "Heavy Dead Hangs / Fat-Grip Holds", ar: "التعلق الحر أو مسك البار السميك" }, cue: { en: "4 × 30-45 sec max grip", ar: "٤ × ٣٠-٤٥ ثانية بأقصى قبضة" } },
      { name: { en: "Plate Pinch Carries", ar: "حمل أقراص الوزن بالقرص (Plate Pinch)" }, cue: { en: "Pinch two smooth plates together", ar: "اضغط قرصين أملسين معاً بالأصابع" } }
    ],
    home: [
      { name: { en: "Towel Pull-Up Bar Dead Hangs", ar: "التعلق على العقلة باستخدام منشفتين" }, cue: { en: "Crushes finger & wrist flexors", ar: "يفجّر قوة الأصابع وقابضات الساعد" } },
      { name: { en: "Seated Backpack Wrist Curls", ar: "ثني المعصم بحقيبة محملة جالساً" }, cue: { en: "Forearms resting on knees, palms up", ar: "الساعدان على الركبتين وراحة اليد للأعلى" } },
      { name: { en: "Rice Bucket / Towel Wringing", ar: "عصر منشفة مبللة بقوة متكررة" }, cue: { en: "Twist maximally both directions", ar: "اعصر المنشفة بأقصى قوة في الاتجاهين" } },
      { name: { en: "Fingertip Plank / Push-Up Holds", ar: "ثبات البلانك على أطراف الأصابع" }, cue: { en: "3 × 20-30 sec", ar: "٣ × ٢٠-٣٠ ثانية" } }
    ]
  },

  rectus_abdominis_upper: {
    region: { en: "CORE • UPPER ABS", ar: "البطن • عضلات البطن العلوية" },
    name: { en: "Rectus Abdominis (Upper)", ar: "عضلة البطن المستقيمة العلوية (Upper Abs)" },
    sub: { en: "Upper Six-Pack Blocks", ar: "مربعات البطن العلوية" },
    fn: {
      en: "Flexes the thoracic spine by curling the ribcage down toward the pelvis.",
      ar: "تثني العمود الفقري الصدري عبر تقريب القفص الصدري للأسفل نحو الحوض."
    },
    gym: [
      { name: { en: "Kneeling Cable Rope Crunch", ar: "طحن البطن بالكابل راكعاً" }, cue: { en: "Round upper back, curl ribs to hips", ar: "قوّس أعلى الظهر وقرّب الأضلاع للورك" } },
      { name: { en: "Decline Bench Weighted Crunch", ar: "طحن البطن على بنش مائل بوزن" }, cue: { en: "Exhale hard at peak contraction", ar: "ازفر بقوة في قمة الانقباض" } },
      { name: { en: "Ab Crunch Machine", ar: "جهاز طحن البطن" }, cue: { en: "3-sec eccentric control", ar: "نزول بطيء ٣ ثوانٍ" } },
      { name: { en: "Ab Wheel Rollout", ar: "تمرين عجلة البطن" }, cue: { en: "Keep ribs tucked, avoid lower back sag", ar: "أبقِ الأضلاع مشدودة وتجنب تقوس الظهر" } }
    ],
    home: [
      { name: { en: "Feet-Anchored Sit-Up / Crunch with Reach", ar: "طحن البطن مع مد الذراعين للأعلى" }, cue: { en: "Curl spine vertebra by vertebra", ar: "اثنِ العمود الفقري فقرة بفقرة" } },
      { name: { en: "Hollow Body Hold", ar: "ثبات الجسم المجوف (Hollow Hold)" }, cue: { en: "Press lower back flat into floor, 30-45s", ar: "ألصق أسفل الظهر بالأرض ٣٠-٤٥ ثانية" } },
      { name: { en: "Towel Floor Rollouts (Sliders)", ar: "انزلاق البطن بالمنشفة على الأرض" }, cue: { en: "Slide hands forward while bracing abs", ar: "ازحف باليدين للأمام مع شد البطن" } },
      { name: { en: "Dead Bug with Long Exhale", ar: "تمرين الحشرة الميتة (Dead Bug)" }, cue: { en: "Slow alternating reach, ribs down", ar: "مد متبادل بطيء مع تثبيت الأضلاع" } }
    ]
  },

  rectus_abdominis_lower: {
    region: { en: "CORE • LOWER ABS", ar: "البطن • عضلات البطن السفلية" },
    name: { en: "Rectus Abdominis (Lower)", ar: "عضلة البطن المستقيمة السفلية (Lower Abs)" },
    sub: { en: "Lower Six-Pack & Pelvic Curler", ar: "أسفل البطن ورافعة الحوض" },
    fn: {
      en: "Posteriorly tilts and curls the pelvis upward toward the ribcage.",
      ar: "تلفّ الحوض للأعلى باتجاه القفص الصدري لتفعيل أسفل البطن."
    },
    gym: [
      { name: { en: "Hanging Leg / Knee Raises (Pelvic Curl)", ar: "رفع الأرجل معلقاً على العقلة" }, cue: { en: "Curl tailbone up at top, not just hip swing", ar: "ارفع الحوض للأعلى في القمة وليس الأرجل فقط" } },
      { name: { en: "Captain's Chair Knee-to-Chest Raises", ar: "رفع الركبتين على جهاز المتوازي" }, cue: { en: "3-sec slow descent, zero swinging", ar: "نزول بطيء ٣ ثوانٍ دون تأرجح" } },
      { name: { en: "Incline Bench Reverse Crunch", ar: "الطحن العكسي على بنش مائل" }, cue: { en: "Roll hips off bench smoothly", ar: "ارفع الورك عن البنش بسلاسة" } },
      { name: { en: "Cable Reverse Crunch (Ankle Strap)", ar: "طحن عكسي بالكابل" }, cue: { en: "Draw knees toward chest with pelvic tilt", ar: "اسحب الركبتين للصدر مع لف الحوض" } }
    ],
    home: [
      { name: { en: "Floor Reverse Crunch with Hip Lift", ar: "الطحن العكسي الأرضي مع رفع الحوض" }, cue: { en: "Lift tailbone 2 inches off floor at top", ar: "ارفع أسفل الحوض عن الأرض في القمة" } },
      { name: { en: "Dragon Flag Negatives (Holding Couch/Bed)", ar: "نزول علم التنين البطئ (Dragon Flag)" }, cue: { en: "Hold sturdy base behind head, lower slowly", ar: "امسك قاعدة ثابتة خلف الرأس وانزل ببطء" } },
      { name: { en: "Lying Straight-Leg Raises", ar: "رفع الأرجل المستقيمة مستلقياً" }, cue: { en: "Keep lower back pressed flat down", ar: "حافظ على التصاق أسفل الظهر بالأرض" } },
      { name: { en: "Flutter Kicks / Scissor Kicks", ar: "رفرفة الأرجل التبادلية" }, cue: { en: "3 sets × 30 sec continuous tension", ar: "٣ مجموعات × ٣٠ ثانية شد مستمر" } }
    ]
  },

  obliques: {
    region: { en: "CORE • SIDE WAIST", ar: "البطن • العضلات المائلة (الخواصر)" },
    name: { en: "External & Internal Obliques", ar: "العضلات المائلة الخارجية والداخلية (Obliques)" },
    sub: { en: "Waist Taper & Rotational Core", ar: "نحت الخصر وتدوير الجذع" },
    fn: {
      en: "Rotates the torso, laterally flexes the spine, and compresses the abdominal wall for a tight waist.",
      ar: "تدوّر الجذع وتثنيه جانبياً وتشد جدار البطن لنحت وتحديد الخصر."
    },
    gym: [
      { name: { en: "Cable Woodchoppers (High-to-Low)", ar: "تقطيع الخشب بالكابل (Woodchoppers)" }, cue: { en: "Rotate through ribcage, arms extended", ar: "دوّر الجذع من القفص الصدري" } },
      { name: { en: "Pallof Press (Anti-Rotation Hold/Press)", ar: "تمرين بالوف بريس بالكابل" }, cue: { en: "Resist cable pull, 12 reps per side", ar: "قاوم سحب الكابل، ١٢ تكراراً لكل جهة" } },
      { name: { en: "45° Roman Chair Side Bends", ar: "ميلان جانبي على كرسي الظهر ٤٥ درجة" }, cue: { en: "Controlled stretch & crunch, bodyweight/light", ar: "إطالة وانقباض منضبط بوزن الجسم" } },
      { name: { en: "Hanging Oblique Knee Raises", ar: "رفع الركبتين جانبياً معلقاً" }, cue: { en: "Bring knees toward alternating shoulders", ar: "ارفع الركبتين نحو الكتفين بالتبادل" } }
    ],
    home: [
      { name: { en: "Side Plank with Hip Dips", ar: "بلانك جانبي مع خفض ورفع الورك" }, cue: { en: "3 sets × 15 reps per side", ar: "٣ مجموعات × ١٥ تكراراً لكل جانب" } },
      { name: { en: "Bicycle Crunches (Slow Tempo)", ar: "طحن الدراجة بإيقاع بطيء" }, cue: { en: "Shoulder to opposite knee, pause 1 sec", ar: "الكتف نحو الركبة المقابلة مع توقف ثانية" } },
      { name: { en: "Russian Twists (Feet Elevated)", ar: "الالتفاف الروسي مع رفع القدمين" }, cue: { en: "Rotate chest fully side-to-side", ar: "دوّر الصدر بالكامل من جهة لأخرى" } },
      { name: { en: "Side V-Ups (Jackknife)", ar: "تمرين V-Ups الجانبي" }, cue: { en: "Crunch torso and legs together laterally", ar: "قرّب الجذع والأرجل معاً جانبياً" } }
    ]
  },

  latissimus_dorsi: {
    region: { en: "BACK • V-TAPER WIDTH", ar: "الظهر • عضلة المجنص (اللاتس)" },
    name: { en: "Latissimus Dorsi", ar: "العضلة الظهرية العريضة - المجنص (Lats)" },
    sub: { en: "V-Taper Back Width Wings", ar: "أجنحة الظهر وعرض شكل حرف V" },
    fn: {
      en: "Extends, adducts, and internally rotates the arm; primary driver of dramatic V-taper back width.",
      ar: "تسحب الذراع للأسفل وللخلف نحو الورك، وهي المسؤولة عن عرض الظهر وشكل حرف V."
    },
    gym: [
      { name: { en: "Wide/Neutral-Grip Lat Pulldown", ar: "سحب علوي واسع أو متوازي (Lat Pulldown)" }, cue: { en: "Drive elbows down into back pockets", ar: "اسحب المرفقين للأسفل باتجاه الورك" } },
      { name: { en: "Single-Arm Iliac Cable Lat Pulldown", ar: "سحب علوي أحادي بالكابل للحوض" }, cue: { en: "Full overhead stretch, pull elbow to hip", ar: "إطالة علوية كاملة وسحب المرفق للورك" } },
      { name: { en: "Single-Arm Dumbbell Row (Hip Arc)", ar: "تجديف الدمبل ذراع واحدة باتجاه الورك" }, cue: { en: "Arc dumbbell back toward hip pocket", ar: "اسحب الدمبل بقوس نحو الورك" } },
      { name: { en: "Rope Straight-Arm Pulldown", ar: "سحب مستقيم بالحبل من الأعلى" }, cue: { en: "Keep lats stretched at top, sweep down", ar: "أبقِ المجنص مشدوداً بالأعلى واسحب للأسفل" } }
    ],
    home: [
      { name: { en: "Pull-Ups (Shoulder-Width Overhand)", ar: "تمرين العقلة بقبضة علوية" }, cue: { en: "Chest to bar, full dead-hang stretch", ar: "ارفع الصدر للبار وانزل لإطالة كاملة" } },
      { name: { en: "Doorway Bed-Sheet / Towel Lat Pulldowns", ar: "سحب علوي بملاءة مثبتة بأعلى الباب" }, cue: { en: "Kneel back, pull elbows down to ribs", ar: "اركع للخلف واسحب المرفقين للأضلاع" } },
      { name: { en: "Single-Arm Heavy Backpack Row", ar: "تجديف أحادي بحقيبة ظهر ثقيلة" }, cue: { en: "Brace hand on chair, pull to hip", ar: "اسند يدك على كرسي واسحب نحو الورك" } },
      { name: { en: "Floor Sliding Pullovers", ar: "سحب بول أوفر منزلق على الأرض" }, cue: { en: "Press forearms down to pull body forward", ar: "ادفع الساعدين للأرض لسحب الجسم للأمام" } }
    ]
  },

  erector_spinae: {
    region: { en: "LOWER BACK • SPINAL COLUMNS", ar: "أسفل الظهر • ناصبات الفقار" },
    name: { en: "Erector Spinae", ar: "عضلات أسفل الظهر - ناصبات الفقار (Erector Spinae)" },
    sub: { en: "Lower Back Twin Columns & Spinal Extension", ar: "عمودا أسفل الظهر ومثبتات العمود الفقري" },
    fn: {
      en: "Extends and stabilizes the vertebral column, forming the twin muscular columns of the lower back.",
      ar: "تمد العمود الفقري وتثبته، وتشكّل العمودين العضليين البارزين في أسفل الظهر."
    },
    gym: [
      { name: { en: "45° Back Hyperextensions", ar: "مد الظهر على جهاز ٤٥ درجة (Hyperextension)" }, cue: { en: "Hinge at hips, neutral spine at top", ar: "الحركة من الورك مع استقامة الظهر بالأعلى" } },
      { name: { en: "Barbell Romanian Deadlift (RDL)", ar: "الرفعة الميتة الرومانية بالبار" }, cue: { en: "Brace core, maintain natural lumbar arch", ar: "شد البطن وحافظ على استقامة أسفل الظهر" } },
      { name: { en: "Barbell Good Mornings", ar: "تمرين صباح الخير بالبار (Good Mornings)" }, cue: { en: "Controlled hip hinge, feel spinal tension", ar: "انحناء ورك منضبط مع شد عمود الظهر" } },
      { name: { en: "Reverse Hyperextension Machine", ar: "مد الظهر العكسي (Reverse Hyper)" }, cue: { en: "Lift legs smoothly without hyperextending", ar: "ارفع الأرجل بسلاسة دون تقوس زائد" } }
    ],
    home: [
      { name: { en: "Superman Holds & Slow Reps", ar: "تمرين سوبرمان مع الثبات" }, cue: { en: "Lift chest & thighs slightly, hold 3 sec", ar: "ارفع الصدر والفخذين قليلاً واثبت ٣ ثوانٍ" } },
      { name: { en: "Reverse Snow Angels (Prone)", ar: "ملائكة الثلج العكسية على البطن" }, cue: { en: "Sweep arms overhead to hips while lifted", ar: "حرك الذراعين من الرأس للورك مع رفع الصدر" } },
      { name: { en: "Single-Leg Romanian Deadlift (Bodyweight/Bag)", ar: "الرفعة الرومانية على رجل واحدة" }, cue: { en: "Flat back, slow hip hinge", ar: "ظهر مستقيم وانحناء بطيء من الورك" } },
      { name: { en: "Bird-Dog Isometric Holds", ar: "تمرين الطائر والكلب (Bird-Dog)" }, cue: { en: "Extend opposite arm/leg, 5-sec hold", ar: "مد الذراع والرجل المتعاكستين ٥ ثوانٍ" } }
    ]
  },

  gluteus_maximus: {
    region: { en: "GLUTES • POSTERIOR POWER", ar: "الأرداف • الألوية الكبرى" },
    name: { en: "Gluteus Maximus", ar: "الألوية الكبرى (Gluteus Maximus)" },
    sub: { en: "Primary Hip Extensor & Glute Mass", ar: "أكبر عضلة في الجسم وباسطة الورك" },
    fn: {
      en: "Largest muscle in the human body; powerfully extends the hip during sprinting, climbing, and squatting.",
      ar: "أكبر عضلة في جسم الإنسان، تمد الورك بقوة أثناء الجري والصعود والقرفصاء."
    },
    gym: [
      { name: { en: "Barbell / Machine Hip Thrust", ar: "دفع الورك بالبار أو الماكينة (Hip Thrust)" }, cue: { en: "Chin tucked, posterior pelvic tilt at top", ar: "الذقن للأسفل وعصر كامل للأرداف بالأعلى" } },
      { name: { en: "Romanian Deadlift (RDL)", ar: "الرفعة الميتة الرومانية" }, cue: { en: "Push hips straight back for deep glute stretch", ar: "ادفع الورك للخلف لإطالة عميقة" } },
      { name: { en: "Bulgarian Split Squat (Long Stance)", ar: "السكوات البلغاري بخطوة واسعة" }, cue: { en: "Slight forward torso lean biases glutes", ar: "ميلان خفيف للجذع للأمام يركز على الأرداف" } },
      { name: { en: "45° Glute-Biased Hyperextension", ar: "مد الظهر ٤٥ درجة بتركيز على الأرداف" }, cue: { en: "Round upper back slightly, squeeze glutes", ar: "قوّس أعلى الظهر قليلاً واعصر الأرداف" } }
    ],
    home: [
      { name: { en: "Single-Leg Elevated Hip Thrust (Couch/Bed)", ar: "دفع الورك على رجل واحدة (على الأريكة)" }, cue: { en: "Upper back on couch, 2-sec pause at top", ar: "أعلى الظهر على الأريكة وتوقف ثانيتين" } },
      { name: { en: "Bulgarian Split Squat (Rear Foot on Chair)", ar: "السكوات البلغاري (القدم الخلفية على كرسي)" }, cue: { en: "3-sec lowering, drive through front heel", ar: "نزول ٣ ثوانٍ والدفع بكعب القدم الأمامية" } },
      { name: { en: "Feet-Elevated Glute Bridge", ar: "جسر الأرداف مع رفع القدمين" }, cue: { en: "3 sets × 20 reps with squeeze", ar: "٣ مجموعات × ٢٠ تكراراً مع العصر" } },
      { name: { en: "Reverse Lunges (Long Stride)", ar: "الطعن الخلفي بخطوة طويلة" }, cue: { en: "Controlled knee touch, drive hips forward", ar: "لامس الأرض برفق وادفع الورك للأمام" } }
    ]
  },

  gluteus_medius: {
    region: { en: "GLUTES • UPPER & OUTER HIP", ar: "الأرداف • الألوية الوسطى (الجانب العلوي)" },
    name: { en: "Gluteus Medius & Minimus", ar: "الألوية الوسطى والصغرى (Gluteus Medius)" },
    sub: { en: "Upper/Side Hip Shelf & Pelvis Stabilizer", ar: "الجانب العلوي للورك ومثبت الحوض" },
    fn: {
      en: "Abducts the thigh outward and stabilizes the pelvis during single-leg stance and walking.",
      ar: "تُبعد الفخذ للخارج وتثبت الحوض أثناء المشي والوقوف على رجل واحدة."
    },
    gym: [
      { name: { en: "Cable Hip Abduction (Ankle Cuff)", ar: "إبعاد الفخذ الجانبي بالكابل" }, cue: { en: "Sweep leg 30° out & slightly back", ar: "حرّك الرجل ٣٠ درجة للخارج وللخلف قليلاً" } },
      { name: { en: "Seated Hip Abduction Machine", ar: "جهاز فتح الفخذين الجانبي" }, cue: { en: "Lean slightly forward, pause 1 sec open", ar: "امل قليلاً للأمام وتوقف ثانية بالخارج" } },
      { name: { en: "Weighted Side-Lying Hip Abduction", ar: "رفع الرجل الجانبي مع وزن" }, cue: { en: "Keep hip stacked, toes slightly down", ar: "حافظ على استقامة الورك وأصابع القدم للأسفل" } },
      { name: { en: "Single-Leg Dumbbell RDL", ar: "الرفعة الرومانية بالدمبل على رجل واحدة" }, cue: { en: "Keep hips square without rotating", ar: "أبقِ الحوض مستوياً دون التفاف" } }
    ],
    home: [
      { name: { en: "Side-Lying Hip Abduction (Wall Slide)", ar: "رفع الرجل الجانبي بمحاذاة الجدار" }, cue: { en: "Slide heel up wall, 3 × 20 slow reps", ar: "ازحف بالكعب على الجدار، ٣ × ٢٠ تكراراً" } },
      { name: { en: "Side Plank + Top Leg Abduction", ar: "بلانك جانبي مع رفع الرجل العلوية" }, cue: { en: "Works both bottom and top glute medius", ar: "يشغّل العضلة في الجانبين معاً" } },
      { name: { en: "Clamshells with 2-Sec Pause", ar: "تمرين الصدفة (Clamshells) مع ثبات ثانيتين" }, cue: { en: "Keep pelvis locked forward", ar: "ثبّت الحوض للأمام دون ميلان للخلف" } },
      { name: { en: "Single-Leg Hip Airplane", ar: "تمرين الطائرة على رجل واحدة" }, cue: { en: "Controlled hip rotation balance", ar: "توازن وتدوير منضبط للورك" } }
    ]
  },

  hip_flexors_tfl: {
    region: { en: "HIP • ANTERIOR & OUTER", ar: "الورك • القابضات الأمامية" },
    name: { en: "Iliopsoas & Tensor Fasciae Latae (TFL)", ar: "قابضات الورك (الحرقفية القطنية و TFL)" },
    sub: { en: "Deep Hip Flexors & Upper Outer Thigh", ar: "قابضات الورك العميقة وأعلى الفخذ الخارجي" },
    fn: {
      en: "Flexes the thigh upward at the hip and stabilizes the lateral hip/IT band.",
      ar: "ترفع الفخذ للأعلى عند مفصل الورك وتثبت الجانب الخارجي للورك."
    },
    gym: [
      { name: { en: "Cable Standing Knee Drive (Ankle Cuff)", ar: "رفع الركبة للأمام بالكابل واقفاً" }, cue: { en: "Drive knee above hip crease, pause 1 sec", ar: "ارفع الركبة فوق مستوى الورك وتوقف ثانية" } },
      { name: { en: "Hanging Straight-Leg Raises", ar: "رفع الأرجل المستقيمة معلقاً" }, cue: { en: "Controlled lift to 90°+", ar: "رفع منضبط لزاوية ٩٠ درجة فأكثر" } },
      { name: { en: "Decline Bench Sit-Ups", ar: "النهوض الكامل على بنش مائل" }, cue: { en: "Strong hip flexor + core synergy", ar: "تآزر قوي بين قابضات الورك والبطن" } },
      { name: { en: "Sled Sprint / Heavy March", ar: "دفع الزلاجة أو المشي الثقيل برفع الركبة" }, cue: { en: "Drive knees high each step", ar: "ارفع الركبتين عالياً في كل خطوة" } }
    ],
    home: [
      { name: { en: "Seated Straight-Leg Over-Object Lifts", ar: "رفع الرجل المستقيمة فوق عائق جالساً" }, cue: { en: "Sit tall, lift leg over water bottle 15x", ar: "اجلس باستقامة وارفع الرجل فوق عبوة ماء" } },
      { name: { en: "Standing Isometric Knee Hold", ar: "ثبات رفع الركبة عالياً واقفاً" }, cue: { en: "Hold knee above hip 15 sec × 4", ar: "اثبت بالركبة فوق الورك ١٥ ثانية × ٤" } },
      { name: { en: "Supine Alternating Psoas March", ar: "مشية الحرقفية مستلقياً على الظهر" }, cue: { en: "Pull one knee to chest while other extends", ar: "اسحب ركبة للصدر ومد الأخرى" } },
      { name: { en: "L-Sit Tuck Holds on Floor/Chairs", ar: "ثبات الجلوس حرف L على الأرض أو كرسيين" }, cue: { en: "4 × 15-25 sec", ar: "٤ × ١٥-٢٥ ثانية" } }
    ]
  },

  adductors: {
    region: { en: "THIGH • INNER THIGH", ar: "الفخذ • العضلات المقربة (الداخلية)" },
    name: { en: "Adductor Magnus, Longus & Gracilis", ar: "العضلات المقربة للفخذ (Adductors)" },
    sub: { en: "Inner Thigh Sweep & Hip Extensor", ar: "كتلة الفخذ الداخلية ومساعدة القرفصاء" },
    fn: {
      en: "Pulls the thighs inward toward the midline and powerfully assists hip extension out of deep squats.",
      ar: "تقرب الفخذين للداخل وتساعد بقوة في الصعود من القرفصاء العميقة."
    },
    gym: [
      { name: { en: "Seated Hip Adduction Machine", ar: "جهاز ضم الفخذين للداخل" }, cue: { en: "Full stretch open, smooth 2-sec squeeze", ar: "إطالة كاملة للخارج وعصر ثانيتين للداخل" } },
      { name: { en: "Copenhagen Adductor Plank", ar: "بلانك كوبنهاغن للمقربات" }, cue: { en: "Top leg on bench, lift hips cleanly", ar: "الرجل العلوية على البنش وارفع الورك" } },
      { name: { en: "Sumo Squat / Wide-Stance Leg Press", ar: "سكوات السومو أو دفع الأرجل بوقفة واسعة" }, cue: { en: "Toes out 40°, deep controlled depth", ar: "أصابع القدم للخارج ٤٠ درجة ونزول عميق" } },
      { name: { en: "Cable Standing Hip Adduction", ar: "ضم الرجل للداخل بالكابل واقفاً" }, cue: { en: "Sweep leg across midline smoothly", ar: "اسحب الرجل عبر منتصف الجسم بسلاسة" } }
    ],
    home: [
      { name: { en: "Copenhagen Plank (Couch / Chair)", ar: "بلانك كوبنهاغن المنزلي على الأريكة" }, cue: { en: "3 × 20-30 sec per side (knee or ankle)", ar: "٣ × ٢٠-٣٠ ثانية لكل جانب" } },
      { name: { en: "Cossack Squats (Side-to-Side)", ar: "سكوات القوزاق الجانبي (Cossack Squat)" }, cue: { en: "Deep lateral lunge, feel inner thigh stretch", ar: "نزول جانبي عميق مع إطالة الفخذ الداخلي" } },
      { name: { en: "Side-Lying Inner Thigh Leg Lifts", ar: "رفع الرجل السفلية مستلقياً على الجنب" }, cue: { en: "3 sets × 20 slow reps with top pause", ar: "٣ مجموعات × ٢٠ تكراراً مع توقف" } },
      { name: { en: "Sumo Squat Pulse Holds", ar: "سكوات السومو الواسع مع الثبات" }, cue: { en: "Wide stance, knees tracking over toes", ar: "وقفة واسعة والركبتان باتجاه الأصابع" } }
    ]
  },

  rectus_femoris: {
    region: { en: "QUADRICEPS • CENTER THIGH", ar: "الفخذ الأمامي • المستقيمة الفخذية" },
    name: { en: "Rectus Femoris", ar: "العضلة المستقيمة الفخذية (Rectus Femoris)" },
    sub: { en: "Central Quad & Hip-Flexing Quad Head", ar: "الرأس الأوسط لعضلة الفخذ الأمامية" },
    fn: {
      en: "The only quad muscle crossing both hip and knee; extends the knee and flexes the hip.",
      ar: "العضلة الوحيدة في الفخذ الأمامي التي تعبر مفصلي الورك والركبة معاً."
    },
    gym: [
      { name: { en: "Seated Leg Extension (Seat Back Reclined)", ar: "مد الأرجل على الماكينة (ظهر مائل للخلف)" }, cue: { en: "Reclining seat stretches rectus femoris fully", ar: "إمالة الظهر للخلف تزيد إطالة وتفعيل العضلة" } },
      { name: { en: "Reverse Nordic Curl", ar: "تمرين نورديك العكسي (Reverse Nordic)" }, cue: { en: "Keep hips straight, lean back slowly", ar: "أبقِ الورك مستقيماً وامل للخلف ببطء" } },
      { name: { en: "Sissy Squat (Machine or Plate-Supported)", ar: "سيسي سكوات (Sissy Squat)" }, cue: { en: "Push knees forward, keep torso straight", ar: "ادفع الركبتين للأمام مع استقامة الجذع" } },
      { name: { en: "High-Bar Squat / Hack Squat", ar: "سكوات عالي البار أو هاك سكوات" }, cue: { en: "Full knee flexion at bottom", ar: "ثني كامل للركبة في الأسفل" } }
    ],
    home: [
      { name: { en: "Bodyweight Reverse Nordic Curls", ar: "نورديك عكسي بوزن الجسم على وسادة" }, cue: { en: "3 sets × 8-12 deep controlled reps", ar: "٣ مجموعات × ٨-١٢ تكراراً عميقاً" } },
      { name: { en: "Doorframe-Assisted Sissy Squats", ar: "سيسي سكوات بمساعدة إطار الباب" }, cue: { en: "Rise onto balls of feet, knees forward", ar: "ارتفع على مقدمة القدم وادفع الركبتين للأمام" } },
      { name: { en: "Seated Single-Leg Straight Raise", ar: "رفع الرجل المستقيمة جالساً على الأرض" }, cue: { en: "Lean slightly back, lift heel 15x", ar: "امل قليلاً للخلف وارفع الكعب ١٥ مرة" } },
      { name: { en: "Spanish Squat (Towel Behind Knees)", ar: "السكوات الإسباني بمنشفة خلف الركبتين" }, cue: { en: "Anchor towel to pole/door, sit back upright", ar: "ثبّت المنشفة واجلس بظهر مستقيم" } }
    ]
  },

  vastus_lateralis: {
    region: { en: "QUADRICEPS • OUTER SWEEP", ar: "الفخذ الأمامي • المتسعة الوحشية (الخارجية)" },
    name: { en: "Vastus Lateralis", ar: "المتسعة الوحشية - القوس الخارجي (Vastus Lateralis)" },
    sub: { en: "Outer Quad Sweep Muscle", ar: "العضلة المسؤولة عن القوس الخارجي للفخذ" },
    fn: {
      en: "Largest of the four quadriceps muscles; extends the knee and creates the outer quad sweep.",
      ar: "أكبر رؤوس الفخذ الأربعة، تمد الركبة وتشكّل القوس الخارجي العريض للفخذ."
    },
    gym: [
      { name: { en: "Hack Squat / Pendulum Squat (Narrow Stance)", ar: "هاك سكوات بوقفة ضيقة" }, cue: { en: "Feet lower on platform for max knee bend", ar: "ضع القدمين أسفل المنصة لأقصى ثني للركبة" } },
      { name: { en: "45° Leg Press (Narrow-to-Medium Stance)", ar: "دفع الأرجل ٤٥ درجة بوقفة ضيقة" }, cue: { en: "Full depth without lower back lifting", ar: "نزول عميق دون ارتفاع أسفل الظهر" } },
      { name: { en: "Barbell High-Bar Back Squat", ar: "سكوات البار الخلفي العالي" }, cue: { en: "Heels elevated slightly if needed for depth", ar: "ارفع الكعبين قليلاً لعمق أكبر" } },
      { name: { en: "Seated Leg Extension", ar: "مد الأرجل على الماكينة" }, cue: { en: "2-sec squeeze at full knee lockout", ar: "عصر ثانيتين عند فرد الركبة بالكامل" } }
    ],
    home: [
      { name: { en: "Heel-Elevated Narrow Squat (Cyclist Squat)", ar: "سكوات ضيق مع رفع الكعبين على كتاب" }, cue: { en: "Upright torso, knees track forward", ar: "جذع مستقيم والركبتان تتقدمان للأمام" } },
      { name: { en: "Bulgarian Split Squat (Upright Torso)", ar: "السكوات البلغاري بجذع مستقيم" }, cue: { en: "Shorter stance emphasizes outer/front quad", ar: "خطوة أقصر تركز على الفخذ الأمامي" } },
      { name: { en: "Single-Leg Pistol / Box Squat", ar: "سكوات الرجل الواحدة على كرسي" }, cue: { en: "Control descent without plopping down", ar: "تحكم في النزول دون سقوط سريع" } },
      { name: { en: "Wall Sit (90° Knee Angle)", ar: "الجلوس على الجدار بزاوية ٩٠ درجة" }, cue: { en: "4 × 45-60 sec intense quad burn", ar: "٤ × ٤٥-٦٠ ثانية" } }
    ]
  },

  vastus_medialis: {
    region: { en: "QUADRICEPS • INNER TEARDROP", ar: "الفخذ الأمامي • المتسعة الإنسية (الدمعة)" },
    name: { en: "Vastus Medialis (VMO)", ar: "المتسعة الإنسية - عضلة الدمعة (VMO)" },
    sub: { en: "Inner Knee Teardrop & Knee Stabilizer", ar: "عضلة الدمعة فوق الركبة من الداخل" },
    fn: {
      en: "Extends the knee (especially in the final 15°-30° and deep flexion) and stabilizes the kneecap.",
      ar: "تمد الركبة وتثبت صابونة الركبة، وتشكّل عضلة الدمعة البارزة فوق الركبة من الداخل."
    },
    gym: [
      { name: { en: "Heel-Elevated Front Squat / Hack Squat", ar: "سكوات أمامي أو هاك سكوات مع رفع الكعبين" }, cue: { en: "Full hamstring-to-calf depth loads VMO", ar: "النزول الكامل يحفز عضلة الدمعة بقوة" } },
      { name: { en: "Spanish Squat / Belt Squat", ar: "السكوات الإسباني أو سكوات الحزام" }, cue: { en: "Drive knees forward over toes", ar: "ادفع الركبتين للأمام فوق الأصابع" } },
      { name: { en: "Terminal Knee Extensions (Cable/Band)", ar: "مد الركبة النهائي بالكابل (TKE)" }, cue: { en: "Lock knee fully and squeeze VMO hard", ar: "افرد الركبة بالكامل واعصر عضلة الدمعة" } },
      { name: { en: "Leg Extension (Last 30° Focus + Full ROM)", ar: "مد الأرجل بتركيز على قمة الفرد" }, cue: { en: "Hold top lockout 2 sec each rep", ar: "اثبت في أعلى الفرد ثانيتين" } }
    ],
    home: [
      { name: { en: "Poliquin Step-Ups (Heel Elevated)", ar: "صعود الدرجة مع رفع الكعب (Poliquin Step-Up)" }, cue: { en: "Tap opposite heel lightly, 3 × 15 per leg", ar: "لامس الأرض بالكعب المقابل برفق، ٣ × ١٥" } },
      { name: { en: "ATG Split Squat (Full Knee Over Toe)", ar: "طعن عميق مع تقدم الركبة أمام الأصابع" }, cue: { en: "Elevate front foot on step if tight", ar: "ارفع القدم الأمامية على درجة عند الحاجة" } },
      { name: { en: "Cyclist Squats (Heels on Thick Book)", ar: "سكوات الدراجين (الكعبان على كتاب سميك)" }, cue: { en: "3-sec down, continuous tension", ar: "نزول ٣ ثوانٍ دون راحة في الأعلى" } },
      { name: { en: "Towel-Behind-Knee Terminal Extensions", ar: "مد الركبة النهائي بمنشفة خلف الركبة" }, cue: { en: "Pull towel tight, lock knee 25 reps", ar: "شد المنشفة وافرد الركبة ٢٥ تكراراً" } }
    ]
  },

  hamstrings: {
    region: { en: "BACK THIGH • HAMSTRINGS", ar: "الفخذ الخلفي • العضلات المأبضية" },
    name: { en: "Hamstrings (Biceps Femoris & Semitendinosus)", ar: "عضلات الفخذ الخلفية (Hamstrings)" },
    sub: { en: "Rear Thigh Knee Flexors & Hip Extensors", ar: "مثنيات الركبة وباسطات الورك الخلفية" },
    fn: {
      en: "Flexes the knee and extends the hip; essential for sprint speed, knee health, and leg balance.",
      ar: "تثني الركبة وتمد الورك للخلف، وهي أساسية لسرعة الجري وتوازن الساق."
    },
    gym: [
      { name: { en: "Seated Leg Curl Machine", ar: "ثني الأرجل جالساً على الماكينة" }, cue: { en: "Trains hamstrings in lengthened hip-flexed position", ar: "يدرب العضلة في وضع الإطالة القصوى" } },
      { name: { en: "Barbell / Dumbbell Romanian Deadlift", ar: "الرفعة الميتة الرومانية" }, cue: { en: "Soft knees, push hips back until deep stretch", ar: "ثني بسيط بالركبة ودفع الورك للخلف" } },
      { name: { en: "Lying Leg Curl Machine", ar: "ثني الأرجل مستلقياً على البطن" }, cue: { en: "Keep hips pressed into pad, 3-sec lowering", ar: "ألصق الورك بالمقعد وانزل ببطء" } },
      { name: { en: "Nordic Hamstring Curl", ar: "تمرين نورديك للفخذ الخلفي" }, cue: { en: "Slow eccentric descent with straight hips", ar: "نزول بطيء مع استقامة الورك" } }
    ],
    home: [
      { name: { en: "Floor Towel / Sock Hamstring Sliders", ar: "انزلاق الكعبين بالمنشفة على الأرض" }, cue: { en: "Bridge hips up, slide heels out & curl back", ar: "ارفع الورك وازحف بالكعبين للخارج والداخل" } },
      { name: { en: "Anchored Nordic Hamstring Negatives", ar: "نورديك عكسي مع تثبيت الكعبين تحت الأريكة" }, cue: { en: "Lower torso as slowly as possible", ar: "أنزل الجذع بأبطأ ما يمكن" } },
      { name: { en: "Single-Leg Elevated Glute-Ham Bridge", ar: "جسر الفخذ الخلفي على رجل واحدة (كعب على كرسي)" }, cue: { en: "Knee slightly bent ~120° to hit hamstrings", ar: "ركبة مثنية قليلاً للتركيز على الفخذ الخلفي" } },
      { name: { en: "Single-Leg Romanian Deadlift", ar: "الرفعة الرومانية على رجل واحدة" }, cue: { en: "3-sec eccentric stretch each rep", ar: "٣ ثوانٍ إطالة في كل تكرار" } }
    ]
  },

  tibialis_anterior: {
    region: { en: "LOWER LEG • FRONT SHIN", ar: "الساق • الظنبوبية الأمامية (القصبة)" },
    name: { en: "Tibialis Anterior", ar: "العضلة الظنبوبية الأمامية (Tibialis Anterior)" },
    sub: { en: "Front Shin Dorsiflexor & Shin-Splint Shield", ar: "عضلة مقدمة الساق وواقية القصبة" },
    fn: {
      en: "Pulls the foot/toes upward (dorsiflexion), decelerates foot strike, and protects against shin splints.",
      ar: "ترفع مشط القدم للأعلى وتمتص الصدمات أثناء الجري والقفز وتحمي من آلام القصبة."
    },
    gym: [
      { name: { en: "Tib Bar / Machine Tibialis Raise", ar: "رفع مشط القدم بجهاز التيبياليس (Tib Bar)" }, cue: { en: "Full plantar stretch, pull toes high", ar: "إطالة كاملة للأسفل ورفع المشط عالياً" } },
      { name: { en: "Cable Ankle Dorsiflexion (Foot Strap)", ar: "سحب مشط القدم بالكابل" }, cue: { en: "20-25 reps per foot", ar: "٢٠-٢٥ تكراراً لكل قدم" } },
      { name: { en: "Wall-Supported Standing Tibialis Raise", ar: "رفع مشط القدم واقفاً بمحاذاة الجدار" }, cue: { en: "Feet 2 feet ahead of wall, lift toes high", ar: "القدمان أمام الجدار وارفع الأصابع عالياً" } },
      { name: { en: "Dumbbell-Between-Feet Tib Raise", ar: "رفع مشط القدم مع دمبل بين القدمين" }, cue: { en: "Sit on bench with ankles hanging off", ar: "اجلس على البنش والكاحلان خارج الحافة" } }
    ],
    home: [
      { name: { en: "Wall-Lean Tibialis Raises", ar: "رفع مشط القدم بالاستناد على الجدار" }, cue: { en: "3 sets × 25-30 reps until deep shin burn", ar: "٣ مجموعات × ٢٥-٣٠ تكراراً" } },
      { name: { en: "Single-Leg Standing Tibialis Raise", ar: "رفع مشط القدم على رجل واحدة" }, cue: { en: "Hold wall for balance, full range", ar: "استند على الجدار للتوازن بمدى كامل" } },
      { name: { en: "Heel-Walks (Toes Pulled Up High)", ar: "المشي على الكعبين مع رفع الأصابع" }, cue: { en: "Walk 40 steps × 3 sets", ar: "امشِ ٤٠ خطوة × ٣ مجموعات" } },
      { name: { en: "Backpack-Strap Foot Dorsiflexion", ar: "رفع مشط القدم بحزام حقيبة وزن" }, cue: { en: "Sit on chair edge, pull toes up", ar: "اجلس على حافة كرسي وارفع المشط" } }
    ]
  },

  gastrocnemius: {
    region: { en: "LOWER LEG • UPPER CALF", ar: "الساق • السمانة العلوية (الساقية)" },
    name: { en: "Gastrocnemius (Medial & Lateral Heads)", ar: "عضلة السمانة العلوية (Gastrocnemius)" },
    sub: { en: "Diamond Upper Calf Muscle", ar: "العضلة الماسية لأعلى السمانة" },
    fn: {
      en: "Plantarflexes the ankle with a straight knee; forms the two prominent upper diamond heads of the calf.",
      ar: "ترفع الكعب للأعلى والركبة مستقيمة، وتشكّل الرأسين العلويين البارزين للسمانة."
    },
    gym: [
      { name: { en: "Standing Calf Raise Machine", ar: "رفع السمانة واقفاً على الماكينة" }, cue: { en: "Straight knees, 2-sec stretch at bottom", ar: "ركبتان مستقيمتان وإطالة ثانيتين بالأسفل" } },
      { name: { en: "Straight-Leg Press Calf Raise", ar: "رفع السمانة على جهاز دفع الأرجل" }, cue: { en: "Balls of feet on edge, no bouncing", ar: "مقدمة القدم على الحافة دون ارتداد" } },
      { name: { en: "Single-Leg Dumbbell Calf Raise on Step", ar: "رفع السمانة على درجة برجل واحدة ودمبل" }, cue: { en: "Full range of motion, pause at peak", ar: "مدى حركي كامل وتوقف في الأعلى" } },
      { name: { en: "Smith Machine Elevated Calf Raise", ar: "رفع السمانة على جهاز السميث" }, cue: { en: "4 sets × 10-15 strict reps", ar: "٤ مجموعات × ١٠-١٥ تكراراً صارماً" } }
    ],
    home: [
      { name: { en: "Single-Leg Elevated Stair Calf Raise", ar: "رفع السمانة على درجة سلم برجل واحدة" }, cue: { en: "Drop heel below step, hold top 2 sec", ar: "أنزل الكعب أسفل الدرجة واثبت ثانيتين" } },
      { name: { en: "Backpack Single-Leg Calf Raise", ar: "رفع السمانة برجل واحدة مع حقيبة ظهر" }, cue: { en: "3-sec eccentric stretch each rep", ar: "٣ ثوانٍ نزول بطيء في كل تكرار" } },
      { name: { en: "Double-Leg High-Rep Stair Calf Raises", ar: "رفع السمانة بكلتا القدمين بتكرارات عالية" }, cue: { en: "3 sets × 25-30 controlled reps", ar: "٣ مجموعات × ٢٥-٣٠ تكراراً" } },
      { name: { en: "Stiff-Knee Pogo Hops", ar: "قفزات البوغو بركبتين شبه مستقيمتين" }, cue: { en: "Spring off balls of feet, 3 × 30 sec", ar: "اقفز من مقدمة القدم، ٣ × ٣٠ ثانية" } }
    ]
  },

  soleus: {
    region: { en: "LOWER LEG • DEEP & LOWER CALF", ar: "الساق • العضلة النعلية (السمانة السفلية)" },
    name: { en: "Soleus", ar: "العضلة النعلية (Soleus)" },
    sub: { en: "Deep Lower Calf & Endurance Muscle", ar: "العضلة السفلية العميقة للسمانة" },
    fn: {
      en: "Plantarflexes the ankle when the knee is bent; adds lower-leg thickness and postural endurance.",
      ar: "ترفع الكعب عندما تكون الركبة مثنية، وتضيف عرضاً وسماكة لأسفل الساق."
    },
    gym: [
      { name: { en: "Seated Calf Raise Machine (Bent Knee)", ar: "رفع السمانة جالساً على الماكينة" }, cue: { en: "90° knee bend isolates soleus completely", ar: "ثني الركبة ٩٠ درجة يعزل النعلية بالكامل" } },
      { name: { en: "Bent-Knee Leg Press Calf Raise", ar: "رفع السمانة بركبة مثنية على الليغ بريس" }, cue: { en: "Keep knees slightly bent throughout", ar: "حافظ على ثني الركبتين طوال الحركة" } },
      { name: { en: "Hack Squat Bent-Knee Calf Raise", ar: "رفع السمانة بركبة مثنية على الهاك سكوات" }, cue: { en: "Deep stretch + 2-sec pause at bottom", ar: "إطالة عميقة وتوقف ثانيتين بالأسفل" } },
      { name: { en: "Heavy Sled Push (Bent Knee Drive)", ar: "دفع الزلاجة الثقيلة" }, cue: { en: "Strong sustained soleus loading", ar: "تحميل مستمر وقوي للعضلة النعلية" } }
    ],
    home: [
      { name: { en: "Seated Calf Raise (Heavy Backpack on Knees)", ar: "رفع السمانة جالساً مع حقيبة ثقيلة على الركبتين" }, cue: { en: "Place toes on thick book for full stretch", ar: "ضع الأصابع على كتاب سميك لإطالة كاملة" } },
      { name: { en: "Wall-Sit Calf Raises", ar: "رفع الكعبين أثناء الجلوس على الجدار" }, cue: { en: "Knees at 90°, raise heels high 20x", ar: "الركبتان بزاوية ٩٠ وارفع الكعبين ٢٠ مرة" } },
      { name: { en: "Bent-Knee Single-Leg Calf Raise", ar: "رفع السمانة برجل واحدة وركبة مثنية" }, cue: { en: "Hold chair for balance, keep knee bent 30°", ar: "امسك كرسياً وأبقِ الركبة مثنية ٣٠ درجة" } },
      { name: { en: "Squat-Hold Heel Lifts", ar: "رفع الكعبين في وضعية القرفصاء" }, cue: { en: "3 sets × 20 reps", ar: "٣ مجموعات × ٢٠ تكراراً" } }
    ]
  }
};
