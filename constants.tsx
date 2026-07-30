
import React from 'react';

export const ScaleIcon = ({ className, hideBackground }: { className?: string, hideBackground?: boolean }) => (
  <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
  </svg>
);

export const AppraiserIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

export const SERVICES = [
  { id: 'r1', title: 'شهادة بحث', category: 'lands', fee: 5000, icon: '📜', description: 'استخراج شهادة بحث لعقار أو قطعة أرض.', requiredDocuments: ['اثبات شخصية', 'رقم القطعة'] },
  { id: 'r2', title: 'تسجيل بيع', category: 'lands', fee: 15000, icon: '🤝', description: 'توثيق عملية بيع وشراء عقار.', requiredDocuments: ['عقد البيع', 'شهادة بحث', 'اثبات شخصية'] },
  { id: 'r_split', title: 'فرز عقار', category: 'lands', fee: 20000, icon: '✂️', description: 'تقسيم عقار كبير إلى وحدات أصغر.', requiredDocuments: ['المخطط الهندسي', 'شهادة بحث'] },
  { id: 'r_merge', title: 'دمج عقار', category: 'lands', fee: 20000, icon: '🔗', description: 'دمج قطعتين أو أكثر.', requiredDocuments: ['شهادات البحث', 'المخطط الهندسي'] },
  { id: 'r_invest_rep', title: 'تقرير استثماري', category: 'lands', fee: 10000, icon: '📊', description: 'طلب تقرير عن جدوى الاستثمار العقاري في منطقة محددة.', requiredDocuments: [] },
  
  { id: 'c1', title: 'تأسيس شركة', category: 'commercial', fee: 50000, icon: '🏢', description: 'تسجيل شركة جديدة.', requiredDocuments: ['عقد التأسيس', 'النظام الأساسي'] },
  { id: 'c2', title: 'اسم عمل', category: 'commercial', fee: 25000, icon: '🏷️', description: 'تسجيل اسم عمل تجاري.', requiredDocuments: ['نموذج الطلب'] },
  { id: 'c3', title: 'توكيل تجاري', category: 'commercial', fee: 30000, icon: '💼', description: 'تسجيل توكيل تجاري.', requiredDocuments: ['عقد الوكالة'] },
  { id: 'c_audit', title: 'تدقيق شركات', category: 'commercial', fee: 10000, icon: '🔍', description: 'طلب تدقيق على ملفات شركة.', requiredDocuments: [] },

  { id: 'f_01', title: 'توثيق زواج', category: 'family', fee: 5000, icon: '💍', description: 'توثيق عقد الزواج رسمياً.', requiredDocuments: ['وثيقة الزواج'] },
  { id: 'f_04', title: 'إشهاد طلاق', category: 'family', fee: 5000, icon: '💔', description: 'استخراج وثيقة طلاق.', requiredDocuments: ['حكم المحكمة'] },
  { id: 'f_08', title: 'إعلام ورثة', category: 'family', fee: 2000, icon: '👨‍👩‍👧‍👦', description: 'استخراج وثيقة حصر ورثة.', requiredDocuments: ['شهادة الوفاة'] },
  { id: 'f_12', title: 'قسمة تركة', category: 'family', fee: 10000, icon: '💰', description: 'إجراءات قسمة التركة.', requiredDocuments: ['إعلام الورثة', 'حصر الممتلكات'] },
  
  { id: 'pros_01', title: 'فتح بلاغ', category: 'prosecution', fee: 0, icon: '🚨', description: 'فتح بلاغ جنائي جديد.', requiredDocuments: ['الهوية', 'الأدلة المبدئية'] },
  { id: 'pros_02', title: 'طلب تحري', category: 'prosecution', fee: 0, icon: '🔍', description: 'طلب إجراءات تحري.', requiredDocuments: ['رقم البلاغ'] },
  { id: 'pros_05', title: 'فحص أدلة رقمية', category: 'prosecution', fee: 5000, icon: '💻', description: 'فحص فني للأجهزة الإلكترونية.', requiredDocuments: ['أمر النيابة'] },

  { id: 'judicial_enforcement', title: 'تنفيذ حكم', category: 'enforcement', fee: 2000, icon: '⚡', description: 'تنفيذ الأحكام القضائية النهائية.', requiredDocuments: ['صيغة تنفيذية'] },
  
  { id: 'f_22', title: 'إثبات نسب', category: 'family', fee: 5000, icon: '🧬', description: 'دعوى إثبات نسب.', requiredDocuments: [] },
  { id: 'l_poa', title: 'توكيل محامي', category: 'lawyer', fee: 5000, icon: '📜', description: 'إصدار توكيل رسمي لمحامي لمباشرة الإجراءات القانونية.', requiredDocuments: ['إثبات شخصية', 'رقم قيد المحامي'] },
  { id: 'l_consult', title: 'استشارة محامي', category: 'lawyer', fee: 3000, icon: '💬', description: 'طلب استشارة قانونية فورية من محامي معتمد.', requiredDocuments: [] },
  { id: 'judicial', title: 'رفع دعوى مدنية', category: 'judicial', fee: 2000, icon: '⚖️', description: 'قيد دعوى مدنية جديدة.', requiredDocuments: ['صحيفة الدعوى'] },
  { id: 'forensic', title: 'تقرير طب عدلي', category: 'forensic', fee: 3000, icon: '🔬', description: 'طلب تقرير تشريح أو فحص جنائي.', requiredDocuments: ['أمر قضائي'] }
];

export const LATEST_NEWS = [
  { title: "تدشين البوابة الرقمية الموحدة لوزارة العدل", date: "2024-06-01" },
  { title: "تعديلات جديدة في قانون الإجراءات الجنائية", date: "2024-05-28" },
  { title: "افتتاح مجمع محاكم بورتسودان الرقمي الجديد", date: "2024-05-20" }
];

export const COURT_CITIES = ['الخرطوم', 'بورتسودان', 'ود مدني', 'الأبيض', 'نيالا', 'دنقلا', 'الفاشر', 'كسلا', 'القضارف', 'عطبرة', 'كوستي'];

export const COURTS_DATA: Record<string, any[]> = {
  'الخرطوم': [
    { id: 'crt_krt_01', name: 'محكمة الخرطوم وسط', type: 'عامة', address: 'شارع الجامعة' },
    { id: 'crt_krt_02', name: 'محكمة الخرطوم شمال', type: 'جنائية', address: 'شارع البلدية' }
  ],
  'بورتسودان': [
    { id: 'crt_pts_01', name: 'محكمة بورتسودان العامة', type: 'عامة', address: 'السوق الكبير' }
  ],
  'ود مدني': [
    { id: 'crt_wdm_01', name: 'محكمة مدني الكلية', type: 'عامة', address: 'حي الموظفين' }
  ],
  'الأبيض': [
    { id: 'crt_obd_01', name: 'محكمة الأبيض العامة', type: 'عامة', address: 'السوق' }
  ],
  'نيالا': [
    { id: 'crt_nyl_01', name: 'مجمع محاكم نيالا', type: 'عامة', address: 'وسط المدينة' }
  ]
};

export const LEGISLATIONS = [
  { id: 'leg_01', title: 'الدستور الانتقالي', year: '2005', description: 'دستور جمهورية السودان.', category: 'Constitutional' },
  { id: 'leg_02', title: 'القانون الجنائي', year: '1991', description: 'القانون الجنائي السوداني.', category: 'Criminal' },
  { id: 'leg_03', title: 'قانون الإجراءات المدنية', year: '1983', description: 'قانون الإجراءات المدنية.', category: 'Civil' }
];

export const ADMINISTRATIONS = [
  { 
    id: 'adm_leg', 
    name: 'إدارة التشريع', 
    head: 'المستشار العام', 
    icon: '⚖️',
    description: 'صياغة القوانين واللوائح.', 
    responsibilities: ['صياغة القوانين', 'مراجعة الاتفاقيات'], 
    subUnits: ['قسم الصياغة', 'قسم الترجمة'],
    linkedServices: ['leg_draft']
  },
  {
    id: 'adm_land',
    name: 'تسجيلات الأراضي',
    head: 'المسجل العام',
    icon: '🗺️',
    description: 'حفظ سجلات الأراضي.',
    responsibilities: ['تسجيل العقارات', 'حفظ السجلات'],
    subUnits: ['السجل', 'المساحة'],
    linkedServices: ['r1', 'r2']
  },
  {
    id: 'adm_biz',
    name: 'المسجل التجاري',
    head: 'المسجل التجاري العام',
    icon: '🏢',
    description: 'تسجيل الشركات وأسماء الأعمال.',
    responsibilities: ['تسجيل الشركات', 'الرقابة'],
    subUnits: ['الشركات', 'أسماء الأعمال'],
    linkedServices: ['c1', 'c2']
  }
];

export const WILAYAT = [
  { id: 'KH', name: 'الخرطوم' },
  { id: 'RS', name: 'البحر الأحمر' },
  { id: 'GZ', name: 'الجزيرة' },
  { id: 'NR', name: 'نهر النيل' },
  { id: 'NO', name: 'الشمالية' },
  { id: 'KS', name: 'كسلا' },
  { id: 'GD', name: 'القضارف' },
  { id: 'SN', name: 'سنار' },
  { id: 'WN', name: 'النيل الأبيض' },
  { id: 'BN', name: 'النيل الأزرق' },
  { id: 'NK', name: 'شمال كردفان' },
  { id: 'SK', name: 'جنوب كردفان' },
  { id: 'WK', name: 'غرب كردفان' },
  { id: 'ND', name: 'شمال دارفور' },
  { id: 'SD', name: 'جنوب دارفور' },
  { id: 'WD', name: 'غرب دارفور' },
  { id: 'ED', name: 'شرق دارفور' },
  { id: 'CD', name: 'وسط دارفور' }
];

export const SUPER_ADMIN_UNITS = [
  { id: 'leadership', label: 'القيادة العليا', sector: 'leadership', icon: '🔱' },
  { id: 'security', label: 'الأمن السيبراني', sector: 'security', icon: '🛡️' },
  { id: 'finance', label: 'المالية', sector: 'finance', icon: '💰' },
  { id: 'monitor', label: 'المراقبة', sector: 'security', icon: '👁️' },
  { id: 'cadre_onboarding', label: 'التعيينات', sector: 'leadership', icon: '👥' },
  { id: 'integrity', label: 'النزاهة', sector: 'security', icon: '🔍' },
  { id: 'forensic_ops', label: 'الطب العدلي', sector: 'security', icon: '🔬' },
  { id: 'prosecution_ops', label: 'النيابة', sector: 'leadership', icon: '⚖️' },
  { id: 'vault', label: 'الأرشيف', sector: 'security', icon: '🗄️' },
  { id: 'it_noc', label: 'الدعم الفني', sector: 'security', icon: '💻' },
  { id: 'human_rights', label: 'حقوق الإنسان', sector: 'leadership', icon: '🕊️' },
  { id: 'planning', label: 'التخطيط', sector: 'leadership', icon: '📈' },
  { id: 'training', label: 'التدريب', sector: 'leadership', icon: '🎓' },
  { id: 'opinion', label: 'الرأي العام', sector: 'leadership', icon: '🗣️' },
  { id: 'legislation_lab', label: 'التشريع', sector: 'leadership', icon: '📜' },
  { id: 'crisis', label: 'الأزمات', sector: 'security', icon: '🚨' },
  { id: 'audit', label: 'المراجعة', sector: 'finance', icon: '📊' },
  // Added units as requested
  { id: 'auctions_unit', label: 'المزادات العدلية', sector: 'finance', icon: '🔨' },
  { id: 'procurement_unit', label: 'المناقصات المركزية', sector: 'finance', icon: '📝' }
];

export const PROCEDURAL_ALERTS = [
  { id: 'alert1', title: 'تجديد ترخيص المحاماة', content: 'آخر موعد لتجديد الترخيص السنوي هو 31 ديسمبر.', type: 'deadline', priority: 'high', targetServiceId: 'l_renew', actionLabel: 'تجديد الآن' },
  { id: 'alert2', title: 'إقرار ضريبي للشركات', content: 'يجب تقديم الإقرار الضريبي للشركات المسجلة قبل نهاية الربع الأول.', type: 'warning', priority: 'medium', targetServiceId: 'c_tax', actionLabel: 'تقديم الإقرار' }
];

export const COURT_HIERARCHY: Record<string, any[]> = {
  'المحاكم العامة والجزئية': [
    { id: 'gen1', name: 'محكمة الخرطوم الجزئية', address: 'وسط الخرطوم' },
    { id: 'gen2', name: 'محكمة أم درمان', address: 'أم درمان' }
  ],
  'النيابة العامة': [
    { id: 'pros1', name: 'نيابة الخرطوم وسط', address: 'الخرطوم' }
  ],
  'إدارة الطب العدلي': [
    { id: 'med1', name: 'مشرحة الخرطوم', address: 'مستشفى الخرطوم' }
  ],
  'دوائر التنفيذ': [
    { id: 'enf1', name: 'محكمة التنفيذ الخرطوم', address: 'الخرطوم' }
  ]
};

export const LOCATION_DATA = {
  'ولاية الخرطوم': {
    'محلية الخرطوم': ['المنشية', 'الرياض', 'العمارات', 'الجريف'],
    'محلية بحري': ['كافوري', 'الصافية', 'شمبات'],
    'محلية أم درمان': ['المهندسين', 'حي العمدة', 'أبو روف']
  },
  'ولاية البحر الأحمر': {
    'بورتسودان': ['وسط المدينة', 'حي المطار', 'سلالاب', 'الثورة']
  },
  'ولاية الجزيرة': {
    'ود مدني': ['الدرجة الأولى', 'حي الزمالك', 'السوق'],
    'الحصاحيصا': ['الحي الشرقي', 'أربجي']
  },
  'ولاية نهر النيل': {
    'عطبرة': ['حي المطار', 'السيالة', 'المربعات'],
    'الدامر': ['السوق', 'المقرن']
  },
  'الولاية الشمالية': {
    'دنقلا': ['ارتدي', 'الدرجة', 'السليم'],
    'مروي': ['كريمة', 'نوري']
  },
  'ولاية كسلا': {
    'كسلا': ['حي الميرغنية', 'الختمية', 'السوريبة']
  },
  'ولاية القضارف': {
    'القضارف': ['ديم النور', 'حي الموظفين', 'سوق المحصول']
  },
  'ولاية سنار': {
    'سنجة': ['الحي الغربي', 'القلعة'],
    'سنار': ['حي الموظفين', 'مايرنو']
  },
  'ولاية النيل الأبيض': {
    'كوستي': ['حي النصر', 'الرديف', 'السوق الشعبي'],
    'ربك': ['مربع 10', 'الحي البريطاني']
  },
  'ولاية النيل الأزرق': {
    'الدمازين': ['حي الزهور', 'الرياض', 'قنيص']
  },
  'ولاية شمال كردفان': {
    'الأبيض': ['القلعة', 'حي الرديف', 'السوق الكبير']
  },
  'ولاية جنوب كردفان': {
    'كادقلي': ['حي الملكية', 'حجر المك']
  },
  'ولاية غرب كردفان': {
    'الفولة': ['حي السلام', 'المجمع الحكومي']
  },
  'ولاية شمال دارفور': {
    'الفاشر': ['الدرجة الأولى', 'تمباسي', 'أولاد الريف']
  },
  'ولاية جنوب دارفور': {
    'نيالا': ['حي الوادي', 'السينما', 'المطار']
  },
  'ولاية غرب دارفور': {
    'الجنينة': ['حي الشاطئ', 'الجمارك']
  },
  'ولاية شرق دارفور': {
    'الضعين': ['حي المطار', 'السكة حديد']
  },
  'ولاية وسط دارفور': {
    'زالنجي': ['حي الاستاد', 'الحصاحيصا']
  }
};

export const REAL_ESTATE_MARKET_DATA = {
  'default': { residential: 250000, growth: 4, demand: 'Medium', status: 'Stable' },
  'المنشية': { residential: 650000, growth: 12, demand: 'High', status: 'Rising' },
  'كافوري': { residential: 500000, growth: 8, demand: 'High', status: 'Rising' },
  'الرياض': { residential: 600000, growth: 10, demand: 'High', status: 'Rising' },
  'المهندسين': { residential: 450000, growth: 7, demand: 'Medium', status: 'Stable' },
  'وسط المدينة': { residential: 350000, growth: 15, demand: 'Very High', status: 'Booming' }, // Port Sudan
  'حي المطار': { residential: 300000, growth: 10, demand: 'High', status: 'Rising' }, // General Airport areas
  'الدرجة الأولى': { residential: 200000, growth: 6, demand: 'Medium', status: 'Stable' },
  'حي الميرغنية': { residential: 180000, growth: 5, demand: 'Medium', status: 'Stable' },
  'ارتدي': { residential: 150000, growth: 4, demand: 'Low', status: 'Stable' },
  'القلعة': { residential: 160000, growth: 5, demand: 'Medium', status: 'Stable' },
  'حي الوادي': { residential: 120000, growth: 3, demand: 'Medium', status: 'Recovering' },
  'ديم النور': { residential: 140000, growth: 6, demand: 'Medium', status: 'Rising' },
  'حي الزهور': { residential: 110000, growth: 4, demand: 'Low', status: 'Stable' }
};

export const PROVINCIAL_OFFICES = [
  { id: 'OFF-01', name: 'مكتب ولاية الخرطوم', city: 'الخرطوم', address: 'شارع البلدية', activeRequestsCount: 150, managerName: 'أ. عمر', status: 'online', completedToday: 20 },
  { id: 'OFF-02', name: 'مكتب ولاية البحر الأحمر', city: 'بورتسودان', address: 'السوق', activeRequestsCount: 80, managerName: 'د. عثمان', status: 'busy', completedToday: 12 },
  { id: 'OFF-03', name: 'مكتب ولاية الجزيرة', city: 'ود مدني', address: 'شارع النيل', activeRequestsCount: 65, managerName: 'أ. حسن', status: 'online', completedToday: 15 }
];

export const REAL_ESTATE_TICKERS = [
  { location: 'الخرطوم - المنشية', price: '650,000 ج.س/م' },
  { location: 'بحري - كافوري', price: '500,000 ج.س/م' },
  { location: 'بورتسودان - المطار', price: '300,000 ج.س/م' }
];

export const PAYMENT_METHODS = [
  { id: 'bok', name: 'بنك الخرطوم (Bankak)', icon: '🏦', type: 'app' },
  { id: 'fawry', name: 'فوري', icon: '💳', type: 'card' }
];

export const FORGERY_CASE_DETAILS = {
  title: 'قضية تزوير أراضي',
  facts: 'تم تقديم صك ملكية مزور لقطعة أرض في منطقة المنشية.',
  roles: [
    { id: 'cyber_expert', label: 'خبير أدلة رقمية', icon: '💻' },
    { id: 'prosecutor', label: 'وكيل نيابة', icon: '⚖️' },
    { id: 'lawyer', label: 'محامي دفاع', icon: '💼' },
    { id: 'judge', label: 'قاضي', icon: '🏛️' },
    { id: 'prison_admin', label: 'مأمور سجن', icon: '⛓️' }
  ]
};

export const SUDANESE_UNIVERSITIES = [
  'جامعة الخرطوم',
  'جامعة النيلين',
  'جامعة السودان للعلوم والتكنولوجيا',
  'جامعة الجزيرة',
  'جامعة الرباط الوطني'
];

export const MINISTRY_COORDS = { lat: 15.609, lng: 32.531 };
