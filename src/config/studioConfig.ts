import type {
  ColorSwatchOption,
  DesignStyleOption,
  Language,
  PortfolioProject,
  ServiceId,
  ServiceItem,
} from '../types/studio';
import type { ValidationMessages } from '../utils/formValidation';
import type { WhatsAppLabels } from '../utils/whatsapp';

export const STUDIO_CONFIG = {
  brandName: 'CEDRA NADJA',
  whatsappDisplay: '+213 777 341 071',
  whatsappUrl: 'https://wa.me/213777341071',
  palette: {
    darkOxblood: '#4A0E17',
    burgundy: '#4A1022',
    oxblood: '#722F43',
    ivory: '#F7F2EA',
    blush: '#F5E9E8',
    dustyRose: '#D8BFC3',
    champagne: '#D6C5B1',
    ink: '#30252A',
    white: '#FFFFFF',
  },
  fonts: {
    scriptLatin: "'Great Vibes', cursive",
    scriptArabic: "'Aref Ruqaa', serif",
    bodyLatin: "'Manrope', sans-serif",
    bodyArabic: "'IBM Plex Sans Arabic', sans-serif",
  },
  heroImage: '/src/assets/images/hero_studio_silk_1797006164584.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'store',
    slug: 'store-websites',
    image: '/src/assets/images/service_store_websites_1797006159579.jpg',
    title: {
      en: 'Store Websites',
      fr: 'Boutiques en Ligne',
      ar: 'مواقع المتاجر',
    },
    shortLine: {
      en: 'Tailored storefronts built around every shop owner’s products and vision.',
      fr: 'Des vitrines sur mesure pensées autour des produits et envies de chaque commerçant.',
      ar: 'متاجر إلكترونية مصممة حسب ذوق صاحب المتجر ومنتجاته.',
    },
    description: {
      en: 'Every boutique deserves an online home that feels effortless to browse and unmistakable in style. We craft bespoke store websites around your catalog, brand tone, and customer journey.',
      fr: 'Chaque boutique mérite un espace en ligne élégant et fluide. Nous concevons des sites e-commerce adaptés à votre catalogue, votre identité et le parcours de vos clients.',
      ar: 'كل متجر يستحق واجهة رقمية أنيقة وسهلة التصفح. نصمم مواقع متاجر مخصصة تعكس هوية علامتك وتعرض منتجاتك بأفضل صورة.',
    },
    included: {
      en: [
        'Bespoke storefront layout tailored to your brand',
        'Organized product categories and refined product pages',
        'Mobile-first shopping flow and direct WhatsApp ordering',
        'Multilingual-ready structure for local and global buyers',
      ],
      fr: [
        'Design sur mesure fidèle à l’univers de votre marque',
        'Catalogue structuré avec fiches produits soignées',
        'Expérience mobile fluide et commande directe via WhatsApp',
        'Architecture prête pour plusieurs langues',
      ],
      ar: [
        'تصميم متجر مخصص يعكس هوية علامتك التجارية',
        'تصنيف منظم للمنتجات وصفحات عرض جذابة',
        'تجربة تسوق سلسة على الهاتف مع طلب مباشر عبر واتساب',
        'دعم متعدد اللغات لعملائك داخل الجزائر وخارجها',
      ],
    },
    imageAlt: {
      en: 'Editorial luxury boutique storefront displayed on a sleek laptop beside amber glass perfume bottles and champagne silk',
      fr: 'Vitrine de boutique de luxe présentée sur ordinateur portable à côté de flacons en verre ambré et ruban de soie champagne',
      ar: 'تصميم متجر إلكتروني فاخر على حاسوب محمول بجانب قوارير عطر وحرير بلون الشمبانيا',
    },
  },
  {
    id: 'presentation',
    slug: 'student-presentations',
    image: '/src/assets/images/service_student_presentations_1797006160044.jpg',
    title: {
      en: 'Student Presentations',
      fr: 'Présentations Étudiantes',
      ar: 'عروض تقديمية للطلبة',
    },
    shortLine: {
      en: 'Clear, refined slide decks that bring academic work and theses to life.',
      fr: 'Des supports visuels soignés qui subliment vos mémoires, exposés et soutenances.',
      ar: 'عروض تقديمية أنيقة ومنظمة تبرز أبحاثك ومذكرات التخرج بأرقى أسلوب.',
    },
    description: {
      en: 'Stand out during your thesis defense, research seminar, or class presentation. We transform dense outlines and notes into harmonious, structured slides tailored to your discipline.',
      fr: 'Démarquez-vous lors de votre soutenance, séminaire ou exposé. Nous transformons vos notes en diapositives claires, harmonieuses et adaptées à votre filière.',
      ar: 'تميّز في مناقشة مذكرة التخرج أو عروضك الجامعية. نحول أفكارك ومحتواك العلمي إلى شرائح متناسقة وواضحة تلائم تخصصك.',
    },
    included: {
      en: [
        'Clean visual hierarchy and readable academic typography',
        'Custom diagrams, timelines, and structured comparison slides',
        'Tailored to your language, slide count, and university level',
        'Delivered ready to present on any screen',
      ],
      fr: [
        'Hiérarchie visuelle claire et typographie académique lisible',
        'Schémas sur mesure, frises chronologiques et tableaux structurés',
        'Adapté à votre langue, nombre de diapositives et niveau d’études',
        'Livré prêt à être projeté sur tout écran',
      ],
      ar: [
        'تنظيم بصري واضح وخطوط أكاديمية مريحة للقراءة',
        'مخططات مخصصة وجداول مقارنة مصممة بعناية',
        'مصمم وفق لغة العرض وعدد الشرائح والمستوى الدراسي',
        'جاهز للعرض المباشر على مختلف الشاشات',
      ],
    },
    imageAlt: {
      en: 'Academic presentation slides with clean geometric diagrams displayed on a laptop and tablet on a burgundy desk',
      fr: 'Diapositives de présentation académique affichant des schémas géométriques sur ordinateur et tablette',
      ar: 'شرائح عرض أكاديمي بتصاميم هندسية نظيفة معروضة على حاسوب ولوح رقمي',
    },
  },
  {
    id: 'wedding',
    slug: 'wedding-invitations',
    image: '/src/assets/images/service_wedding_invitations_1797006160620.jpg',
    title: {
      en: 'Wedding Invitation Websites',
      fr: 'Sites d’Invitation de Mariage',
      ar: 'مواقع دعوات الزفاف',
    },
    shortLine: {
      en: 'Digital wedding invitations crafted with romance, schedule details, and elegance.',
      fr: 'Des faire-part numériques romantiques réunissant programme, lieu et élégance.',
      ar: 'دعوات زفاف رقمية رومانسية تجمع تفاصيل الموعد والمكان بكل أناقة.',
    },
    description: {
      en: 'Welcome your guests with an unforgettable digital invitation link. Share your story, ceremony date, venue directions, optional photos, and music in the language of your celebration.',
      fr: 'Accueillez vos invités avec un lien d’invitation mémorable. Partagez la date, l’heure, le lieu, vos photos ou musique dans la langue de votre cérémonie.',
      ar: 'استقبل ضيوفك برابط دعوة رقمية لا يُنسى. شارك تاريخ الحفل، التوقيت، قاعة الاستقبال، والصور أو الموسيقى المختارة بلغة مناسبتك.',
    },
    included: {
      en: [
        'Personalized couple typography and romantic editorial mood',
        'Date, time, venue guide, and shareable invitation link',
        'Optional photo gallery and background music integration',
        'Crafted in Arabic, French, English, or bilingual format',
      ],
      fr: [
        'Typographie personnalisée pour les mariés et ambiance éditoriale',
        'Date, heure, guide du lieu et lien facile à partager',
        'Galerie photo et musique d’ambiance en option',
        'Disponible en français, arabe, anglais ou bilingue',
      ],
      ar: [
        'خطوط مخصصة لأسماء العروسين بأسلوب رومانسي راقٍ',
        'تفاصيل التاريخ والوقت والمكان مع رابط سهل المشاركة',
        'إمكانية إضافة صور أو موسيقى خلفية حسب الرغبة',
        'متوفر بالعربية أو الفرنسية أو الإنجليزية أو بلغتين',
      ],
    },
    imageAlt: {
      en: 'Digital wedding invitation displayed on a smartphone resting on champagne silk ribbon beside handmade stationery and candlelight',
      fr: 'Invitation de mariage numérique affichée sur smartphone posé sur un ruban de soie champagne à la lueur des bougies',
      ar: 'دعوة زفاف رقمية معروضة على هاتف ذكي فوق شريط حريري وشموع دافئة',
    },
  },
  {
    id: 'registration',
    slug: 'registration-websites',
    image: '/src/assets/images/service_registration_websites_1797006161550.jpg',
    title: {
      en: 'Registration Websites',
      fr: 'Sites d’Inscription',
      ar: 'مواقع التسجيل',
    },
    shortLine: {
      en: 'Smooth enrollment portals for courses, academies, training, and events.',
      fr: 'Des portails d’inscription clairs pour formations, cours, écoles et événements.',
      ar: 'بوابات تسجيل منظمة للدورات الدراسية والأكاديميات والفعاليات.',
    },
    description: {
      en: 'Make signing up effortless for students, trainees, or attendees. We build structured registration websites tailored to your organization and the exact information you need to collect.',
      fr: 'Simplifiez les inscriptions pour vos étudiants ou participants. Nous créons des portails adaptés à votre organisme et aux informations précises que vous souhaitez recueillir.',
      ar: 'اجعل عملية التسجيل سلسة وواضحة للطلبة والمتدربين. نصمم مواقع تسجيل منظمة حسب طبيعة مؤسستك والبيانات المطلوب جمعها.',
    },
    included: {
      en: [
        'Clear program overview and structured registration fields',
        'Tailored to schools, training centers, workshops, and events',
        'Mobile-ready form flow with clean validation',
        'Instant routing of candidate details to your preferred channel',
      ],
      fr: [
        'Présentation claire du programme et champs d’inscription structurés',
        'Pensé pour écoles, centres de formation, ateliers et événements',
        'Formulaire optimisé mobile avec validation claire',
        'Transmission fluide des candidatures vers votre canal préféré',
      ],
      ar: [
        'عرض واضح للبرنامج مع حقول تسجيل مرتبة وسهلة',
        'ملائم للمدارس، مراكز التكوين، الورشات والملتقيات',
        'تصميم متجاوب مع الهاتف وتحقق واضح من البيانات',
        'إرسال منظم لمعلومات المسجلين مباشرة إلى قناتك المعتمدة',
      ],
    },
    imageAlt: {
      en: 'Refined registration portal website displayed on a dark aluminum laptop on a warm sunlit leather desk',
      fr: 'Portail d’inscription raffiné affiché sur ordinateur portable dans un atelier lumineux et chaleureux',
      ar: 'موقع تسجيل منظم معروض على حاسوب محمول فوق مكتب جلدي أنيق',
    },
  },
  {
    id: 'custom',
    slug: 'something-else',
    image: '/src/assets/images/service_custom_creative_1797006161857.jpg',
    title: {
      en: 'Something Else',
      fr: 'Projet Sur Mesure',
      ar: 'فكرة أخرى مخصصة',
    },
    shortLine: {
      en: 'Have an original concept in mind? Tell us your idea and we bring it to form.',
      fr: 'Une idée originale en tête ? Décrivez votre vision, nous lui donnons forme.',
      ar: 'هل لديك فكرة خاصة؟ شاركنا تصورك لنحوله إلى تجربة رقمية متكاملة.',
    },
    description: {
      en: 'From personal portfolios and brand showcases to bespoke digital concepts, share your vision in your own words. We shape every detail around what makes your project unique.',
      fr: 'Du portfolio personnel au concept digital inédit, décrivez votre idée librement. Nous façonnons chaque détail autour de ce qui rend votre projet unique.',
      ar: 'من المواقع الشخصية إلى المشاريع الرقمية المبتكرة، صف لنا فكرتك بحرية وسنصمم كل تفصيل بما يليق بتميز مشروعك.',
    },
    included: {
      en: [
        'Custom creative direction built from your written brief',
        'Flexible layout, typography, and color exploration',
        'Dedicated personal communication directly with our studio',
        'Designed for clarity, beauty, and lasting impression',
      ],
      fr: [
        'Direction artistique construite à partir de votre description',
        'Exploration libre de la mise en page, typographie et palette',
        'Échange direct et attentif avec notre studio',
        'Pensé pour la clarté, l’esthétique et la distinction',
      ],
      ar: [
        'توجه إبداعي مخصص ينطلق من وصف فكرتك الخاصة',
        'مرونة كاملة في التصميم والألوان والخطوط',
        'تواصل مباشر وواضح مع فريق الاستوديو',
        'مصمم ليترك انطباعاً راقياً ومميزاً',
      ],
    },
    imageAlt: {
      en: 'Creative direction moodboard with burgundy silk swatches, brushed gold metal, and warm light refracting through a glass prism',
      fr: 'Planche d’inspiration créative associant soie bordeaux, laiton brossé et prisme en verre lumineux',
      ar: 'لوحة إلهام إبداعية تجمع حرير العنابي والمعدن الذهبي وانعكاس الضوء الدافئ',
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'concept-store-lumiere',
    slug: 'maison-amra-boutique',
    serviceId: 'store',
    image: '/src/assets/images/service_store_websites_1797006159579.jpg',
    title: {
      en: 'Maison Amra — Fragrance & Atelier Store',
      fr: 'Maison Amra — Boutique de Parfums',
      ar: 'دار عمرة — متجر عطور وإكسسوارات',
    },
    shortDesc: {
      en: 'Warm editorial boutique storefront designed around artisanal scent collections.',
      fr: 'Vitrine éditoriale chaleureuse conçue autour de collections de parfums artisanaux.',
      ar: 'متجر إلكتروني دافئ يعرض مجموعات العطور الفاخرة بأسلوب تحريري راقٍ.',
    },
    overview: {
      en: 'A concept e-commerce experience pairing calm travertine tones with generous product photography and effortless WhatsApp order checkout.',
      fr: 'Un concept e-commerce associant tons pierre naturelle, photographie généreuse et commande fluide via WhatsApp.',
      ar: 'نموذج متجر إلكتروني يجمع بين الألوان الدافئة وعرض الصور الكبير مع تجربة طلب سريعة عبر واتساب.',
    },
    creativeDirection: {
      en: 'Minimal navigation, focus on tactile bottles, curated scent notes, and clear single-column mobile shopping.',
      fr: 'Navigation épurée, mise en valeur des flacons, notes olfactives et parcours mobile intuitif.',
      ar: 'تصفح هادئ يركز على تفاصيل المنتجات وملاحظات العطور وسهولة الطلب من الهاتف.',
    },
    highlights: {
      en: ['Curated collection showcase', 'Quick WhatsApp bag summary', 'Bilingual EN/FR storefront'],
      fr: ['Mise en scène par collection', 'Récapitulatif rapide WhatsApp', 'Boutique bilingue FR/EN'],
      ar: ['عرض مصنّف للمجموعات', 'ملخص طلب سريع عبر واتساب', 'تصميم جاهز بلغتين'],
    },
    paletteUsed: ['#4A0E17', '#D6C5B1', '#F7F2EA'],
    imageAlt: {
      en: 'Concept store website showcase featuring Maison Amra fragrance storefront',
      fr: 'Aperçu concept de la boutique en ligne Maison Amra',
      ar: 'نموذج موقع متجر دار عمرة للعطور',
    },
  },
  {
    id: 'concept-presentation-arch',
    slug: 'spatial-geometry-thesis-deck',
    serviceId: 'presentation',
    image: '/src/assets/images/service_student_presentations_1797006160044.jpg',
    title: {
      en: 'Arc 402 — Architecture Thesis Defense',
      fr: 'Arc 402 — Soutenance d’Architecture',
      ar: 'عرض مناقشة مذكرة هندسة معمارية',
    },
    shortDesc: {
      en: 'Clean architectural slide deck transforming dense research into visual clarity.',
      fr: 'Support de soutenance épuré transformant la recherche en clarté visuelle.',
      ar: 'عرض تقديمي معماري أنيق يحوّل البحث الأكاديمي إلى شرائح واضحة ومتناسقة.',
    },
    overview: {
      en: 'A structured 24-slide academic presentation concept balancing technical line diagrams with generous whitespace for jury readability.',
      fr: 'Un concept de soutenance en 24 diapositives équilibrant schémas techniques et respiration visuelle pour le jury.',
      ar: 'نموذج عرض أكاديمي من 24 شريحة يوازن بين المخططات الهندسية والمساحات المريحة لوضوح العرض أمام اللجنة.',
    },
    creativeDirection: {
      en: 'Crisp typographic rhythm, chapter markers, and high-contrast monochrome diagrams accented with warm walnut tones.',
      fr: 'Rythme typographique net, repères de chapitres et schémas contrastés.',
      ar: 'تدرج خطي واضح وفواصل منظمة بين الفصول مع رسومات دقيقة.',
    },
    highlights: {
      en: ['24 structured defense slides', 'Custom vector site diagrams', 'Speaker pacing structure'],
      fr: ['24 diapositives structurées', 'Schémas vectoriels sur mesure', 'Rythme pensé pour l’oral'],
      ar: ['24 شريحة متسلسلة للمناقشة', 'رسومات هندسية مخصصة', 'ترتيب يدعم الإلقاء السلس'],
    },
    paletteUsed: ['#30252A', '#F7F2EA', '#D6C5B1'],
    imageAlt: {
      en: 'Concept student presentation deck displaying architectural geometry slides',
      fr: 'Aperçu concept de présentation étudiante en architecture',
      ar: 'نموذج عرض تقديمي جامعي في الهندسة المعمارية',
    },
  },
  {
    id: 'concept-wedding-selma-karim',
    slug: 'lina-and-yanis-invitation',
    serviceId: 'wedding',
    image: '/src/assets/images/service_wedding_invitations_1797006160620.jpg',
    title: {
      en: 'Lina & Yanis — Digital Wedding Invitation',
      fr: 'Lina & Yanis — Faire-Part Numérique',
      ar: 'لينا ويانيس — دعوة زفاف رقمية',
    },
    shortDesc: {
      en: 'Candlelit script invitation website with schedule, venue details, and RSVP.',
      fr: 'Site d’invitation calligraphié avec programme, lieu de réception et confirmation.',
      ar: 'موقع دعوة زفاف بخطوط شاعرية يتضمن التوقيت والمكان وتأكيد الحضور.',
    },
    overview: {
      en: 'A romantic digital invitation concept designed to feel like silk-wrapped handmade paper opened right on a guest’s phone.',
      fr: 'Un faire-part numérique pensé comme un papier artisanal noué d’un ruban de soie, à ouvrir sur téléphone.',
      ar: 'نموذج دعوة زفاف رقمية صُممت لتمنح الضيف إحساس البطاقات الفاخرة مباشرة عبر هاتفه.',
    },
    creativeDirection: {
      en: 'Flowing script monograms, champagne gold borders, timeline of the evening, and soft ambient audio toggle.',
      fr: 'Monogramme calligraphié, bordures champagne, programme de la soirée et ambiance musicale douce.',
      ar: 'توقيع خطي للعروسين وإطارات بلون الشمبانيا مع جدول الأمسية وموسيقى اختيارية.',
    },
    highlights: {
      en: ['Bilingual FR / AR layout', 'Interactive ceremony timeline', 'Instant WhatsApp RSVP'],
      fr: ['Mise en page bilingue FR / AR', 'Programme interactif', 'Confirmation via WhatsApp'],
      ar: ['تصميم مزدوج اللغة عربي/فرنسي', 'جدول زمني للحفل', 'تأكيد حضور فوري عبر واتساب'],
    },
    paletteUsed: ['#4A0E17', '#F5E9E8', '#D6C5B1'],
    imageAlt: {
      en: 'Concept digital wedding invitation displayed on smartphone with silk ribbon',
      fr: 'Aperçu concept d’invitation de mariage numérique sur smartphone',
      ar: 'نموذج موقع دعوة زفاف رقمية على الهاتف',
    },
  },
  {
    id: 'concept-registration-atelier',
    slug: 'atelier-symposium-registration',
    serviceId: 'registration',
    image: '/src/assets/images/service_registration_websites_1797006161550.jpg',
    title: {
      en: 'Dar El Ilm — Academy Course Registration',
      fr: 'Dar El Ilm — Portail d’Inscription',
      ar: 'دار العلم — بوابة التسجيل في الدورات',
    },
    shortDesc: {
      en: 'Focused course enrollment portal built for clarity and fast student sign-up.',
      fr: 'Portail d’inscription clair conçu pour simplifier l’adhésion aux formations.',
      ar: 'بوابة تسجيل واضحة مصممة لتسهيل تسجيل الطلبة في الدورات التدريبية.',
    },
    overview: {
      en: 'A calm registration website concept helping training centers present upcoming cohorts and collect verified applicant details cleanly.',
      fr: 'Un concept de portail aidant les centres de formation à présenter leurs sessions et recueillir des inscriptions fiables.',
      ar: 'نموذج موقع تسجيل يساعد مراكز التكوين على عرض برامجها وجمع بيانات المسجلين بدقة وسلاسة.',
    },
    creativeDirection: {
      en: 'High-contrast dark oxblood surface with champagne form borders, concise syllabus breakdown, and mobile-first input spacing.',
      fr: 'Fond bordeaux sombre contrasté, champs encadrés champagne et formulaire pensé pour le mobile.',
      ar: 'خلفية عنابية داكنة مع حقول واضحة بإطارات ذهبية متناسقة على مختلف الشاشات.',
    },
    highlights: {
      en: ['Course track selection', 'Tailored applicant fields', 'Clear confirmation step'],
      fr: ['Choix de filière ou session', 'Champs adaptés au besoin', 'Étape de confirmation claire'],
      ar: ['اختيار المسار أو الدورة', 'حقول مخصصة حسب المؤسسة', 'خطوة تأكيد واضحة'],
    },
    paletteUsed: ['#4A0E17', '#722F43', '#D6C5B1'],
    imageAlt: {
      en: 'Concept course registration portal shown on laptop',
      fr: 'Aperçu concept de portail d’inscription aux cours',
      ar: 'نموذج بوابة التسجيل في الدورات التدريبية',
    },
  },
];

export const COLOR_SWATCHES: ColorSwatchOption[] = [
  {
    id: 'dark-oxblood',
    hex: '#4A0E17',
    label: { en: 'Dark Oxblood', fr: 'Bordeaux Profond', ar: 'عنابي داكن' },
  },
  {
    id: 'burgundy-silk',
    hex: '#722F43',
    label: { en: 'Burgundy Silk', fr: 'Soie Lie-de-Vin', ar: 'عنابي حريري' },
  },
  {
    id: 'ivory-cream',
    hex: '#F7F2EA',
    label: { en: 'Warm Ivory', fr: 'Ivoire Chaleureux', ar: 'عاجي دافئ' },
  },
  {
    id: 'champagne-gold',
    hex: '#D6C5B1',
    label: { en: 'Champagne Gold', fr: 'Or Champagne', ar: 'ذهبي شامبانيا' },
  },
  {
    id: 'blush-rose',
    hex: '#F5E9E8',
    label: { en: 'Soft Blush', fr: 'Rose Poudré', ar: 'وردي ناعم' },
  },
  {
    id: 'obsidian-noir',
    hex: '#1C1618',
    label: { en: 'Velvet Noir', fr: 'Noir Velours', ar: 'أسود مخملي' },
  },
  {
    id: 'emerald-sage',
    hex: '#234237',
    label: { en: 'Deep Emerald', fr: 'Émeraude Profond', ar: 'زمردي داكن' },
  },
  {
    id: 'midnight-navy',
    hex: '#1B2845',
    label: { en: 'Midnight Navy', fr: 'Bleu Nuit', ar: 'أزرق ليلي' },
  },
];

export const DESIGN_STYLE_OPTIONS: DesignStyleOption[] = [
  {
    id: 'luxury-editorial',
    label: { en: 'Luxury Editorial', fr: 'Éditorial Luxe', ar: 'تحريري فاخر' },
  },
  {
    id: 'minimal-clean',
    label: { en: 'Minimal & Clean', fr: 'Minimaliste & Épuré', ar: 'بسيط وأنيق' },
  },
  {
    id: 'romantic-classic',
    label: { en: 'Romantic & Classic', fr: 'Romantique & Classique', ar: 'رومانسي وكلاسيكي' },
  },
  {
    id: 'modern-bold',
    label: { en: 'Modern & Bold', fr: 'Moderne & Affirmé', ar: 'عصري وجريء' },
  },
  {
    id: 'academic-structured',
    label: { en: 'Academic & Structured', fr: 'Académique & Structuré', ar: 'أكاديمي ومنظم' },
  },
];

export interface UiDictionary {
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  studioLocation: string;
  nav: {
    home: string;
    services: string;
    portfolio: string;
    contact: string;
    startProject: string;
    whatsappAria: string;
    menuOpenAria: string;
    menuCloseAria: string;
    langSwitchAria: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappCta: string;
    scrollLabel: string;
  };
  home: {
    servicesTitle: string;
    servicesSubtitle: string;
    orderBtn: string;
    learnMoreBtn: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    allFilter: string;
    conceptLabel: string;
    viewProjectBtn: string;
    contactTitle: string;
    contactSubtitle: string;
    chatWhatsAppBtn: string;
    startProjectBtn: string;
  };
  servicePage: {
    backToServices: string;
    includedTitle: string;
    orderThisService: string;
    askOnWhatsApp: string;
  };
  portfolioPage: {
    title: string;
    subtitle: string;
    backToPortfolio: string;
    overviewTitle: string;
    creativeDirectionTitle: string;
    highlightsTitle: string;
    paletteTitle: string;
    startSimilar: string;
    discussWhatsApp: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    availabilityLabel: string;
    availabilityValue: string;
    whatsappTitle: string;
    whatsappNote: string;
    openWhatsAppBtn: string;
    orFormTitle: string;
    orFormNote: string;
    startFormBtn: string;
  };
  orderForm: {
    title: string;
    subtitle: string;
    stepOf: string;
    steps: [string, string, string, string, string];
    backBtn: string;
    nextBtn: string;
    editBtn: string;
    sendWhatsAppBtn: string;
    whatsappNotice: string;
    optionalBadge: string;
    requiredMark: string;
    charCountSuffix: string;
    // Step 1
    chooseServicePrompt: string;
    // Step 2
    detailsTitle: string;
    storeNameLabel: string;
    storeNamePlaceholder: string;
    storeProductsLabel: string;
    storeProductsPlaceholder: string;
    storeFeaturesLabel: string;
    storeFeaturesPlaceholder: string;
    presentationTopicLabel: string;
    presentationTopicPlaceholder: string;
    presentationSubjectLabel: string;
    presentationSubjectPlaceholder: string;
    presentationLevelLabel: string;
    presentationLevelPlaceholder: string;
    presentationSlidesLabel: string;
    presentationSlidesPlaceholder: string;
    presentationLanguageLabel: string;
    presentationLanguagePlaceholder: string;
    presentationDeadlineLabel: string;
    weddingCoupleLabel: string;
    weddingCouplePlaceholder: string;
    weddingDateLabel: string;
    weddingTimeLabel: string;
    weddingVenueLabel: string;
    weddingVenuePlaceholder: string;
    weddingLanguageLabel: string;
    weddingLanguagePlaceholder: string;
    weddingMediaLabel: string;
    weddingMediaPlaceholder: string;
    registrationOrgLabel: string;
    registrationOrgPlaceholder: string;
    registrationAudienceLabel: string;
    registrationAudiencePlaceholder: string;
    registrationFieldsLabel: string;
    registrationFieldsPlaceholder: string;
    registrationExpectedLabel: string;
    registrationExpectedPlaceholder: string;
    customDescLabel: string;
    customDescPlaceholder: string;
    // Step 3
    colorsTitle: string;
    colorsHint: string;
    otherColorLabel: string;
    otherColorPlaceholder: string;
    styleTitle: string;
    styleHint: string;
    otherStyleLabel: string;
    otherStylePlaceholder: string;
    budgetLabel: string;
    budgetPlaceholder: string;
    currencyLabel: string;
    deliveryDateLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    // Step 4
    contactInfoTitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    countryLabel: string;
    countryPlaceholder: string;
    whatsappNumberLabel: string;
    whatsappNumberPlaceholder: string;
    // Step 5
    reviewTitle: string;
    reviewSubtitle: string;
    notProvided: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    servicesTitle: string;
    directChatTitle: string;
    copyright: string;
  };
  validation: ValidationMessages;
  whatsapp: WhatsAppLabels;
}

export const UI_COPY: Record<Language, UiDictionary> = {
  en: {
    metaTitle: 'CEDRA NADJA — Your Vision. Our Digital Creativity.',
    metaDescription:
      'Cedra Nadja is a creative digital studio serving Algeria and worldwide with tailored store websites, student presentations, wedding invitations, and registration portals.',
    tagline: 'Your Vision. Our Digital Creativity.',
    studioLocation: 'Algeria & Worldwide',
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      contact: 'Contact',
      startProject: 'Start Your Project',
      whatsappAria: 'Chat with Cedra Nadja on WhatsApp',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
      langSwitchAria: 'Switch language',
    },
    hero: {
      kicker: 'Digital Creative Studio · Algeria & Worldwide',
      headline: "Let's Create Something Extraordinary.",
      subline: 'Your Vision. Our Digital Creativity.',
      primaryCta: 'Start Your Project',
      secondaryCta: 'Explore Our Work',
      whatsappCta: 'WhatsApp',
      scrollLabel: 'Scroll to discover',
    },
    home: {
      servicesTitle: 'Our Craft & Services',
      servicesSubtitle: 'Five focused ways we bring your digital ideas to life.',
      orderBtn: 'Order',
      learnMoreBtn: 'Details',
      portfolioTitle: 'Selected Concepts',
      portfolioSubtitle: 'Visual direction crafted with care across every discipline.',
      allFilter: 'All',
      conceptLabel: 'Concept',
      viewProjectBtn: 'View Concept',
      contactTitle: 'Begin With a Conversation',
      contactSubtitle: 'Serving clients across Algeria and worldwide with calm, personal attention.',
      chatWhatsAppBtn: 'Message on WhatsApp',
      startProjectBtn: 'Start Your Project',
    },
    servicePage: {
      backToServices: 'All Services',
      includedTitle: 'What Is Included',
      orderThisService: 'Order This Service',
      askOnWhatsApp: 'Ask on WhatsApp',
    },
    portfolioPage: {
      title: 'Portfolio Concepts',
      subtitle: 'Curated concept pieces illustrating our visual direction.',
      backToPortfolio: 'Back to Portfolio',
      overviewTitle: 'Overview',
      creativeDirectionTitle: 'Creative Direction',
      highlightsTitle: 'Key Highlights',
      paletteTitle: 'Color Palette',
      startSimilar: 'Start a Similar Project',
      discussWhatsApp: 'Discuss on WhatsApp',
    },
    contactPage: {
      title: 'Contact Cedra Nadja',
      subtitle: 'Share your vision directly with our studio — no account required.',
      availabilityLabel: 'Availability',
      availabilityValue: 'Serving Algeria and international clients worldwide',
      whatsappTitle: 'Direct WhatsApp Studio Line',
      whatsappNote: 'WhatsApp will open with your details. Please press Send to submit your request.',
      openWhatsAppBtn: 'Open WhatsApp Chat',
      orFormTitle: 'Structured Project Brief',
      orFormNote: 'Choose your service, colors, and style step by step before opening WhatsApp.',
      startFormBtn: 'Start Your Project',
    },
    orderForm: {
      title: 'Start Your Project',
      subtitle: 'Tell us what you envision. No account needed.',
      stepOf: 'Step',
      steps: ['Service', 'Details', 'Style & Colors', 'Contact', 'Review'],
      backBtn: 'Back',
      nextBtn: 'Next',
      editBtn: 'Edit',
      sendWhatsAppBtn: 'Send via WhatsApp',
      whatsappNotice: 'WhatsApp will open with your details. Please press Send to submit your request.',
      optionalBadge: 'Optional',
      requiredMark: '*',
      charCountSuffix: '/ 800',
      chooseServicePrompt: 'Which service fits your project?',
      detailsTitle: 'Project Details',
      storeNameLabel: 'Store Name *',
      storeNamePlaceholder: 'e.g. Maison Amra',
      storeProductsLabel: 'What do you sell?',
      storeProductsPlaceholder: 'e.g. Artisanal perfumes, skincare, modest fashion...',
      storeFeaturesLabel: 'Pages & features needed',
      storeFeaturesPlaceholder: 'Describe desired pages, categories, WhatsApp checkout, languages...',
      presentationTopicLabel: 'Presentation Topic *',
      presentationTopicPlaceholder: 'e.g. Sustainable Urban Housing in Algiers',
      presentationSubjectLabel: 'Subject / Field',
      presentationSubjectPlaceholder: 'e.g. Architecture, Medicine, Economics...',
      presentationLevelLabel: 'Academic Level',
      presentationLevelPlaceholder: 'e.g. Licence, Master, Doctorate, High School',
      presentationSlidesLabel: 'Approximate Number of Slides',
      presentationSlidesPlaceholder: 'e.g. 20 slides',
      presentationLanguageLabel: 'Presentation Language',
      presentationLanguagePlaceholder: 'e.g. French, English, Arabic',
      presentationDeadlineLabel: 'Presentation Deadline',
      weddingCoupleLabel: "Couple's Names *",
      weddingCouplePlaceholder: 'e.g. Lina & Yanis',
      weddingDateLabel: 'Ceremony Date',
      weddingTimeLabel: 'Time',
      weddingVenueLabel: 'Venue / City',
      weddingVenuePlaceholder: 'e.g. Villa des Roses, Algiers',
      weddingLanguageLabel: 'Invitation Language',
      weddingLanguagePlaceholder: 'e.g. Arabic & French',
      weddingMediaLabel: 'Photos or Music Wanted',
      weddingMediaPlaceholder: 'Mention if you would like a photo gallery or ambient music...',
      registrationOrgLabel: 'Organization / Academy Name *',
      registrationOrgPlaceholder: 'e.g. Dar El Ilm Academy',
      registrationAudienceLabel: 'Who registers?',
      registrationAudiencePlaceholder: 'e.g. University students, workshop attendees...',
      registrationFieldsLabel: 'Information to collect',
      registrationFieldsPlaceholder: 'e.g. Full name, phone, email, course track, level...',
      registrationExpectedLabel: 'Expected number of registrations',
      registrationExpectedPlaceholder: 'e.g. 150 participants',
      customDescLabel: 'Describe Your Project Idea *',
      customDescPlaceholder: 'Tell us what you imagine — purpose, audience, pages, or inspiration...',
      colorsTitle: 'Preferred colors for your project',
      colorsHint: 'Select one or more tones, or specify your own below (nothing is preselected).',
      otherColorLabel: 'Other color preference',
      otherColorPlaceholder: 'Write any specific color or palette...',
      styleTitle: 'Preferred design style',
      styleHint: 'Choose one or more aesthetics, or describe your own.',
      otherStyleLabel: 'Other style preference',
      otherStylePlaceholder: 'Describe the mood or visual style you want...',
      budgetLabel: 'Estimated Budget',
      budgetPlaceholder: 'Optional amount',
      currencyLabel: 'Currency',
      deliveryDateLabel: 'Preferred Delivery Date',
      notesLabel: 'Additional Notes',
      notesPlaceholder: 'Any extra context, links, or preferences...',
      contactInfoTitle: 'Your Contact Information',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Your full name',
      countryLabel: 'Country',
      countryPlaceholder: 'e.g. Algeria, France, Canada...',
      whatsappNumberLabel: 'WhatsApp Number *',
      whatsappNumberPlaceholder: 'e.g. +213 555 00 00 00',
      reviewTitle: 'Review Your Request',
      reviewSubtitle: 'Verify every detail or go back to adjust anything before opening WhatsApp.',
      notProvided: 'Not specified',
    },
    footer: {
      description: 'Your Vision. Our Digital Creativity. Serving Algeria and clients worldwide.',
      navigationTitle: 'Explore',
      servicesTitle: 'Services',
      directChatTitle: 'Direct Line',
      copyright: '© 2026 CEDRA NADJA. All rights reserved.',
    },
    validation: {
      serviceRequired: 'Please select a service to continue.',
      storeNameRequired: 'Please enter your store name.',
      presentationTopicRequired: 'Please enter your presentation topic.',
      weddingCoupleRequired: "Please enter the couple's names.",
      registrationOrgRequired: 'Please enter the organization name.',
      customDescriptionRequired: 'Please describe your project idea.',
      textTooLong: 'Please keep this field within 800 characters.',
      fullNameRequired: 'Please enter your full name.',
      whatsappRequired: 'Please enter your WhatsApp number.',
      whatsappInvalid: 'Please enter a valid WhatsApp phone number (8 to 16 digits).',
    },
    whatsapp: {
      greeting: 'Hello Cedra Nadja! I would like to request a new project.',
      directServicePrefix: 'Hello Cedra Nadja! I would like to inquire about:',
      directProjectPrefix: 'Hello Cedra Nadja! I would like a project inspired by this concept:',
      directGeneral: 'Hello Cedra Nadja! I would like to discuss a digital project.',
      sectionClient: 'Client Information',
      sectionService: 'Selected Service',
      sectionDetails: 'Project Details',
      sectionPreferences: 'Visual Preferences & Budget',
      sectionNotes: 'Notes',
      closing: 'Thank you!',
      serviceLabel: 'Service',
      nameLabel: 'Full Name',
      countryLabel: 'Country',
      whatsappLabel: 'WhatsApp',
      storeName: 'Store Name',
      storeProducts: 'Products Sold',
      storeFeatures: 'Pages & Features',
      presentationTopic: 'Topic',
      presentationSubject: 'Subject',
      presentationLevel: 'Level',
      presentationSlides: 'Number of Slides',
      presentationLanguage: 'Presentation Language',
      presentationDeadline: 'Deadline',
      weddingCoupleNames: 'Couple Names',
      weddingDate: 'Date',
      weddingTime: 'Time',
      weddingVenue: 'Venue',
      weddingLanguage: 'Invitation Language',
      weddingMedia: 'Photos / Music',
      registrationOrg: 'Organization',
      registrationAudience: 'Target Registrants',
      registrationFields: 'Information to Collect',
      registrationExpectedCount: 'Expected Registrations',
      customDescription: 'Project Description',
      colorsLabel: 'Preferred Colors',
      otherColorLabel: 'Other Color',
      stylesLabel: 'Design Style',
      otherStyleLabel: 'Other Style',
      budgetLabel: 'Budget',
      deliveryDateLabel: 'Preferred Delivery Date',
    },
  },
  fr: {
    metaTitle: 'CEDRA NADJA — Votre Vision. Notre Créativité Digitale.',
    metaDescription:
      'Cedra Nadja est un studio créatif digital accompagnant l’Algérie et le monde entier : boutiques en ligne, présentations étudiantes, invitations de mariage et sites d’inscription.',
    tagline: 'Votre Vision. Notre Créativité Digitale.',
    studioLocation: 'Algérie & International',
    nav: {
      home: 'Accueil',
      services: 'Services',
      portfolio: 'Portfolio',
      contact: 'Contact',
      startProject: 'Démarrer un Projet',
      whatsappAria: 'Écrire à Cedra Nadja sur WhatsApp',
      menuOpenAria: 'Ouvrir le menu',
      menuCloseAria: 'Fermer le menu',
      langSwitchAria: 'Changer de langue',
    },
    hero: {
      kicker: 'Studio Créatif Digital · Algérie & International',
      headline: 'Créons Quelque Chose d’Extraordinaire.',
      subline: 'Votre Vision. Notre Créativité Digitale.',
      primaryCta: 'Démarrer un Projet',
      secondaryCta: 'Découvrir Nos Concepts',
      whatsappCta: 'WhatsApp',
      scrollLabel: 'Défiler pour découvrir',
    },
    home: {
      servicesTitle: 'Nos Services Sur Mesure',
      servicesSubtitle: 'Cinq façons dédiées de donner vie à vos idées digitales.',
      orderBtn: 'Commander',
      learnMoreBtn: 'Détails',
      portfolioTitle: 'Concepts Sélectionnés',
      portfolioSubtitle: 'Une direction artistique soignée pour chaque domaine.',
      allFilter: 'Tout',
      conceptLabel: 'Concept',
      viewProjectBtn: 'Voir le Concept',
      contactTitle: 'Commençons Par Un Échange',
      contactSubtitle: 'À votre écoute en Algérie et partout dans le monde.',
      chatWhatsAppBtn: 'Écrire sur WhatsApp',
      startProjectBtn: 'Démarrer un Projet',
    },
    servicePage: {
      backToServices: 'Tous les Services',
      includedTitle: 'Ce Qui Est Inclus',
      orderThisService: 'Commander Ce Service',
      askOnWhatsApp: 'Demander sur WhatsApp',
    },
    portfolioPage: {
      title: 'Concepts Portfolio',
      subtitle: 'Des réalisations conceptuelles illustrant notre esthétique.',
      backToPortfolio: 'Retour au Portfolio',
      overviewTitle: 'Présentation',
      creativeDirectionTitle: 'Direction Artistique',
      highlightsTitle: 'Points Clés',
      paletteTitle: 'Palette de Couleurs',
      startSimilar: 'Lancer un Projet Similaire',
      discussWhatsApp: 'Discuter sur WhatsApp',
    },
    contactPage: {
      title: 'Contacter Cedra Nadja',
      subtitle: 'Partagez votre projet directement avec notre studio, sans création de compte.',
      availabilityLabel: 'Disponibilité',
      availabilityValue: 'Clients en Algérie et partout à l’international',
      whatsappTitle: 'Ligne Directe WhatsApp',
      whatsappNote: 'WhatsApp va s’ouvrir avec vos informations. Veuillez appuyer sur Envoyer pour transmettre votre demande.',
      openWhatsAppBtn: 'Ouvrir WhatsApp',
      orFormTitle: 'Formulaire de Projet Structuré',
      orFormNote: 'Précisez votre service, vos couleurs et votre style étape par étape avant d’ouvrir WhatsApp.',
      startFormBtn: 'Démarrer un Projet',
    },
    orderForm: {
      title: 'Démarrer Votre Projet',
      subtitle: 'Décrivez votre projet librement. Aucun compte requis.',
      stepOf: 'Étape',
      steps: ['Service', 'Détails', 'Style & Couleurs', 'Coordonnées', 'Vérification'],
      backBtn: 'Retour',
      nextBtn: 'Suivant',
      editBtn: 'Modifier',
      sendWhatsAppBtn: 'Envoyer via WhatsApp',
      whatsappNotice: 'WhatsApp va s’ouvrir avec vos informations. Veuillez appuyer sur Envoyer pour transmettre votre demande.',
      optionalBadge: 'Optionnel',
      requiredMark: '*',
      charCountSuffix: '/ 800',
      chooseServicePrompt: 'Quel service correspond à votre projet ?',
      detailsTitle: 'Détails du Projet',
      storeNameLabel: 'Nom de la Boutique *',
      storeNamePlaceholder: 'ex. Maison Amra',
      storeProductsLabel: 'Que vendez-vous ?',
      storeProductsPlaceholder: 'ex. Parfums artisanaux, soins, prêt-à-porter...',
      storeFeaturesLabel: 'Pages et fonctionnalités souhaitées',
      storeFeaturesPlaceholder: 'Décrivez les pages, catégories, commande WhatsApp, langues...',
      presentationTopicLabel: 'Sujet de la Présentation *',
      presentationTopicPlaceholder: 'ex. L’architecture durable à Alger',
      presentationSubjectLabel: 'Matière / Discipline',
      presentationSubjectPlaceholder: 'ex. Architecture, Médecine, Économie...',
      presentationLevelLabel: 'Niveau d’Études',
      presentationLevelPlaceholder: 'ex. Licence, Master, Doctorat, Lycée',
      presentationSlidesLabel: 'Nombre de Diapositives Souhaité',
      presentationSlidesPlaceholder: 'ex. 20 diapositives',
      presentationLanguageLabel: 'Langue de la Présentation',
      presentationLanguagePlaceholder: 'ex. Français, Anglais, Arabe',
      presentationDeadlineLabel: 'Date Limite / Soutenance',
      weddingCoupleLabel: 'Noms des Mariés *',
      weddingCouplePlaceholder: 'ex. Lina & Yanis',
      weddingDateLabel: 'Date du Mariage',
      weddingTimeLabel: 'Heure',
      weddingVenueLabel: 'Lieu / Ville',
      weddingVenuePlaceholder: 'ex. Villa des Roses, Alger',
      weddingLanguageLabel: 'Langue de l’Invitation',
      weddingLanguagePlaceholder: 'ex. Arabe & Français',
      weddingMediaLabel: 'Photos ou Musique Souhaitées',
      weddingMediaPlaceholder: 'Indiquez si vous souhaitez une galerie photo ou une musique douce...',
      registrationOrgLabel: 'Nom de l’Organisme / École *',
      registrationOrgPlaceholder: 'ex. Académie Dar El Ilm',
      registrationAudienceLabel: 'Qui s’inscrit ?',
      registrationAudiencePlaceholder: 'ex. Étudiants, participants à une formation...',
      registrationFieldsLabel: 'Informations à collecter',
      registrationFieldsPlaceholder: 'ex. Nom complet, téléphone, e-mail, filière, niveau...',
      registrationExpectedLabel: 'Nombre d’inscriptions attendu',
      registrationExpectedPlaceholder: 'ex. 150 participants',
      customDescLabel: 'Décrivez Votre Idée de Projet *',
      customDescPlaceholder: 'Expliquez votre vision : objectif, public, pages ou inspirations...',
      colorsTitle: 'Couleurs préférées pour votre projet',
      colorsHint: 'Sélectionnez une ou plusieurs teintes, ou indiquez les vôtres (rien n’est présélectionné).',
      otherColorLabel: 'Autre préférence de couleur',
      otherColorPlaceholder: 'Indiquez une couleur ou palette précise...',
      styleTitle: 'Style visuel souhaité',
      styleHint: 'Choisissez un ou plusieurs styles, ou décrivez le vôtre.',
      otherStyleLabel: 'Autre préférence de style',
      otherStylePlaceholder: 'Décrivez l’ambiance ou le style souhaité...',
      budgetLabel: 'Budget Estimé',
      budgetPlaceholder: 'Montant optionnel',
      currencyLabel: 'Devise',
      deliveryDateLabel: 'Date de Livraison Souhaitée',
      notesLabel: 'Notes Complémentaires',
      notesPlaceholder: 'Toute précision utile, lien ou remarque...',
      contactInfoTitle: 'Vos Coordonnées',
      fullNameLabel: 'Nom Complet *',
      fullNamePlaceholder: 'Votre nom complet',
      countryLabel: 'Pays',
      countryPlaceholder: 'ex. Algérie, France, Canada...',
      whatsappNumberLabel: 'Numéro WhatsApp *',
      whatsappNumberPlaceholder: 'ex. +213 555 00 00 00',
      reviewTitle: 'Vérifiez Votre Demande',
      reviewSubtitle: 'Relisez chaque détail ou revenez en arrière avant d’ouvrir WhatsApp.',
      notProvided: 'Non précisé',
    },
    footer: {
      description: 'Votre Vision. Notre Créativité Digitale. Au service de l’Algérie et du monde.',
      navigationTitle: 'Explorer',
      servicesTitle: 'Services',
      directChatTitle: 'Ligne Directe',
      copyright: '© 2026 CEDRA NADJA. Tous droits réservés.',
    },
    validation: {
      serviceRequired: 'Veuillez sélectionner un service pour continuer.',
      storeNameRequired: 'Veuillez indiquer le nom de votre boutique.',
      presentationTopicRequired: 'Veuillez indiquer le sujet de votre présentation.',
      weddingCoupleRequired: 'Veuillez indiquer les noms des mariés.',
      registrationOrgRequired: 'Veuillez indiquer le nom de l’organisme.',
      customDescriptionRequired: 'Veuillez décrire votre idée de projet.',
      textTooLong: 'Veuillez limiter ce texte à 800 caractères maximum.',
      fullNameRequired: 'Veuillez indiquer votre nom complet.',
      whatsappRequired: 'Veuillez indiquer votre numéro WhatsApp.',
      whatsappInvalid: 'Veuillez saisir un numéro WhatsApp valide (8 à 16 chiffres).',
    },
    whatsapp: {
      greeting: 'Bonjour Cedra Nadja ! Je souhaite demander un nouveau projet.',
      directServicePrefix: 'Bonjour Cedra Nadja ! Je souhaite me renseigner sur :',
      directProjectPrefix: 'Bonjour Cedra Nadja ! Je souhaite un projet inspiré de ce concept :',
      directGeneral: 'Bonjour Cedra Nadja ! Je souhaite échanger à propos d’un projet digital.',
      sectionClient: 'Informations Client',
      sectionService: 'Service Choisi',
      sectionDetails: 'Détails du Projet',
      sectionPreferences: 'Préférences Visuelles & Budget',
      sectionNotes: 'Notes',
      closing: 'Merci beaucoup !',
      serviceLabel: 'Service',
      nameLabel: 'Nom Complet',
      countryLabel: 'Pays',
      whatsappLabel: 'WhatsApp',
      storeName: 'Nom de la Boutique',
      storeProducts: 'Produits Vendus',
      storeFeatures: 'Pages & Fonctionnalités',
      presentationTopic: 'Sujet',
      presentationSubject: 'Matière',
      presentationLevel: 'Niveau',
      presentationSlides: 'Nombre de Diapositives',
      presentationLanguage: 'Langue de Présentation',
      presentationDeadline: 'Date Limite',
      weddingCoupleNames: 'Noms des Mariés',
      weddingDate: 'Date',
      weddingTime: 'Heure',
      weddingVenue: 'Lieu',
      weddingLanguage: 'Langue de l’Invitation',
      weddingMedia: 'Photos / Musique',
      registrationOrg: 'Organisme',
      registrationAudience: 'Public Cible',
      registrationFields: 'Informations à Collecter',
      registrationExpectedCount: 'Inscriptions Attendues',
      customDescription: 'Description du Projet',
      colorsLabel: 'Couleurs Préférées',
      otherColorLabel: 'Autre Couleur',
      stylesLabel: 'Style Visuel',
      otherStyleLabel: 'Autre Style',
      budgetLabel: 'Budget',
      deliveryDateLabel: 'Date de Livraison Souhaitée',
    },
  },
  ar: {
    metaTitle: 'CEDRA NADJA — رؤيتك. إبداعنا الرقمي.',
    metaDescription:
      'سيدرا نادية استوديو إبداعي رقمي يخدم الجزائر والعالم في تصميم المتاجر الإلكترونية، العروض التقديمية للطلبة، دعوات الزفاف الرقمية ومواقع التسجيل.',
    tagline: 'رؤيتك. إبداعنا الرقمي.',
    studioLocation: 'الجزائر والعالم',
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      portfolio: 'الأعمال',
      contact: 'تواصل معنا',
      startProject: 'ابدأ مشروعك',
      whatsappAria: 'تواصل مع سيدرا نادية عبر واتساب',
      menuOpenAria: 'فتح القائمة',
      menuCloseAria: 'إغلاق القائمة',
      langSwitchAria: 'تغيير اللغة',
    },
    hero: {
      kicker: 'استوديو إبداعي رقمي · الجزائر والعالم',
      headline: 'لنصنع معاً عملاً استثنائياً.',
      subline: 'رؤيتك. إبداعنا الرقمي.',
      primaryCta: 'ابدأ مشروعك',
      secondaryCta: 'استكشف أعمالنا',
      whatsappCta: 'واتساب',
      scrollLabel: 'مرر لاكتشاف المزيد',
    },
    home: {
      servicesTitle: 'خدماتنا الإبداعية',
      servicesSubtitle: 'خمسة مسارات مصممة بعناية لتحويل فكرتك إلى واقع رقمي راقٍ.',
      orderBtn: 'اطلب الآن',
      learnMoreBtn: 'التفاصيل',
      portfolioTitle: 'نماذج مختارة',
      portfolioSubtitle: 'تصورات فنية تبرز جودة التصميم واهتمامنا بأدق التفاصيل.',
      allFilter: 'الكل',
      conceptLabel: 'نموذج',
      viewProjectBtn: 'عرض النموذج',
      contactTitle: 'ابدأ رحلتك معنا بمحادثة',
      contactSubtitle: 'نخدم عملاءنا في الجزائر ومختلف أنحاء العالم باهتمام شخصي مباشر.',
      chatWhatsAppBtn: 'راسلنا على واتساب',
      startProjectBtn: 'ابدأ مشروعك',
    },
    servicePage: {
      backToServices: 'جميع الخدمات',
      includedTitle: 'ماذا تشمل الخدمة',
      orderThisService: 'اطلب هذه الخدمة',
      askOnWhatsApp: 'استفسر عبر واتساب',
    },
    portfolioPage: {
      title: 'معرض النماذج',
      subtitle: 'أعمال نموذجية توضح أسلوبنا البصري في كل مجال.',
      backToPortfolio: 'العودة إلى المعرض',
      overviewTitle: 'نظرة عامة',
      creativeDirectionTitle: 'التوجه الإبداعي',
      highlightsTitle: 'أبرز المزايا',
      paletteTitle: 'الألوان المعتمدة',
      startSimilar: 'اطلب مشروعاً مشابهاً',
      discussWhatsApp: 'ناقش الفكرة على واتساب',
    },
    contactPage: {
      title: 'تواصل مع سيدرا نادية',
      subtitle: 'شاركنا تفاصيل مشروعك مباشرة مع الاستوديو دون الحاجة لإنشاء حساب.',
      availabilityLabel: 'التوفر',
      availabilityValue: 'نخدم العملاء في الجزائر وجميع أنحاء العالم',
      whatsappTitle: 'الخط المباشر عبر واتساب',
      whatsappNote: 'سيتم فتح تطبيق واتساب مع تفاصيل مشروعك. يرجى الضغط على إرسال لتقديم طلبك.',
      openWhatsAppBtn: 'فتح محادثة واتساب',
      orFormTitle: 'نموذج طلب مشروع منظم',
      orFormNote: 'اختر الخدمة والألوان والنمط خطوة بخطوة قبل فتح واتساب.',
      startFormBtn: 'ابدأ مشروعك',
    },
    orderForm: {
      title: 'ابدأ مشروعك',
      subtitle: 'أخبرنا بما تتخيله، دون الحاجة لتسجيل حساب.',
      stepOf: 'الخطوة',
      steps: ['الخدمة', 'التفاصيل', 'الألوان والنمط', 'بياناتك', 'المراجعة'],
      backBtn: 'السابق',
      nextBtn: 'التالي',
      editBtn: 'تعديل',
      sendWhatsAppBtn: 'إرسال عبر واتساب',
      whatsappNotice: 'سيتم فتح تطبيق واتساب مع تفاصيل مشروعك. يرجى الضغط على إرسال لتقديم طلبك.',
      optionalBadge: 'اختياري',
      requiredMark: '*',
      charCountSuffix: '/ 800',
      chooseServicePrompt: 'ما الخدمة المناسبة لمشروعك؟',
      detailsTitle: 'تفاصيل المشروع',
      storeNameLabel: 'اسم المتجر *',
      storeNamePlaceholder: 'مثال: دار عمرة',
      storeProductsLabel: 'ماذا تبيع؟',
      storeProductsPlaceholder: 'مثال: عطور، مستحضرات تجميل، أزياء...',
      storeFeaturesLabel: 'الصفحات والمزايا المطلوبة',
      storeFeaturesPlaceholder: 'اذكر الصفحات المطلوبة، التصنيفات، الطلب عبر واتساب، اللغات...',
      presentationTopicLabel: 'موضوع العرض التقديمي *',
      presentationTopicPlaceholder: 'مثال: العمارة المستدامة في المدن الحديثة',
      presentationSubjectLabel: 'المادة / التخصص',
      presentationSubjectPlaceholder: 'مثال: الهندسة المعمارية، الطب، الاقتصاد...',
      presentationLevelLabel: 'المستوى الدراسي',
      presentationLevelPlaceholder: 'مثال: ليسانس، ماستر، دكتوراه، ثانوي',
      presentationSlidesLabel: 'عدد الشرائح التقريبي',
      presentationSlidesPlaceholder: 'مثال: 20 شريحة',
      presentationLanguageLabel: 'لغة العرض',
      presentationLanguagePlaceholder: 'مثال: العربية، الفرنسية، الإنجليزية',
      presentationDeadlineLabel: 'الموعد النهائي للعرض',
      weddingCoupleLabel: 'اسما العروسين *',
      weddingCouplePlaceholder: 'مثال: لينا ويانيس',
      weddingDateLabel: 'تاريخ الزفاف',
      weddingTimeLabel: 'الساعة',
      weddingVenueLabel: 'مكان القاعة / المدينة',
      weddingVenuePlaceholder: 'مثال: قاعة الورود، الجزائر العاصمة',
      weddingLanguageLabel: 'لغة الدعوة',
      weddingLanguagePlaceholder: 'مثال: العربية والفرنسية',
      weddingMediaLabel: 'هل ترغب في صور أو موسيقى؟',
      weddingMediaPlaceholder: 'اذكر إن كنت ترغب بإضافة معرض صور أو موسيقى هادئة...',
      registrationOrgLabel: 'اسم المؤسسة أو الأكاديمية *',
      registrationOrgPlaceholder: 'مثال: أكاديمية دار العلم',
      registrationAudienceLabel: 'من يسجل في الموقع؟',
      registrationAudiencePlaceholder: 'مثال: طلبة جامعيون، مشاركون في دورة...',
      registrationFieldsLabel: 'المعلومات المطلوب جمعها',
      registrationFieldsPlaceholder: 'مثال: الاسم الكامل، الهاتف، البريد، التخصص، المستوى...',
      registrationExpectedLabel: 'العدد المتوقع للمسجلين',
      registrationExpectedPlaceholder: 'مثال: 150 مسجل',
      customDescLabel: 'صف فكرة مشروعك *',
      customDescPlaceholder: 'اشرح لنا رؤيتك: الهدف، الجمهور، الصفحات، أو أي إلهام تفضله...',
      colorsTitle: 'الألوان المفضلة لمشروعك',
      colorsHint: 'يمكنك اختيار لون أو أكثر أو كتابة ألوانك الخاصة (لا يوجد اختيار مسبق).',
      otherColorLabel: 'تفضيل ألوان أخرى',
      otherColorPlaceholder: 'اكتب أي لون أو تدرج محدد تفضله...',
      styleTitle: 'النمط البصري المفضل',
      styleHint: 'اختر نمطاً أو أكثر أو صف الأسلوب الذي يناسب ذوقك.',
      otherStyleLabel: 'نمط آخر تفضله',
      otherStylePlaceholder: 'صف الجو العام أو الأسلوب الذي تريده...',
      budgetLabel: 'الميزانية التقديرية',
      budgetPlaceholder: 'مبلغ اختياري',
      currencyLabel: 'العملة',
      deliveryDateLabel: 'تاريخ التسليم المفضل',
      notesLabel: 'ملاحظات إضافية',
      notesPlaceholder: 'أي تفاصيل إضافية أو روابط أو متطلبات خاصة...',
      contactInfoTitle: 'معلومات التواصل',
      fullNameLabel: 'الاسم الكامل *',
      fullNamePlaceholder: 'اسمك الكامل',
      countryLabel: 'البلد',
      countryPlaceholder: 'مثال: الجزائر، فرنسا، كندا...',
      whatsappNumberLabel: 'رقم الواتساب *',
      whatsappNumberPlaceholder: 'مثال: +213 555 00 00 00',
      reviewTitle: 'مراجعة طلبك',
      reviewSubtitle: 'تحقق من جميع المعلومات أو عد لتعديل أي خطوة قبل فتح واتساب.',
      notProvided: 'غير محدد',
    },
    footer: {
      description: 'رؤيتك. إبداعنا الرقمي. نخدم الجزائر والعملاء حول العالم.',
      navigationTitle: 'روابط سريعة',
      servicesTitle: 'الخدمات',
      directChatTitle: 'تواصل مباشر',
      copyright: '© 2026 CEDRA NADJA. جميع الحقوق محفوظة.',
    },
    validation: {
      serviceRequired: 'يرجى اختيار خدمة للمتابعة.',
      storeNameRequired: 'يرجى إدخال اسم المتجر.',
      presentationTopicRequired: 'يرجى إدخال موضوع العرض التقديمي.',
      weddingCoupleRequired: 'يرجى إدخال اسمي العروسين.',
      registrationOrgRequired: 'يرجى إدخال اسم المؤسسة أو الجهة.',
      customDescriptionRequired: 'يرجى كتابة وصف فكرة مشروعك.',
      textTooLong: 'يرجى ألا يتجاوز النص 800 حرف.',
      fullNameRequired: 'يرجى إدخال الاسم الكامل.',
      whatsappRequired: 'يرجى إدخال رقم الواتساب.',
      whatsappInvalid: 'يرجى إدخال رقم واتساب صحيح (من 8 إلى 16 رقماً).',
    },
    whatsapp: {
      greeting: 'مرحباً سيدرا نادية! أود طلب مشروع جديد.',
      directServicePrefix: 'مرحباً سيدرا نادية! أود الاستفسار عن خدمة:',
      directProjectPrefix: 'مرحباً سيدرا نادية! أود مشروعاً مستوحى من هذا النموذج:',
      directGeneral: 'مرحباً سيدرا نادية! أود مناقشة مشروع رقمي جديد.',
      sectionClient: 'معلومات العميل',
      sectionService: 'الخدمة المختارة',
      sectionDetails: 'تفاصيل المشروع',
      sectionPreferences: 'الألوان والنمط والميزانية',
      sectionNotes: 'ملاحظات إضافية',
      closing: 'شكراً جزيلاً!',
      serviceLabel: 'الخدمة',
      nameLabel: 'الاسم الكامل',
      countryLabel: 'البلد',
      whatsappLabel: 'رقم الواتساب',
      storeName: 'اسم المتجر',
      storeProducts: 'المنتجات المباعة',
      storeFeatures: 'الصفحات والمزايا',
      presentationTopic: 'الموضوع',
      presentationSubject: 'المادة / التخصص',
      presentationLevel: 'المستوى الدراسي',
      presentationSlides: 'عدد الشرائح',
      presentationLanguage: 'لغة العرض',
      presentationDeadline: 'الموعد النهائي',
      weddingCoupleNames: 'اسما العروسين',
      weddingDate: 'التاريخ',
      weddingTime: 'الساعة',
      weddingVenue: 'المكان',
      weddingLanguage: 'لغة الدعوة',
      weddingMedia: 'الصور / الموسيقى',
      registrationOrg: 'المؤسسة',
      registrationAudience: 'الفئة المستهدفة',
      registrationFields: 'المعلومات المطلوب جمعها',
      registrationExpectedCount: 'العدد المتوقع للمسجلين',
      customDescription: 'وصف المشروع',
      colorsLabel: 'الألوان المفضلة',
      otherColorLabel: 'ألوان أخرى',
      stylesLabel: 'النمط البصري',
      otherStyleLabel: 'نمط آخر',
      budgetLabel: 'الميزانية',
      deliveryDateLabel: 'تاريخ التسليم المفضل',
    },
  },
};

export function getServiceById(id: ServiceId | ''): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  if (!slug) return undefined;
  return SERVICES.find((s) => s.slug === slug || s.id === slug);
}

export function getProjectBySlug(slug: string | undefined): PortfolioProject | undefined {
  if (!slug) return undefined;
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug || p.id === slug);
}
