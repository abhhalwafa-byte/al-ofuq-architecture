import { withBasePath } from "@/lib/paths";

export interface ConstructionStage {
  id: string;
  index: string;
  percent: number;
  label: string;
  headline: string;
  description: string;
  /** Disjoint timeline window [inStart, inEnd, outStart, outEnd] in [0..1] */
  window: [number, number, number, number];
  fallbackImage: string;
}

export const CONSTRUCTION_STAGES: ConstructionStage[] = [
  {
    id: "stage-idea",
    index: "01",
    percent: 0,
    label: "الفكرة",
    headline: "كل مشروع عظيم يبدأ بفكرة.",
    description: "من مساحة فارغة تبدأ أولى خطوات الحلم.",
    window: [0.0, 0.0, 0.095, 0.12],
    fallbackImage: withBasePath("/images/construction-start.jpg"),
  },
  {
    id: "stage-foundation",
    index: "02",
    percent: 15,
    label: "الأساسات",
    headline: "البداية من أساس قوي.",
    description: "نخطط بدقة ونجهز الأرض لاستقبال المستقبل.",
    window: [0.125, 0.15, 0.225, 0.255],
    fallbackImage: withBasePath("/images/construction-start.jpg"),
  },
  {
    id: "stage-structure",
    index: "03",
    percent: 30,
    label: "الهيكل",
    headline: "نرسم ملامح المستقبل.",
    description: "تبدأ الأعمدة والهيكل الإنشائي في الظهور.",
    window: [0.265, 0.3, 0.405, 0.435],
    fallbackImage: withBasePath("/images/stage-structure.jpg"),
  },
  {
    id: "stage-rise",
    index: "04",
    percent: 50,
    label: "الارتفاع",
    headline: "رؤية ترتفع طابقًا بعد طابق.",
    description: "كل مرحلة تقربنا خطوة من الصورة التي تخيلناها.",
    window: [0.455, 0.5, 0.605, 0.635],
    fallbackImage: withBasePath("/images/stage-structure.jpg"),
  },
  {
    id: "stage-details",
    index: "05",
    percent: 70,
    label: "التفاصيل",
    headline: "التفاصيل تصنع الاختلاف.",
    description: "واجهات عصرية وتفاصيل معمارية تعكس الجودة.",
    window: [0.655, 0.7, 0.805, 0.835],
    fallbackImage: withBasePath("/images/stage-facade.jpg"),
  },
  {
    id: "stage-completion",
    index: "06",
    percent: 90,
    label: "الاكتمال",
    headline: "الحلم أصبح حقيقة.",
    description: "تكتمل ملامح المشروع وتظهر هويته المعمارية.",
    window: [0.855, 0.895, 0.935, 0.955],
    fallbackImage: withBasePath("/images/construction-end.jpg"),
  },
  {
    id: "stage-future",
    index: "07",
    percent: 100,
    label: "المستقبل",
    headline: "هنا يبدأ المستقبل.",
    description: "مشروع يجسد رؤية طموحة ويصنع قيمة تدوم.",
    window: [0.962, 0.982, 1.0, 1.0],
    fallbackImage: withBasePath("/images/construction-end.jpg"),
  },
];

export interface ProjectMetric {
  value: string;
  unit?: string;
  label: string;
}

export const PROJECT_METRICS: ProjectMetric[] = [
  { value: "42", unit: "طابقًا", label: "مساحات سكنية وتنفيذية فاخرة" },
  { value: "168", unit: "مترًا", label: "ارتفاع معماري يطل على أفق المدينة" },
  { value: "68,000", unit: "م²", label: "إجمالي المسطحات البنائية والخدمية" },
  { value: "LEED", unit: "Gold", label: "اعتماد عالمي في الاستدامة وكفاءة الطاقة" },
];

export interface ArchitecturalFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "layers" | "building" | "sparkles" | "cpu" | "trees" | "shield";
  meta: string;
}

export const ARCHITECTURAL_FEATURES: ArchitecturalFeature[] = [
  {
    id: "facade",
    number: "01",
    title: "واجهات زجاجية مزدوجة العزل",
    description:
      "ألواح زجاجية منخفضة الانبعاثية مؤطرة بقواطع برونزية داكنة تعكس الضوء الطبيعي وتقلل الفقد الحراري على مدار العام.",
    icon: "layers",
    meta: "عزل حراري وصوتي متقدم",
  },
  {
    id: "lobby",
    number: "02",
    title: "بهو رئيسي بارتفاع مزدوج",
    description:
      "مدخل ركني شاهق بارتفاع ٩ أمتار يجمع بين رخام الترافرتين المصقول، ألواح الجوز الدافئة، وإضاءة نحاسية معمارية هادئة.",
    icon: "building",
    meta: "ارتفاع سقف 9.0 م",
  },
  {
    id: "structure",
    number: "03",
    title: "هندسة إنشائية فائقة الدقة",
    description:
      "نواة خرسانية عالية المقاومة مع هيكل فولاذي متين يمنح الطوابق مرونة تخطيطية واسعة وأعلى معايير الأمان الزلزالي.",
    icon: "shield",
    meta: "تصميم مقاوم للأحمال",
  },
  {
    id: "smart",
    number: "04",
    title: "أنظمة مبنى ذكية متكاملة",
    description:
      "إدارة رقمية شاملة للطاقة والتكييف والإضاءة، مدعومة بمصاعد فائقة السرعة بنظام توجيه الوجهات الذكي.",
    icon: "cpu",
    meta: "أتمتة BMS متطورة",
  },
  {
    id: "sky-terrace",
    number: "05",
    title: "شرفة بانورامية على السطح",
    description:
      "مساحة ضيافة علوية هادئة تحيط بها حواجز زجاجية بدون إطارات ومسطح مائي عاكس يطل مباشرة على غروب المدينة.",
    icon: "sparkles",
    meta: "إطلالة 360° مفتوحة",
  },
  {
    id: "plaza",
    number: "06",
    title: "ساحة حضرية وتشجير مستدام",
    description:
      "أرصفة حجرية واسعة تحيط بالبرج بأشجار ظل منتقاة ونظام ري ذكي يحول زاوية الشارع إلى متنفس حضري أنيق.",
    icon: "trees",
    meta: "تكامل بيئي وحضري",
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
  layout: "wide" | "tall" | "standard";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "twilight",
    src: withBasePath("/images/tower-twilight.jpg"),
    title: "الإطلالة المسائية للبرج",
    category: "الواجهة الخارجية",
    caption: "توازن الضوء الذهبي الدافئ مع زرقة السماء المسائية على واجهة البرج المكتملة.",
    layout: "wide",
  },
  {
    id: "facade-detail",
    src: withBasePath("/images/facade-detail.jpg"),
    title: "تفاصيل الكسوة والبرونز",
    category: "الهندسة المعمارية",
    caption: "إيقاع عمودي دقيق للزجاج العاكس والزعانف المعدنية بلون الشمبانيا البرونزي.",
    layout: "tall",
  },
  {
    id: "lobby",
    src: withBasePath("/images/lobby-interior.jpg"),
    title: "البهو الرئيسي المزدوج",
    category: "التصميم الداخلي",
    caption: "رخام الترافرتين وخشب الجوز وإطلالة بانورامية مباشرة على الجادة الحضرية.",
    layout: "standard",
  },
  {
    id: "terrace",
    src: withBasePath("/images/sky-terrace.jpg"),
    title: "الشرفة البانورامية",
    category: "تجربة السكن",
    caption: "مساحة استرخاء علوية مع مظلة برونزية ومسطح مائي عاكس وقت الغروب.",
    layout: "standard",
  },
  {
    id: "construction-facade",
    src: withBasePath("/images/stage-facade.jpg"),
    title: "تقدّم أعمال الواجهات",
    category: "توثيق البناء",
    caption: "لحظة تركيب الألواح الزجاجية وظهور الهوية المعمارية للمبنى وسط المدينة.",
    layout: "standard",
  },
  {
    id: "construction-structure",
    src: withBasePath("/images/stage-structure.jpg"),
    title: "اكتمال الهيكل الإنشائي",
    category: "توثيق البناء",
    caption: "صعود الطوابق الخرسانية والفولاذية بدقة هندسية متناهية.",
    layout: "standard",
  },
];
