export type BlockView = "Plan" | "Elevation" | "Section";

export type Block = {
  id: string;
  nameAr: string;
  nameEn: string;
  category: string;
  categoryAr: string;
  program: string;
  unit: "mm" | "cm" | "m";
  insertionPoint: string;
  license: string;
  views: BlockView[];
  size: string;
  accent: string;
  description: string;
  tags: string[];
};

export type Template = {
  id: string;
  nameAr: string;
  nameEn: string;
  format: string;
  scale: string;
  category: string;
  description: string;
};

export const categories = ["الكل", "أثاث", "أبواب ونوافذ", "رموز معمارية", "تجهيزات صحية"];
export const programs = ["الكل", "AutoCAD", "Revit", "SketchUp"];

export const blocks: Block[] = [
  {
    id: "door-single",
    nameAr: "باب مفرد خشبي",
    nameEn: "Single Wooden Door",
    category: "أبواب ونوافذ",
    categoryAr: "أبواب ونوافذ",
    program: "AutoCAD",
    unit: "mm",
    insertionPoint: "المركز — Center",
    license: "ترخيص تعليمي للمشروع",
    views: ["Plan", "Elevation", "Section"],
    size: "900 × 2100 mm",
    accent: "#F7B718",
    description: "بلوك باب مفرد للاستخدام في المخططات المعمارية والتنفيذية، مع حالات رؤية أساسية.",
    tags: ["باب", "خشب", "سكني"],
  },
  {
    id: "window-wide",
    nameAr: "نافذة أفقية مزدوجة",
    nameEn: "Wide Double Window",
    category: "أبواب ونوافذ",
    categoryAr: "أبواب ونوافذ",
    program: "AutoCAD",
    unit: "mm",
    insertionPoint: "منتصف الفتحة",
    license: "مفتوح للاستخدام التعليمي",
    views: ["Plan", "Elevation", "Section"],
    size: "1800 × 1500 mm",
    accent: "#4E9BB3",
    description: "نافذة أفقية للمساحات السكنية والمكاتب مع تمثيل مبسط للإطار والزجاج.",
    tags: ["نافذة", "إضاءة طبيعية"],
  },
  {
    id: "desk-chair",
    nameAr: "مكتب وكرسي عمل",
    nameEn: "Work Desk & Chair",
    category: "أثاث",
    categoryAr: "أثاث",
    program: "SketchUp",
    unit: "cm",
    insertionPoint: "الزاوية الخلفية",
    license: "ترخيص تجريبي",
    views: ["Plan", "Elevation"],
    size: "1400 × 700 mm",
    accent: "#E77A32",
    description: "مجموعة أثاث مكتبي خفيفة للمخططات الداخلية والتوزيع الأولي للمساحات.",
    tags: ["مكتب", "أثاث", "داخلي"],
  },
  {
    id: "stair-u",
    nameAr: "سلم نصف دوران",
    nameEn: "U-Shape Stair",
    category: "رموز معمارية",
    categoryAr: "رموز معمارية",
    program: "Revit",
    unit: "cm",
    insertionPoint: "بداية المسار",
    license: "محتوى مرخص — نسخة MVP",
    views: ["Plan", "Elevation", "Section"],
    size: "2800 × 5200 mm",
    accent: "#456B8D",
    description: "مرجع تخطيطي لسلم نصف دوران؛ يجب التحقق من الأبعاد والكود محليًا قبل الاعتماد.",
    tags: ["سلم", "حركة", "مقطع"],
  },
  {
    id: "sanitary-wc",
    nameAr: "مرحاض أرضي",
    nameEn: "Floor Mounted WC",
    category: "تجهيزات صحية",
    categoryAr: "تجهيزات صحية",
    program: "AutoCAD",
    unit: "mm",
    insertionPoint: "محور التغذية",
    license: "مفتوح للاستخدام التعليمي",
    views: ["Plan", "Elevation"],
    size: "700 × 400 mm",
    accent: "#72A6A0",
    description: "رمز صحي مبسط للمخططات الأولية، مع مراعاة الخلوصات ومسارات الحركة.",
    tags: ["صحي", "حمام", "تجهيز"],
  },
  {
    id: "section-marker",
    nameAr: "رمز خط المقطع",
    nameEn: "Section Marker",
    category: "رموز معمارية",
    categoryAr: "رموز معمارية",
    program: "AutoCAD",
    unit: "mm",
    insertionPoint: "نقطة المحور",
    license: "مفتوح للاستخدام التعليمي",
    views: ["Plan", "Elevation"],
    size: "120 × 120 mm",
    accent: "#8B6BB1",
    description: "رمز مقطع واضح للاستخدام في اللوحات مع تسمية قابلة للتعديل لاحقًا.",
    tags: ["مقطع", "لوحات", "رمز"],
  },
];

export const templates: Template[] = [
  {
    id: "a1-100",
    nameAr: "لوحة معمارية A1",
    nameEn: "A1 Architectural Sheet",
    format: "A1",
    scale: "1:100",
    category: "الرسم المعماري",
    description: "إطار لوحة منظم للمخططات والواجهات مع خانة بيانات أساسية.",
  },
  {
    id: "a3-50",
    nameAr: "لوحة تنفيذية A3",
    nameEn: "A3 Working Drawing",
    format: "A3",
    scale: "1:50",
    category: "الرسم التنفيذي",
    description: "قالب خفيف للتفاصيل واللوحات الصغيرة بمقياس 1:50.",
  },
  {
    id: "interior-a2",
    nameAr: "لوحة تصميم داخلي A2",
    nameEn: "A2 Interior Board",
    format: "A2",
    scale: "1:50",
    category: "التصميم الداخلي",
    description: "قالب عرض للمخططات الداخلية والخامات والملاحظات.",
  },
];

export function filterBlocks(query: string, category: string, program: string) {
  const normalized = query.trim().toLowerCase();
  return blocks.filter((block) => {
    const matchesQuery = !normalized || [block.nameAr, block.nameEn, block.categoryAr, ...block.tags]
      .join(" ")
      .toLowerCase()
      .includes(normalized);
    const matchesCategory = category === "الكل" || block.category === category;
    const matchesProgram = program === "الكل" || block.program === program;
    return matchesQuery && matchesCategory && matchesProgram;
  });
}
