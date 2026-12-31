/* ================================================================
   Product & Review Data (Bilingual EN / AR)
   Prices are VAT-INCLUSIVE (15% Saudi VAT)
   ================================================================ */

export type ProductCategory = 'all' | 'floral' | 'gourmand' | 'custom' | 'gifts';

export interface ScentNotes {
  top: { en: string; ar: string };
  heart: { en: string; ar: string };
  base: { en: string; ar: string };
}

export interface Product {
  id: number;
  name: string;
  nameAr: string;
  scent: string;
  scentAr: string;
  description: string;
  descriptionAr: string;
  price: number; // SAR, VAT-inclusive
  image: string;
  category: Exclude<ProductCategory, 'all'>;
  burnHours: number;
  weightGrams: number;
  badge?: { en: string; ar: string };
  notes: ScentNotes;
}

export interface Review {
  text: string;
  textAr: string;
  author: string;
  authorAr: string;
  city: string;
  cityAr: string;
  stars: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 6,
    name: 'Strawberry Vanilla',
    nameAr: 'شمعة الفراولة والفانيليا',
    scent: 'Hand-piped whipped vanilla wax topped with sculpted strawberries & chocolate',
    scentAr: 'شمع صويا مخفوق يدويًا بعبق الفانيليا ومزيّن بقطع الفراولة والشوكولاتة',
    description:
      'A decadent double-wick pâtisserie candle hand-piped with fluffy whipped soy wax, crowned with sculpted wax strawberries and rich chocolate chunks. Looks like a Parisian dessert and fills your space with cozy, creamy warmth.',
    descriptionAr:
      'شمعة حلويات فاخرة بفتيلين قطنيين، مصبوبة ومخفوقة يدويًا من شمع الصويا الكريمي ومزيّنة بقطع الفراولة والشوكولاتة المنحوتة. تمنح منزلكِ دفئًا ناعمًا ورائحة فانيليا شهيّة تدوم طويلًا.',
    price: 67,
    image: '/images/strawberry-vanilla-candle.jpg',
    category: 'gourmand',
    burnHours: 48,
    weightGrams: 310,
    badge: { en: 'New • Double Wick', ar: 'جديد • فتيل مزدوج' },
    notes: {
      top: { en: 'Sun-Ripened Strawberry & Whipped Cream', ar: 'فراولة ناضجة وكريمة مخفوقة' },
      heart: { en: 'Madagascar Vanilla Bean & Cocoa Butter', ar: 'فانيليا مدغشقر وزبدة الكاكاو' },
      base: { en: 'Caramelized Sugar & Soft Musk', ar: 'سكر مكرمل دافئ ومسك ناعم' },
    },
  },
  {
    id: 1,
    name: 'Rose Bouquet Candle',
    nameAr: 'شمعة باقة الورد',
    scent: 'Sculpted wax roses with a lit center — elegant centerpiece',
    scentAr: 'ورود شمعية منحوتة بمركز مضيء تمنح طاولتك حضورًا أنيقًا',
    description:
      'Hand-sculpted soy wax roses arranged in a delicate bouquet around a clean-burning cotton wick. Designed to fragrance dining rooms and majlis gatherings.',
    descriptionAr:
      'ورود منحوتة يدويًا من شمع الصويا الطبيعي حول فتيل قطني نقي الاحتراق، صُمّمت لتعطير المجالس وطاولات الضيافة بلمسة فاخرة.',
    price: 120,
    image: '/images/rose-bouquet-candle.jpg',
    category: 'floral',
    burnHours: 45,
    weightGrams: 280,
    badge: { en: 'Bestseller', ar: 'الأكثر مبيعًا' },
    notes: {
      top: { en: 'Taif Rose & Bergamot', ar: 'ورد طائفي وبرغموت' },
      heart: { en: 'Peony & White Tea', ar: 'فاوانيا وشاي أبيض' },
      base: { en: 'Soft Musk & Amber', ar: 'مسك ناعم وعنبر' },
    },
  },
  {
    id: 2,
    name: 'Bouquet Candle',
    nameAr: 'شمعة الباقة العطرية',
    scent: 'Dried roses, lavender & eucalyptus on a hand-poured base',
    scentAr: 'ورد مجفف وخزامى وأوكالبتوس على قاعدة مصبوبة يدويًا',
    description:
      'A calming botanical composition pairing French lavender and eucalyptus with natural soy wax for tranquil evenings.',
    descriptionAr:
      'توليفة نباتية هادئة تجمع الخزامى والأوكالبتوس مع شمع الصويا النقي لأمسيات مريحة وهادئة.',
    price: 110,
    image: '/images/bouquet-candle.jpg',
    category: 'floral',
    burnHours: 42,
    weightGrams: 250,
    notes: {
      top: { en: 'Eucalyptus & Mint Leaf', ar: 'أوكالبتوس وأوراق النعناع' },
      heart: { en: 'French Lavender & Rose', ar: 'خزامى فرنسية وورد' },
      base: { en: 'Cedarwood & Vanilla', ar: 'خشب الأرز وفانيليا' },
    },
  },
  {
    id: 3,
    name: 'Personalized Candle',
    nameAr: 'شمعتك الخاصة',
    scent: 'Your name in English, written in wax — صممي شمعتك',
    scentAr: 'اسمكِ بالإنجليزية مكتوب بالشمع فوق الشمعة — صمّمي شمعتك',
    description:
      'Bespoke soy wax candle with the name you choose, handwritten in English in wax on top of the candle. Ideal for weddings, Eid gifting, and memorable keepsakes.',
    descriptionAr:
      'شمعة صويا مُعدّة خصيصًا، نكتب عليها الاسم الذي تختارينه بالإنجليزية بحروف من الشمع؛ هدية مثالية للمناسبات والأعياد والذكريات الخاصة.',
    price: 95,
    image: '/images/personalized-candle.jpg',
    category: 'custom',
    burnHours: 38,
    weightGrams: 220,
    badge: { en: 'Your Name in Wax', ar: 'اسمكِ بالشمع' },
    notes: {
      top: { en: 'Warm Fig & Cardamom', ar: 'تين دافئ وهيل' },
      heart: { en: 'Cashmere Blossom', ar: 'زهر الكشمير' },
      base: { en: 'Sandalwood & Tonka', ar: 'خشب الصندل وتونكا' },
    },
  },
  {
    id: 4,
    name: "Fleurs d'Ivoire",
    nameAr: 'زهور العاج',
    scent: 'Ivory floral candle beside a sunlit French window',
    scentAr: 'شمعة زهرية عاجية بنفحات صباحية مشرقة',
    description:
      'Minimalist ivory vessel poured with creamy soy wax and airy white florals that capture the feeling of sunlit morning linen.',
    descriptionAr:
      'وعاء عاجي بسيط مصبوب بشمع صويا كريمي ونفحات زهرية بيضاء تمنح المكان إحساس الصباح المشرق.',
    price: 85,
    image: '/images/french-window-candle.jpg',
    category: 'floral',
    burnHours: 35,
    weightGrams: 200,
    notes: {
      top: { en: 'Neroli & Morning Dew', ar: 'نيرولي وندى الصباح' },
      heart: { en: 'Jasmine & White Lily', ar: 'ياسمين وزنبق أبيض' },
      base: { en: 'Clean Linen & White Cedar', ar: 'كتّان نقي وأرز أبيض' },
    },
  },
  {
    id: 5,
    name: 'Luxury Gift Box',
    nameAr: 'صندوق الهدية الفاخر',
    scent: 'The full unboxing experience — candle + dried florals',
    scentAr: 'تجربة إهداء متكاملة — شمعة فاخرة مع زهور مجففة',
    description:
      'Our signature keepsake box featuring a hand-poured candle, curated dried botanicals, wick care card, and ribbon presentation.',
    descriptionAr:
      'صندوقنا الفاخر الذي يجمع شمعة مصبوبة يدويًا مع باقة زهور مجففة وبطاقة العناية بالفتيل وتغليف أنيق جاهز للإهداء.',
    price: 150,
    image: '/images/luxury-gift-box.jpg',
    category: 'gifts',
    burnHours: 50,
    weightGrams: 340,
    badge: { en: 'Gift Ready', ar: 'جاهز للإهداء' },
    notes: {
      top: { en: 'Saffron & Pink Pepper', ar: 'زعفران وفلفل وردي' },
      heart: { en: 'Damask Rose & Oud Wood', ar: 'ورد دمشقي وخشب العود' },
      base: { en: 'Golden Amber & Honey', ar: 'عنبر ذهبي وعسل' },
    },
  },
];

export const REVIEWS: Review[] = [
  {
    text: 'The Rose Bouquet Candle is absolutely stunning. It became the centerpiece of my dinner table — everyone asked where I got it.',
    textAr: 'شمعة باقة الورد رائعة فعلًا، أصبحت القطعة الأجمل على طاولة العشاء وكل الضيوف سألوا عنها.',
    author: 'Noura A.',
    authorAr: 'نورة ع.',
    city: 'Riyadh',
    cityAr: 'الرياض',
    stars: 5,
  },
  {
    text: 'Finally, a candle brand that understands subtlety. My personalized candle with the brass name tag was the perfect gift.',
    textAr: 'أخيرًا علامة شموع تفهم الهدوء والرقي. الشمعة المحفورة بالاسم كانت أجمل هدية قدّمتها.',
    author: 'Khalid S.',
    authorAr: 'خالد س.',
    city: 'Jeddah',
    cityAr: 'جدة',
    stars: 5,
  },
  {
    text: "I ordered the Luxury Gift Box for my sister's birthday. The unboxing was an experience in itself — beautifully packaged with dried flowers.",
    textAr: 'طلبت صندوق الهدية الفاخر ليوم ميلاد أختي، وتجربة فتح الصندوق مع الزهور المجففة كانت ساحرة بحق.',
    author: 'Reem M.',
    authorAr: 'ريم م.',
    city: 'Hail',
    cityAr: 'حائل',
    stars: 5,
  },
];
