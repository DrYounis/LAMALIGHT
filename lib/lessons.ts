/* ================================================================
   10 Home Candle-Making Subjects — Curated Guides + Motion Videos
   Bilingual EN / AR
   ================================================================ */

export interface ExternalResource {
  title: string;
  titleAr: string;
  source: string;
  type: 'guide' | 'video' | 'safety';
  url: string;
}

export interface CandleLesson {
  id: number;
  code: string;
  slug: string;
  level: 'beginner' | 'intermediate' | 'artisan';
  duration: string;
  keyMetric: string;
  keyMetricAr: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  visualStory: string;
  visualStoryAr: string;
  steps: { en: string; ar: string }[];
  proTip: { en: string; ar: string };
  videoUrl: string;
  posterUrl: string;
  resources: ExternalResource[];
}

export const CANDLE_LESSONS: CandleLesson[] = [
  {
    id: 1,
    code: '01',
    slug: 'choosing-your-wax',
    level: 'beginner',
    duration: '12s',
    keyMetric: '49–55°C Soy Melt',
    keyMetricAr: 'انصهار الصويا 49–55°م',
    title: 'Choosing Your Wax: Soy vs. Beeswax vs. Coconut',
    titleAr: 'اختيار الشمع المناسب: الصويا أم النحل أم جوز الهند',
    summary:
      'Understand how natural waxes differ in melt point, scent throw, and burn speed so you pick the best base for home container candles.',
    summaryAr:
      'تعرّفي على الفروق بين الشموع الطبيعية في درجة الانصهار وفوحان العطر وسرعة الاحتراق لاختيار القاعدة الأنسب لشموعك.',
    visualStory: 'Three wax columns melting side-by-side at their true melt points.',
    visualStoryAr: 'مقارنة بصرية متحركة لثلاثة أنواع شمع ودرجات انصهارها الحقيقية.',
    steps: [
      {
        en: 'Start with 100% container soy wax (such as Golden Brands 464 or NatureWax C-3) for clean, beginner-friendly pours.',
        ar: 'ابدئي بشمع الصويا المخصص للأوعية 100% (مثل Golden Brands 464 أو C-3) لسهولة الصب ونظافة الاحتراق.',
      },
      {
        en: 'Use beeswax or pillar soy blends when sculpting freestanding floral roses or pillar shapes.',
        ar: 'اختاري شمع النحل أو شمع القوالب عند نحت الورود الشمعية أو الشموع القائمة بذاتها.',
      },
      {
        en: 'Store wax flakes in a cool, dry cabinet away from direct sunlight so they stay fresh.',
        ar: 'احفظي رقائق الشمع في مكان بارد وجاف بعيدًا عن أشعة الشمس المباشرة.',
      },
    ],
    proTip: {
      en: 'Pure soy wax burns up to 40% slower than paraffin and washes out of pitchers with warm soapy water.',
      ar: 'يحترق شمع الصويا النقي أبطأ بنسبة تصل إلى 40% من البارافين ويسهل تنظيفه بالماء الدافئ والصابون.',
    },
    videoUrl: '/videos/lesson-01.mp4',
    posterUrl: '/videos/lesson-01-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Soy Wax Beginner Guide',
        titleAr: 'CandleScience — دليل شمع الصويا للمبتدئين',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/how-to-make-a-soy-candle/',
      },
      {
        title: 'Bramble Berry — Candle Making Wax Types',
        titleAr: 'Bramble Berry — دليل أنواع شمع الشموع',
        source: 'Bramble Berry',
        type: 'guide',
        url: 'https://www.brambleberry.com/articles/candle-making',
      },
    ],
  },
  {
    id: 2,
    code: '02',
    slug: 'essential-home-tools',
    level: 'beginner',
    duration: '12s',
    keyMetric: 'Double Boiler',
    keyMetricAr: 'حمام مائي آمن',
    title: 'Essential Home Tools & Double-Boiler Setup',
    titleAr: 'الأدوات الأساسية وتجهيز الحمام المائي',
    summary:
      'Set up a safe kitchen candle station with a digital scale, infrared thermometer, pouring pitcher, and gentle simmering water bath.',
    summaryAr:
      'جهّزي ركن صناعة الشموع بأمان باستخدام الميزان الرقمي، ومقياس الحرارة، وإبريق الصب، والحمام المائي الهادئ.',
    visualStory: 'Animated double-boiler showing gentle indirect heat transfer without scorching.',
    visualStoryAr: 'رسم متحرك يوضح انتقال الحرارة الهادئ عبر الحمام المائي دون حرق الشمع.',
    steps: [
      {
        en: 'Cover a flat, draft-free worktop with parchment paper for effortless cleanup.',
        ar: 'غطّي سطح عمل مستوٍ وبعيد عن تيارات الهواء بورق الزبدة لتسهيل التنظيف.',
      },
      {
        en: 'Place a stainless pouring pitcher inside a saucepan with 3–4 cm of gently simmering water—never melt wax over direct flame.',
        ar: 'ضعي إبريق الصب داخل قدر يحتوي على 3 إلى 4 سم من الماء الهاديء الغليان، وتجنّبي إذابة الشمع على النار المباشرة.',
      },
      {
        en: 'Keep a digital kitchen scale (grams) and thermometer beside you before you turn on the heat.',
        ar: 'احرصي على وجود ميزان مطبخ رقمي بالغرام ومقياس حرارة بجانبك قبل بدء التسخين.',
      },
    ],
    proTip: {
      en: 'Dedicate your pouring pitcher and silicone spatula to candle making only—never reuse them for food.',
      ar: 'خصّصي إبريق الصب وملعقة السيليكون لصناعة الشموع فقط ولا تستخدميها للطعام.',
    },
    videoUrl: '/videos/lesson-02.mp4',
    posterUrl: '/videos/lesson-02-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Beginner Candle Making Video',
        titleAr: 'CandleScience — فيديو أساسيات صناعة الشموع',
        source: 'YouTube / CandleScience',
        type: 'video',
        url: 'https://www.youtube.com/c/CandleScience',
      },
      {
        title: 'The Spruce Crafts — Candle Making Supplies',
        titleAr: 'The Spruce Crafts — قائمة أدوات صناعة الشموع',
        source: 'The Spruce Crafts',
        type: 'guide',
        url: 'https://www.thesprucecrafts.com/candle-making-4162886',
      },
    ],
  },
  {
    id: 3,
    code: '03',
    slug: 'wax-weight-formula',
    level: 'beginner',
    duration: '12s',
    keyMetric: 'Water × 0.86',
    keyMetricAr: 'وزن الماء × 0.86',
    title: 'The 0.86 Wax Weight Formula',
    titleAr: 'معادلة حساب وزن الشمع الدقيقة (× 0.86)',
    summary:
      'Stop guessing how many wax flakes fit your jar. Measure water weight once and multiply by 0.86 for zero waste.',
    summaryAr:
      'وداعًا للتخمين؛ قيسي وزن الماء داخل الوعاء واضربيه في 0.86 لتحصلي على وزن الشمع الدقيق دون هدر.',
    visualStory: 'Digital scale calculating 200g water × 0.86 = 172g soy wax in real time.',
    visualStoryAr: 'ميزان رقمي متحرك يحسب 200 جم ماء × 0.86 = 172 جم شمع صويا بدقة.',
    steps: [
      {
        en: 'Place your empty jar on a digital scale and press Tare (0 g).',
        ar: 'ضعي الوعاء الفارغ على الميزان الرقمي واضغطي على زر التصفير (Tare).',
      },
      {
        en: 'Fill the jar with water up to your desired fill line (about 1.2 cm below the rim) and record the weight in grams.',
        ar: 'املئي الوعاء بالماء حتى مستوى التعبئة المطلوب (قبل الحافة بـ 1.2 سم تقريبًا) وسجّلي الوزن بالغرام.',
      },
      {
        en: 'Multiply the water weight by 0.86 (wax is less dense than water) to get the exact weight of soy wax flakes needed.',
        ar: 'اضربي وزن الماء في 0.86 (لأن كثافة الشمع أقل من الماء) لتحصلي على الوزن الدقيق لرقائق الصويا.',
      },
    ],
    proTip: {
      en: 'Always measure wax and fragrance oil by weight in grams—never by cups or tablespoons.',
      ar: 'قيسي الشمع والزيت العطري دائمًا بالوزن (غرام) وليس بالأكواب أو الملاعق.',
    },
    videoUrl: '/videos/lesson-03.mp4',
    posterUrl: '/videos/lesson-03-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Wax & Fragrance Calculator',
        titleAr: 'CandleScience — حاسبة الشمع والزيت العطري',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/how-to-measure-wax-and-fragrance-oil/',
      },
    ],
  },
  {
    id: 4,
    code: '04',
    slug: 'wick-sizing-centering',
    level: 'beginner',
    duration: '12s',
    keyMetric: 'Match Jar Ø',
    keyMetricAr: 'مقاس الفتيل حسب القطر',
    title: 'Wick Sizing & Centering Mastery',
    titleAr: 'اختيار مقاس الفتيل وتثبيته في المركز',
    summary:
      'The wick is the engine of your candle. Match wick thickness to internal jar diameter to prevent tunneling or black soot.',
    summaryAr:
      'الفتيل هو قلب الشمعة؛ اختاري سماكته وفق القطر الداخلي للوعاء لتفادي الاحتراق النفقي أو الدخان الأسود.',
    visualStory: 'Three jars comparing Undersized (tunneling), Ideal (full melt pool), and Oversized (soot).',
    visualStoryAr: 'مقارنة متحركة لثلاثة أوعية: فتيل صغير (نفق)، ومثالي (ذوبان متكامل)، وكبير (سخام).',
    steps: [
      {
        en: 'Measure the inner diameter of your jar in centimeters (not the height) and consult a wick sizing chart (CD, ECO, or wood).',
        ar: 'قيسي القطر الداخلي للوعاء بالسنتيمتر (وليس الارتفاع) وراجعي جدول مقاسات الفتائل.',
      },
      {
        en: 'Wipe the inside of the jar with isopropyl alcohol, then secure the wick tab dead-center with a heat-safe wick sticker.',
        ar: 'نظّفي الوعاء من الداخل بالكحول الطبي، ثم ثبّتي قاعدة الفتيل في المنتصف تمامًا بملصق مخصص للحرارة.',
      },
      {
        en: 'Pull the wick taut and lock it straight across the rim using a wick bar or clothespin.',
        ar: 'شدّي الفتيل باستقامة وثبّتيه على حافة الوعاء بحامل الفتيل أو مشبك خشبي.',
      },
    ],
    proTip: {
      en: 'An ideal wick melts wax all the way to the glass edge in roughly 1 hour per 2.5 cm (1 inch) of jar diameter.',
      ar: 'الفتيل المثالي يُذيب الشمع حتى حافة الزجاج خلال ساعة تقريبًا لكل 2.5 سم من قطر الوعاء.',
    },
    videoUrl: '/videos/lesson-04.mp4',
    posterUrl: '/videos/lesson-04-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Interactive Wick Guide',
        titleAr: 'CandleScience — دليل اختيار الفتيل التفاعلي',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/wick-guide/',
      },
      {
        title: 'Bramble Berry — Wick Selection Video Tips',
        titleAr: 'Bramble Berry — نصائح مصوّرة لاختيار الفتيل',
        source: 'YouTube / Bramble Berry',
        type: 'video',
        url: 'https://www.youtube.com/c/BrambleBerry',
      },
    ],
  },
  {
    id: 5,
    code: '05',
    slug: 'fragrance-load-blending',
    level: 'intermediate',
    duration: '12s',
    keyMetric: '6%–10% Load',
    keyMetricAr: 'نسبة العطر 6%–10%',
    title: 'Fragrance Load & Scent Blending (6%–10%)',
    titleAr: 'نسبة الزيت العطري ومزج النوتات (6%–10%)',
    summary:
      'Calculate safe fragrance loads, layer top/heart/base notes, and stir gently for two full minutes so oil binds to wax.',
    summaryAr:
      'احسبي النسبة الآمنة للزيت العطري، ووازني نوتات القمة والقلب والقاعدة مع التقليب الهادئ لدقيقتين كاملتين.',
    visualStory: 'Beaker filling to 8% fragrance load (16g per 200g wax) with a 2-minute gentle stir.',
    visualStoryAr: 'رسم متحرك لإضافة 8% زيت عطري (16 جم لكل 200 جم شمع) مع مؤقت تقليب دقيقتين.',
    steps: [
      {
        en: 'Use candle-safe fragrance oils (phthalate-free) at 6% to 8% for soy wax—for 200 g of wax at 8%, add 16 g of oil.',
        ar: 'استخدمي زيوتًا عطرية مخصصة للشموع بنسبة 6% إلى 8% مع شمع الصويا؛ أي 16 جم عطر لكل 200 جم شمع عند 8%.',
      },
      {
        en: 'Add fragrance at 85°C (185°F) right off the heat so wax molecules expand and bond cleanly.',
        ar: 'أضيفي الزيت العطري عند 85°م بعد رفع الإبريق عن الحرارة ليرتبط جيدًا بجزيئات الشمع.',
      },
      {
        en: 'Stir slowly and continuously for a full 2 minutes—avoid whipping air bubbles into the wax.',
        ar: 'قلّبي برفق وبشكل متواصل لمدة دقيقتين كاملتين دون إدخال فقاعات هواء.',
      },
    ],
    proTip: {
      en: 'Never exceed 10% fragrance load in soy wax; excess oil causes sweating on the surface and clogs the wick.',
      ar: 'لا تتجاوزي 10% زيتًا عطريًا في شمع الصويا؛ فالزيادة تسبب تعرّق السطح وانسداد الفتيل.',
    },
    videoUrl: '/videos/lesson-05.mp4',
    posterUrl: '/videos/lesson-05-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Fragrance Oil Blending Guide',
        titleAr: 'CandleScience — دليل مزج الزيوت العطرية',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/how-to-blend-fragrance-oils/',
      },
    ],
  },
  {
    id: 6,
    code: '06',
    slug: 'golden-temperatures',
    level: 'intermediate',
    duration: '12s',
    keyMetric: '85°C → 57°C',
    keyMetricAr: '85°م ← 57°م',
    title: 'The Golden Temperatures: Melt, Bind & Pour',
    titleAr: 'درجات الحرارة الذهبية: الإذابة والمزج والصب',
    summary:
      'Temperature control is the secret to glossy tops and strong scent throw. Master the three thermal milestones for soy wax.',
    summaryAr:
      'ضبط الحرارة هو سر السطح الأملس وفوحان العطر القوي؛ أتقني المحطات الحرارية الثلاث لشمع الصويا.',
    visualStory: 'Precision thermometer climbing to 85°C to bind oil, then cooling to 57°C for pouring.',
    visualStoryAr: 'مقياس حرارة متحرك يصعد إلى 85°م لمزج العطر ثم يبرد تدريجيًا إلى 57°م للصب.',
    steps: [
      {
        en: 'Melt soy wax steadily to 85°C (185°F), stirring occasionally until crystal clear.',
        ar: 'أذيبي شمع الصويا تدريجيًا حتى 85°م مع التحريك الخفيف حتى يصبح صافيًا تمامًا.',
      },
      {
        en: 'Remove from heat, blend in dye and fragrance oil at 80–85°C, and stir gently for 2 minutes.',
        ar: 'ارفعي الإبريق عن الحرارة، أضيفي اللون والعطر بين 80 و85°م، وقلّبي برفق لدقيقتين.',
      },
      {
        en: 'Let the wax cool to 55–60°C (130–140°F) until slightly cloudy-silky before pouring.',
        ar: 'اتركي الشمع يبرد حتى 55–60°م ليصبح قوامه حريريًا قبل البدء بالصب.',
      },
    ],
    proTip: {
      en: 'Pouring too hot causes sinkholes and glass pull-away; pouring too cold traps air pockets.',
      ar: 'الصب بحرارة مرتفعة يسبب فجوات وانفصال الشمع عن الزجاج، والصب باردًا يحبس فقاعات الهواء.',
    },
    videoUrl: '/videos/lesson-06.mp4',
    posterUrl: '/videos/lesson-06-poster.jpg',
    resources: [
      {
        title: 'Bramble Berry — Soy Wax Temperature Guide',
        titleAr: 'Bramble Berry — دليل درجات حرارة شمع الصويا',
        source: 'Bramble Berry',
        type: 'guide',
        url: 'https://www.brambleberry.com/articles/candle-making',
      },
    ],
  },
  {
    id: 7,
    code: '07',
    slug: 'pouring-slow-cooling',
    level: 'intermediate',
    duration: '12s',
    keyMetric: '22°C Calm Room',
    keyMetricAr: 'غرفة 22°م بلا تيارات',
    title: 'Pouring & Slow Cooling Technique',
    titleAr: 'تقنية الصب الهادئ والتبريد البطيء',
    summary:
      'Prevent wet spots and bumpy tops by pre-warming glass jars, pouring slowly down the center, and insulating cooling candles.',
    summaryAr:
      'تجنّبي البقع الرطبة وتعرّج السطح بتدفئة الأوعية الزجاجية والصب البطيء والتبريد المتدرج.',
    visualStory: 'Warmed glass vessel filling smoothly with 1.2 cm headroom and even cooling.',
    visualStoryAr: 'صب بطيء ومتزن داخل وعاء زجاجي دافئ مع ترك فراغ 1.2 سم وتبريد متجانس.',
    steps: [
      {
        en: 'Pre-warm clean glass jars gently with a heat gun so the wax does not experience thermal shock.',
        ar: 'دفّئي الأوعية الزجاجية النظيفة قليلًا بمجفف الحرارة لتفادي الصدمة الحرارية.',
      },
      {
        en: 'Pour slowly and steadily near the wick, leaving 1.2 cm (½ inch) of headroom below the rim.',
        ar: 'صبّي الشمع ببطء وثبات قرب المنتصف، واتركي فراغًا بحدود 1.2 سم أسفل الحافة.',
      },
      {
        en: 'Space jars 8 cm apart on a wooden board (not cold marble) and leave undisturbed for 24 hours.',
        ar: 'ضعي الأوعية على لوح خشبي (لا رخام بارد) بمسافة 8 سم بينها واتركيها 24 ساعة دون تحريك.',
      },
    ],
    proTip: {
      en: 'Keep a tiny reserve of wax in your pitcher in case you want to top off a small dimple after setting.',
      ar: 'احتفظي بكمية قليلة من الشمع في الإبريق لملء أي انخفاض بسيط بعد التماسك.',
    },
    videoUrl: '/videos/lesson-07.mp4',
    posterUrl: '/videos/lesson-07-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Smooth Tops & Wet Spots Guide',
        titleAr: 'CandleScience — أسرار السطح الأملس وتفادي البقع الرطبة',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/troubleshooting-guide/',
      },
    ],
  },
  {
    id: 8,
    code: '08',
    slug: 'curing-first-burn',
    level: 'beginner',
    duration: '12s',
    keyMetric: '14-Day Cure • 6 mm',
    keyMetricAr: 'تعتيق 14 يومًا • 6 مم',
    title: 'Curing & The First Burn Ritual',
    titleAr: 'فترة التعتيق وطقوس الإشعال الأول',
    summary:
      'Patience transforms scent throw. Cure soy candles for 1–2 weeks and trim every wick to 6 mm before lighting.',
    summaryAr:
      'الصبر يصنع فارق الفوحان؛ عتّقي شموع الصويا أسبوعًا إلى أسبوعين، وقصّي الفتيل إلى 6 مم قبل كل إشعال.',
    visualStory: '14-day curing calendar locking aroma molecules + 6 mm wick trim animation.',
    visualStoryAr: 'تقويم 14 يومًا يوضح ثبات الجزيئات العطرية داخل الشمع مع قص الفتيل إلى 6 مم.',
    steps: [
      {
        en: 'Store finished candles lidded in a cool, dark cabinet for 7 to 14 days so fragrance fully binds into the soy crystal lattice.',
        ar: 'احفظي الشموع المغطاة في خزانة باردة ومظلمة من 7 إلى 14 يومًا ليثبت العطر في بنية الشمع.',
      },
      {
        en: 'Before the first light, trim the wick cleanly to 6 mm (¼ inch) using a wick trimmer.',
        ar: 'قبل أول إشعال، قصّي الفتيل إلى 6 مم (ربع بوصة) بمقص الفتيل.',
      },
      {
        en: 'Allow the first burn to reach the full glass rim (2–3 hours) to establish an even wax memory.',
        ar: 'اتركي الشمعة في أول إشعال حتى يذوب السطح كاملًا حتى الحواف (2 إلى 3 ساعات) لمنع الاحتراق النفقي.',
      },
    ],
    proTip: {
      en: 'Never burn any candle for more than 4 hours at a single stretch—let it cool, trim to 6 mm, and relight.',
      ar: 'لا تُبقي الشمعة مشتعلة أكثر من 4 ساعات متواصلة؛ دعيها تبرد، قصّي الفتيل، ثم أشعليها مجددًا.',
    },
    videoUrl: '/videos/lesson-08.mp4',
    posterUrl: '/videos/lesson-08-poster.jpg',
    resources: [
      {
        title: 'National Candle Association — Candle Care & Safety',
        titleAr: 'الجمعية الوطنية للشموع — العناية بالشموع وسلامتها',
        source: 'National Candle Association',
        type: 'safety',
        url: 'https://candles.org/fire-safety-candles/',
      },
    ],
  },
  {
    id: 9,
    code: '09',
    slug: 'troubleshooting-flaws',
    level: 'artisan',
    duration: '12s',
    keyMetric: 'Poke & Heat-Gun Fix',
    keyMetricAr: 'علاج الفجوات بمجفف الحرارة',
    title: 'Fixing Frosting, Sinkholes & Tunneling',
    titleAr: 'علاج التثليج والفجوات والاحتراق النفقي',
    summary:
      'Diagnose and repair the three most common home candle flaws like a pro using relief holes, heat guns, and wick adjustments.',
    summaryAr:
      'تعلّمي تشخيص أشهر ثلاثة عيوب في الشموع المنزلية وإصلاحها باحتراف باستخدام مجفف الحرارة وتعديل الفتيل.',
    visualStory: 'Cross-section of a sinkhole repaired by poking a relief hole and passing a warm heat gun.',
    visualStoryAr: 'مقطع عرضي لشمعة يُظهر إصلاح الفجوة السطحية بثقب تنفيس وتمرير مجفف الحرارة.',
    steps: [
      {
        en: 'Sinkholes: Poke 1–2 tiny relief holes near the wick with a skewer, then glide a low heat gun over the top until smooth.',
        ar: 'الفجوات: اصنعي ثقب تنفيس صغيرًا بجانب الفتيل بعود خشبي، ثم مرّري مجفف الحرارة على درجة منخفضة لتسوية السطح.',
      },
      {
        en: 'Frosting: White crystalline bloom is 100% natural in pure soy wax and never affects burn quality—pour slightly cooler to minimize it.',
        ar: 'التثليج: البلورات البيضاء ظاهرة طبيعية في شمع الصويا النقي ولا تؤثر في الاحتراق، ويقللها الصب بحرارة أبرد قليلًا.',
      },
      {
        en: 'Tunneling: Step up one wick size for your next batch, and always complete a full edge-to-edge first burn.',
        ar: 'الاحتراق النفقي: اختاري مقاس فتيل أكبر بدرجة في الدفعة التالية واحرصي على إتمام الإشعال الأول كاملًا.',
      },
    ],
    proTip: {
      en: 'Keep a candle testing notebook logging wax type, jar diameter, wick size, fragrance %, and pour temperature.',
      ar: 'احتفظي بدفتر تجارب لتسجيل نوع الشمع، وقطر الوعاء، ومقاس الفتيل، ونسبة العطر، وحرارة الصب.',
    },
    videoUrl: '/videos/lesson-09.mp4',
    posterUrl: '/videos/lesson-09-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Visual Troubleshooting Guide (Photos)',
        titleAr: 'CandleScience — دليل إصلاح عيوب الشموع بالصور',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/troubleshooting-guide/',
      },
    ],
  },
  {
    id: 10,
    code: '10',
    slug: 'safe-floral-candles',
    level: 'artisan',
    duration: '12s',
    keyMetric: '2 cm Safe Barrier',
    keyMetricAr: 'حاجز أمان 2 سم',
    title: 'Safe Floral Bouquet Candles & Botanical Wax Melts',
    titleAr: 'شموع الباقة الزهرية الآمنة ومكعبات الشمع النباتية',
    summary:
      'Dried flowers look magical but are flammable. Learn the double-glass hurricane method and flameless botanical wax melts.',
    summaryAr:
      'الزهور المجففة ساحرة لكنها قابلة للاشتعال؛ تعلّمي تقنية الزجاج المزدوج ومكعبات الشمع النباتية الآمنة.',
    visualStory: 'Double-glass hurricane jar locking dried rose petals safely outside the inner flame zone.',
    visualStoryAr: 'رسم متحرك لوعاء الزجاج المزدوج الذي يعزل الزهور المجففة تمامًا عن لهب الشمعة الداخلي.',
    steps: [
      {
        en: 'Double-Glass Method: Nest a smaller burning candle jar inside a wider outer glass and seal dried roses strictly in the outer gap.',
        ar: 'تقنية الزجاج المزدوج: ضعي وعاء شمعة صغيرًا داخل وعاء أكبر وثبّتي الورود المجففة في الفراغ الخارجي فقط.',
      },
      {
        en: '2 cm Surface Rule: Never place dried petals within 2 cm of the wick, and avoid bulky pinecones or twigs.',
        ar: 'قاعدة 2 سم: لا تضعي أي بتلات مجففة على مسافة تقل عن 2 سم من الفتيل، وتجنّبي الأغصان السميكة.',
      },
      {
        en: 'Botanical Wax Melts: Pour scented soy melt wax over rose buds and lavender in silicone molds for flameless home fragrance.',
        ar: 'مكعبات الشمع النباتية: صبّي شمع الفواحات المعطر فوق براعم الورد والخزامى في قوالب السيليكون لتعطير آمن بلا لهب.',
      },
    ],
    proTip: {
      en: 'Always include a safety warning label on gifted or sold candles: burn within sight, trim wick to 6 mm, keep away from drafts.',
      ar: 'ضعي دائمًا ملصق إرشادات السلامة أسفل كل شمعة: تُشعل تحت المراقبة، يُقص الفتيل إلى 6 مم، وتُبعد عن التيارات الهوائية.',
    },
    videoUrl: '/videos/lesson-10.mp4',
    posterUrl: '/videos/lesson-10-poster.jpg',
    resources: [
      {
        title: 'CandleScience — Botanical Wax Melts Tutorial',
        titleAr: 'CandleScience — شرح صناعة مكعبات الشمع النباتية',
        source: 'CandleScience',
        type: 'guide',
        url: 'https://www.candlescience.com/learning/how-to-make-wax-melts/',
      },
      {
        title: 'National Candle Association — Botanical Safety',
        titleAr: 'الجمعية الوطنية للشموع — سلامة الزهور في الشموع',
        source: 'National Candle Association',
        type: 'safety',
        url: 'https://candles.org/fire-safety-candles/',
      },
    ],
  },
];
