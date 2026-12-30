import { LocalizedText } from './i18n';

export type Universe = 'epicerie' | 'coffeeshop';

export type CategoryId =
  | 'grains'
  | 'miel'
  | 'terroir'
  | 'el-salvador'
  | 'chauds'
  | 'chai-the'
  | 'glaces'
  | 'cocktails'
  | 'patisserie';

export interface ProductVariant {
  id: string;
  label: LocalizedText;
  price: number;
  sublabel?: LocalizedText;
}

export interface ProductOption {
  id: string;
  label: LocalizedText;
  priceDelta: number;
}

export interface Product {
  id: string;
  universe: Universe;
  category: CategoryId;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  image: string;
  badge?: 'bestseller' | 'new' | 'natural';
  variants: ProductVariant[];
  grindSelectable?: boolean;
  extras?: ProductOption[];
  noAddedSugar?: boolean;
}

export const grindOptions: ProductOption[] = [
  { id: 'beans', label: { fr: 'En grains entiers', ar: 'حبوب كاملة' }, priceDelta: 0 },
  { id: 'espresso', label: { fr: 'Moulu Espresso', ar: 'مطحون إسبريسو' }, priceDelta: 0 },
  { id: 'moka', label: { fr: 'Moulu Cafetière Italienne', ar: 'مطحون للموكا الإيطالية' }, priceDelta: 0 },
  { id: 'filter', label: { fr: 'Moulu Filtre / Doux', ar: 'مطحون للفلتر' }, priceDelta: 0 },
];

export const categories: { id: CategoryId; universe: Universe; label: LocalizedText }[] = [
  { id: 'grains', universe: 'epicerie', label: { fr: 'Cafés en Grains', ar: 'حبوب القهوة' } },
  { id: 'miel', universe: 'epicerie', label: { fr: 'Miels Naturels', ar: 'عسل طبيعي' } },
  { id: 'terroir', universe: 'epicerie', label: { fr: 'Amlou & Argan', ar: 'أملو وأركان' } },
  { id: 'el-salvador', universe: 'coffeeshop', label: { fr: 'El Salvador', ar: 'السلفادور' } },
  { id: 'chauds', universe: 'coffeeshop', label: { fr: 'Cafés & Chocolats', ar: 'قهوة وشوكولاتة' } },
  { id: 'chai-the', universe: 'coffeeshop', label: { fr: 'Chaï & Thés', ar: 'تشاي وشاي' } },
  { id: 'glaces', universe: 'coffeeshop', label: { fr: 'Frappés & Ice', ar: 'فرابيه ومثلجات' } },
  { id: 'cocktails', universe: 'coffeeshop', label: { fr: 'Cocktails & Fizz', ar: 'كوكتيل وفريش' } },
  { id: 'patisserie', universe: 'coffeeshop', label: { fr: 'Pâtisserie au Miel', ar: 'حلويات بالعسل' } },
];

export const products: Product[] = [
  // =========================================================================
  // ÉPICERIE & TORRÉFACTION (LIVRAISON NATIONALE MAROC)
  // =========================================================================
  {
    id: 'el-salvador-beans',
    universe: 'epicerie',
    category: 'grains',
    name: { fr: 'Café Dahab El Salvador', ar: 'قهوة دهب السلفادور' },
    subtitle: { fr: '100% Arabica Bourbon · Sabor de Excelencia', ar: '100% أرابيكا بوربون · جودة استثنائية' },
    description: {
      fr: 'Cultivé sur les hauts plateaux d’El Salvador, ce Bourbon 100% Arabica séduit par son équilibre délicat, ses notes florales douces accompagnées de chocolat et de noisettes grillées.',
      ar: 'قهوة بوربون أرابيكا 100% من مرتفعات السلفادور، تتميز بتوازن رائع ونكهات زهرية ناعمة مع لمسات الشوكولاتة والمكسرات المحمصة.',
    },
    image: '/images/el-salvador.jpg',
    badge: 'bestseller',
    grindSelectable: true,
    variants: [
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 70 },
    ],
  },
  {
    id: 'moka-prestige',
    universe: 'epicerie',
    category: 'grains',
    name: { fr: 'Moka Prestige', ar: 'موكا بريستيج' },
    subtitle: { fr: 'Torréfaction aromatique & corps velouté', ar: 'تحميص عطري وقوام مخملي' },
    description: {
      fr: 'Un grand classique Dahab au profil rond, gourmand et parfumé. Parfait pour les amateurs d’espresso équilibré et de café matinal.',
      ar: 'توليفة دهب الكلاسيكية بنكهة غنية ومتوازنة، مثالية لعشاق الإسبريسو والقهوة الصباحية الأصيلة.',
    },
    image: '/images/bag-moka.jpg',
    badge: 'bestseller',
    grindSelectable: true,
    variants: [
      { id: '125g', label: { fr: '125g', ar: '125 غ' }, price: 19 },
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 37 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 145 },
    ],
  },
  {
    id: 'cafe-bresil',
    universe: 'epicerie',
    category: 'grains',
    name: { fr: 'Café Brésil', ar: 'قهوة برازيل' },
    subtitle: { fr: 'Douceur cacaotée & faible acidité', ar: 'نعومة الكاكاو وحموضة خفيفة' },
    description: {
      fr: 'Un café généreux d’origine brésilienne aux notes suaves de cacao et de noix, idéal pur ou accompagné de lait chaud.',
      ar: 'قهوة برازيلية غنية بلمسات الكاكاو والمكسرات، رائعة بمفردها أو مع الحليب الساخن.',
    },
    image: '/images/bag-bresil.jpg',
    grindSelectable: true,
    variants: [
      { id: '125g', label: { fr: '125g', ar: '125 غ' }, price: 17.5 },
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 34 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 135 },
    ],
  },
  {
    id: 'cafe-special',
    universe: 'epicerie',
    category: 'grains',
    name: { fr: 'Dahab Spécial', ar: 'دهب سبيسيال' },
    subtitle: { fr: 'Assemblage signature corsé', ar: 'توليفة دهب الخاصة والقوية' },
    description: {
      fr: 'L’assemblage emblématique servi dans nos coffee shops à travers tout le Maroc. Crème dense, intensité maîtrisée et finale longue.',
      ar: 'التوليفة المميزة المقدمة في جميع مقاهي دهب عبر المغرب، برغوة كثيفة ومذاق مركز يدوم طويلاً.',
    },
    image: '/images/bag-special.jpg',
    grindSelectable: true,
    variants: [
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 35 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 139 },
    ],
  },
  {
    id: 'arabica-royal',
    universe: 'epicerie',
    category: 'grains',
    name: { fr: 'Arabica Royal', ar: 'أرابيكا رويال' },
    subtitle: { fr: '100% Arabica · Finesse & arômes délicats', ar: '100% أرابيكا · نعومة وعطر فاخر' },
    description: {
      fr: 'Des grains 100% Arabica minutieusement sélectionnés et torréfiés à cœur pour une tasse raffinée et subtilement parfumée.',
      ar: 'حبوب أرابيكا 100% منتقاة بعناية ومحمصة بإتقان للحصول على فنجان راقٍ بعبق فريد.',
    },
    image: '/images/bag-arabica.jpg',
    grindSelectable: true,
    variants: [
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 50 },
    ],
  },
  {
    id: 'cafe-vert',
    universe: 'epicerie',
    category: 'grains',
    name: { fr: 'Café Vert Naturel', ar: 'قهوة خضراء طبيعية' },
    subtitle: { fr: 'Non torréfié · Riche en antioxydants', ar: 'غير محمصة · غنية بمضادات الأكسدة' },
    description: {
      fr: 'Grains de café vert purs, disponibles en Arabica ou Robusta, appréciés en infusion bien-être ou pour votre torréfaction maison.',
      ar: 'حبوب قهوة خضراء نقية متوفرة بنوعي أرابيكا وروبيستا، مثالية للتحضير الصحي أو التحميص المنزلي.',
    },
    image: '/images/bag-green.jpg',
    badge: 'natural',
    variants: [
      { id: 'robusta-250g', label: { fr: 'Robusta 250g', ar: 'روبيستا 250 غ' }, price: 42.5 },
      { id: 'arabica-250g', label: { fr: 'Arabica 250g', ar: 'أرابيكا 250 غ' }, price: 55 },
    ],
  },
  {
    id: 'miel-daghmous',
    universe: 'epicerie',
    category: 'miel',
    name: { fr: 'Miel de Daghmous', ar: 'عسل الدغموس الطبيعي' },
    subtitle: { fr: '100% Naturel · Récolte rare du Maroc', ar: 'طبيعي 100% · محصول مغربي نادر' },
    description: {
      fr: 'Trésor de l’apiculture marocaine, le miel de Daghmous (euphorbe) se distingue par sa robe ambrée intense et sa pointe chaude en fin de bouche.',
      ar: 'من أندر وأجود أنواع العسل المغربي، يتميز عسل الدغموس بلونه العنبري الغني وفوائده الطبيعية القيمة.',
    },
    image: '/images/honey-terroir.jpg',
    badge: 'bestseller',
    variants: [
      { id: '50g', label: { fr: '50g', ar: '50 غ' }, price: 25 },
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 100 },
      { id: '500g', label: { fr: '500g', ar: '500 غ' }, price: 200 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 400 },
    ],
  },
  {
    id: 'miel-thym',
    universe: 'epicerie',
    category: 'miel',
    name: { fr: 'Miel de Thym', ar: 'عسل الزعتر الطبيعي' },
    subtitle: { fr: '100% Naturel · Montagnes du Maroc', ar: 'طبيعي 100% · من جبال المغرب' },
    description: {
      fr: 'Un miel aromatique de caractère, récolté sur les fleurs de thym sauvage. Parfait au petit-déjeuner ou pour sucrer naturellement vos infusions.',
      ar: 'عسل عطري أصيل من أزهار الزعتر البري، مثالي لوجبة الإفطار أو تحلية المشروبات الساخنة بشكل طبيعي.',
    },
    image: '/images/honey-terroir.jpg',
    badge: 'natural',
    variants: [
      { id: '50g', label: { fr: '50g', ar: '50 غ' }, price: 22.5 },
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 90 },
      { id: '500g', label: { fr: '500g', ar: '500 غ' }, price: 175 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 350 },
    ],
  },
  {
    id: 'miel-eucalyptus',
    universe: 'epicerie',
    category: 'miel',
    name: { fr: 'Miel d’Eucalyptus', ar: 'عسل الكاليبتوس' },
    subtitle: { fr: '100% Naturel · Doux et boisé', ar: 'طبيعي 100% · مذاق خشبي ناعم' },
    description: {
      fr: 'Un miel onctueux aux notes délicatement boisées et caramélisées, apprécié par toute la famille au quotidien.',
      ar: 'عسل ناعم القوام بنكهة خشبية وكراميلية خفيفة، مناسب لجميع أفراد العائلة.',
    },
    image: '/images/honey-terroir.jpg',
    badge: 'natural',
    variants: [
      { id: '50g', label: { fr: '50g', ar: '50 غ' }, price: 15 },
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 48 },
      { id: '500g', label: { fr: '500g', ar: '500 غ' }, price: 80 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 150 },
    ],
  },
  {
    id: 'miel-orange',
    universe: 'epicerie',
    category: 'miel',
    name: { fr: 'Miel d’Oranger', ar: 'عسل الليمون (البرتقال)' },
    subtitle: { fr: '100% Naturel · Floral & lumineux', ar: 'طبيعي 100% · عطر أزهار البرتقال' },
    description: {
      fr: 'Délicatement parfumé à la fleur d’oranger, ce miel doré et léger sublime vos cafés, thés et tartines du matin.',
      ar: 'عسل ذهبي خفيف بعبق أزهار البرتقال الطبيعي، يضفي مذاقاً رائعاً على الشاي والقهوة والفطور.',
    },
    image: '/images/honey-terroir.jpg',
    badge: 'natural',
    variants: [
      { id: '50g', label: { fr: '50g', ar: '50 غ' }, price: 12 },
      { id: '250g', label: { fr: '250g', ar: '250 غ' }, price: 35 },
      { id: '500g', label: { fr: '500g', ar: '500 غ' }, price: 65 },
      { id: '1kg', label: { fr: '1 Kg', ar: '1 كيلو' }, price: 120 },
    ],
  },
  {
    id: 'amlou-dahab',
    universe: 'epicerie',
    category: 'terroir',
    name: { fr: 'Amlou Artisanal Dahab', ar: 'أملو دهب التقليدي' },
    subtitle: { fr: 'Amandes torréfiées, huile d’argan & miel pur', ar: 'لوز محمص، زيت أركان وعسل طبيعي' },
    description: {
      fr: 'Préparé dans la plus pure tradition marocaine avec des amandes grillées, de l’huile d’argan culinaire et du miel naturel. Également disponible en version Light.',
      ar: 'محضر وفق التقاليد المغربية الأصيلة باللوز المحمص وزيت الأركان الغذائي والعسل الطبيعي. متوفر أيضاً بنسخة لايت.',
    },
    image: '/images/amlou-dahab.jpg',
    badge: 'new',
    variants: [
      { id: 'amlou-250g', label: { fr: 'Amlou 250g', ar: 'أملو 250 غ' }, price: 75 },
      { id: 'amlou-light-250g', label: { fr: 'Amlou Light 250g', ar: 'أملو لايت 250 غ' }, price: 80 },
      { id: 'amlou-500g', label: { fr: 'Amlou 500g', ar: 'أملو 500 غ' }, price: 125 },
    ],
  },
  {
    id: 'huile-argan',
    universe: 'epicerie',
    category: 'terroir',
    name: { fr: 'Huile d’Argan Pure', ar: 'زيت الأركان الغذائي الأصيل' },
    subtitle: { fr: '100% Pure · Première pression · 250 ml', ar: 'نقي 100% · عصرة أولى · 250 مل' },
    description: {
      fr: 'Huile d’argan alimentaire marocaine de haute qualité aux délicates notes de noisette grillée. Flacon en verre ambré protecteur.',
      ar: 'زيت أركان غذائي مغربي عالي الجودة بنكهة البندق المحمص الراقية في قنينة زجاجية داكنة تحفظ جودته.',
    },
    image: '/images/huile-argan.jpg',
    badge: 'new',
    variants: [
      { id: '250ml', label: { fr: 'Flacon 250 ml', ar: 'قنينة 250 مل' }, price: 175 },
    ],
  },

  // =========================================================================
  // COFFEE SHOP — CLICK & COLLECT (PRÊT EN 10 MIN EN STORE)
  // =========================================================================
  {
    id: 'el-salvador-bar',
    universe: 'coffeeshop',
    category: 'el-salvador',
    name: { fr: 'Collection Bar El Salvador', ar: 'تشكيلة السلفادور المحضرة' },
    subtitle: { fr: '100% Arabica Bourbon préparé minute', ar: 'أرابيكا بوربون 100% محضر طازجاً' },
    description: {
      fr: 'Dégustez notre grand cru El Salvador extrait à la commande en espresso, latte velouté, cappuccino ou version glacée.',
      ar: 'استمتع بقهوة السلفادور الفاخرة المحضرة فور الطلب كإسبريسو أو لاتيه ناعم أو كابتشينو أو مثلجة.',
    },
    image: '/images/el-salvador.jpg',
    badge: 'bestseller',
    variants: [
      { id: 'esp', label: { fr: 'Espresso El Salvador', ar: 'إسبريسو السلفادور' }, price: 15 },
      { id: 'amer', label: { fr: 'Americano El Salvador', ar: 'أمريكانو السلفادور' }, price: 16 },
      { id: 'lait', label: { fr: 'Espresso au Lait', ar: 'إسبريسو بالحليب' }, price: 17 },
      { id: 'latte', label: { fr: 'Latte El Salvador', ar: 'لاتيه السلفادور' }, price: 20 },
      { id: 'capp', label: { fr: 'Cappuccino El Salvador', ar: 'كابتشينو السلفادور' }, price: 22 },
      { id: 'ice', label: { fr: 'Ice El Salvador', ar: 'آيس السلفادور' }, price: 24 },
      { id: 'icelatte', label: { fr: 'Ice Latte Salvador', ar: 'آيس لاتيه السلفادور' }, price: 30 },
    ],
  },
  {
    id: 'espresso-bar',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Gamme Espresso', ar: 'تشكيلة الإسبريسو' },
    subtitle: { fr: 'Spécial, Americano, Macchiato, Viennois, Double', ar: 'سبيسيال، أمريكانو، ماكياتو، فيينوا، دوبل' },
    description: {
      fr: 'Extraits à 9 bars avec une crème dorée dense. Choisissez votre recette préférée du Spécial classique au Moka Double au miel.',
      ar: 'إسبريسو محضر بإتقان برغوة ذهبية غنية. اختر وصفتك المفضلة من سبيسيال الكلاسيكي إلى موكا دوبل بالعسل.',
    },
    image: '/images/espresso-bar.jpg',
    variants: [
      { id: 'special', label: { fr: 'Espresso Spécial', ar: 'إسبريسو سبيسيال' }, price: 7 },
      { id: 'americano', label: { fr: 'Espresso Americano', ar: 'إسبريسو أمريكانو' }, price: 8 },
      { id: 'macchiato', label: { fr: 'Espresso Macchiato', ar: 'إسبريسو ماكياتو' }, price: 9 },
      { id: 'amer-miel', label: { fr: 'Americano au Miel', ar: 'أمريكانو بالعسل' }, price: 9 },
      { id: 'amer-moka', label: { fr: 'Americano Moka', ar: 'أمريكانو موكا' }, price: 10 },
      { id: 'viennois', label: { fr: 'Espresso Viennois', ar: 'إسبريسو فيينوا' }, price: 11 },
      { id: 'amer-arabica', label: { fr: 'Americano Arabica', ar: 'أمريكانو أرابيكا' }, price: 12 },
      { id: 'viennois-moka', label: { fr: 'Espresso Viennois Moka', ar: 'إسبريسو فيينوا موكا' }, price: 13 },
      { id: 'double', label: { fr: 'Espresso Double', ar: 'إسبريسو دوبل' }, price: 14 },
      { id: 'amer-arabica-cookie', label: { fr: 'Americano Arabica Sirop Cookie', ar: 'أمريكانو أرابيكا بسيرو كوكي' }, price: 15 },
      { id: 'moka-double', label: { fr: 'Espresso Moka Double', ar: 'إسبريسو موكا دوبل' }, price: 18 },
    ],
  },
  {
    id: 'arabica-bar',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Café Arabica', ar: 'قهوة أرابيكا' },
    subtitle: { fr: '100% Arabica · Pur, au lait, au miel ou aux sirops fins', ar: '100% أرابيكا · سادة، بالحليب، بالعسل أو بالسيرو' },
    description: {
      fr: 'La finesse et la richesse aromatique de notre café Arabica préparé minute, nature, au lait, au miel naturel ou parfumé aux sirops Caramel, Cookie, Noisette et Vanille.',
      ar: 'نعومة وعطر قهوة الأرابيكا المحضرة طازجة، سادة أو بالحليب أو بالعسل الطبيعي أو بنكهات الكراميل والكوكي والبندق والفانيليا.',
    },
    image: '/images/arabica-bar.jpg',
    variants: [
      { id: 'arabica', label: { fr: 'Café Arabica', ar: 'قهوة أرابيكا' }, price: 11 },
      { id: 'arabica-miel', label: { fr: 'Café Arabica avec Miel', ar: 'أرابيكا بالعسل' }, price: 12 },
      { id: 'arabica-lait', label: { fr: 'Café Arabica au Lait', ar: 'أرابيكا بالحليب' }, price: 13 },
      { id: 'arabica-caramel', label: { fr: 'Arabica Sirop Caramel', ar: 'أرابيكا سيرو كراميل' }, price: 14 },
      { id: 'arabica-cookie', label: { fr: 'Arabica Sirop Cookie', ar: 'أرابيكا سيرو كوكي' }, price: 14 },
      { id: 'arabica-noisette', label: { fr: 'Arabica Sirop Noisette', ar: 'أرابيكا سيرو بندق' }, price: 14 },
      { id: 'arabica-vanille', label: { fr: 'Arabica Sirop Vanille', ar: 'أرابيكا سيرو فانيليا' }, price: 14 },
    ],
  },
  {
    id: 'moka-bar',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Café Moka', ar: 'قهوة موكا' },
    subtitle: { fr: 'Rondeur aromatique · Pur, au lait, au miel ou aux sirops', ar: 'مذاق غني · سادة، بالحليب، بالعسل أو بالسيرو' },
    description: {
      fr: 'Un Moka intense et velouté préparé selon le savoir-faire Dahab, décliné pur, au miel naturel, au lait chaud ou aux sirops gourmands.',
      ar: 'قهوة موكا غنية ومخملية محضرة بإتقان، متوفرة سادة أو بالعسل الطبيعي أو بالحليب الدافئ أو بنكهات السيرو.',
    },
    image: '/images/moka-bar.jpg',
    variants: [
      { id: 'moka', label: { fr: 'Café Moka', ar: 'قهوة موكا' }, price: 9 },
      { id: 'moka-miel', label: { fr: 'Café Moka au Miel', ar: 'موكا بالعسل' }, price: 10 },
      { id: 'moka-lait', label: { fr: 'Café Moka au Lait', ar: 'موكا بالحليب' }, price: 11 },
      { id: 'moka-lait-miel', label: { fr: 'Café Moka au Lait avec Miel', ar: 'موكا بالحليب والعسل' }, price: 12 },
      { id: 'moka-sirop', label: { fr: 'Moka Sirop (Caramel/Cookies/Noisette/Vanille)', ar: 'موكا بنكهة السيرو' }, price: 12 },
      { id: 'moka-lait-sirop', label: { fr: 'Moka au Lait & Sirop', ar: 'موكا بالحليب والسيرو' }, price: 14 },
    ],
  },
  {
    id: 'cafe-au-lait-bar',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Café au Lait', ar: 'قهوة بالحليب' },
    subtitle: { fr: 'Douceur matinale · Classique, au miel ou aux sirops', ar: 'نعومة الصباح · كلاسيكي، بالعسل أو بالسيرو' },
    description: {
      fr: 'L’harmonie parfaite entre la force corsée de notre café et la douceur réconfortante du lait mousseux, nature, au miel ou aromatisé.',
      ar: 'تناغم مثالي بين قوة القهوة ونعومة الحليب الدافئ، متوفرة كلاسيكية أو بالعسل الطبيعي أو بنكهات الكراميل والكوكي والبندق والفانيليا.',
    },
    image: '/images/cafe-au-lait.jpg',
    variants: [
      { id: 'au-lait', label: { fr: 'Café au Lait', ar: 'قهوة بالحليب' }, price: 9 },
      { id: 'au-lait-miel', label: { fr: 'Café au Lait avec Miel', ar: 'قهوة بالحليب والعسل' }, price: 10 },
      { id: 'au-lait-caramel', label: { fr: 'Café au Lait Sirop Caramel', ar: 'قهوة بالحليب كراميل' }, price: 12 },
      { id: 'au-lait-cookies', label: { fr: 'Café au Lait Sirop Cookies', ar: 'قهوة بالحليب كوكي' }, price: 12 },
      { id: 'au-lait-noisette', label: { fr: 'Café au Lait Sirop Noisette', ar: 'قهوة بالحليب بندق' }, price: 12 },
      { id: 'au-lait-vanille', label: { fr: 'Café au Lait Sirop Vanille', ar: 'قهوة بالحليب فانيليا' }, price: 12 },
    ],
  },
  {
    id: 'cappuccino-bar',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Cappuccino Artisanal', ar: 'كابتشينو فاخر' },
    subtitle: { fr: 'Mousse de lait micro-veloutée', ar: 'رغوة حليب مخملية غنية' },
    description: {
      fr: 'Espresso intense coiffé d’une mousse de lait onctueuse, décliné en Arabica, Caramel, Cookie, Noisette, Vanille, Viennois ou Gourmand.',
      ar: 'إسبريسو غني مع رغوة حليب كريمية، متوفر بنكهات أرابيكا، كراميل، كوكي، بندق، فانيليا، فيينوا وغورمان.',
    },
    image: '/images/cappuccino-bar.jpg',
    badge: 'bestseller',
    variants: [
      { id: 'classique', label: { fr: 'Cappuccino Classique', ar: 'كابتشينو كلاسيكي' }, price: 16 },
      { id: 'arabica', label: { fr: 'Cappuccino Arabica', ar: 'كابتشينو أرابيكا' }, price: 18 },
      { id: 'caramel', label: { fr: 'Cappuccino Caramel', ar: 'كابتشينو كراميل' }, price: 18 },
      { id: 'cookie', label: { fr: 'Cappuccino Cookie', ar: 'كابتشينو كوكي' }, price: 18 },
      { id: 'noisette', label: { fr: 'Cappuccino Noisette', ar: 'كابتشينو بندق' }, price: 18 },
      { id: 'vanille', label: { fr: 'Cappuccino Vanille', ar: 'كابتشينو فانيليا' }, price: 18 },
      { id: 'viennois', label: { fr: 'Cappuccino Viennois', ar: 'كابتشينو فيينوا' }, price: 18 },
      { id: 'gourmand', label: { fr: 'Cappuccino Gourmand', ar: 'كابتشينو غورمان' }, price: 23 },
    ],
  },
  {
    id: 'latte-bar',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Latté Signature', ar: 'لاتيه دهب المميز' },
    subtitle: { fr: 'Latté Macchiato, Aromatisé, Viennois & Gourmand', ar: 'لاتيه ماكياتو، منكّه، فيينوا وغورمان' },
    description: {
      fr: 'Des couches délicates de lait chaud soyeux et d’espresso aromatique, sublimées par nos sirops gourmands.',
      ar: 'طبقات متناغمة من الحليب الدافئ المخملي والإسبريسو العطري مع أشهى النكهات.',
    },
    image: '/images/hot-drinks.jpg',
    variants: [
      { id: 'macchiato', label: { fr: 'Latté Macchiato', ar: 'لاتيه ماكياتو' }, price: 13 },
      { id: 'caramel', label: { fr: 'Latté Caramel', ar: 'لاتيه كراميل' }, price: 19 },
      { id: 'cookie', label: { fr: 'Latté Cookie', ar: 'لاتيه كوكي' }, price: 19 },
      { id: 'noisette', label: { fr: 'Latté Noisette', ar: 'لاتيه بندق' }, price: 19 },
      { id: 'vanille', label: { fr: 'Latté Vanille', ar: 'لاتيه فانيليا' }, price: 19 },
      { id: 'viennois', label: { fr: 'Latté Viennois', ar: 'لاتيه فيينوا' }, price: 21 },
      { id: 'gourmand', label: { fr: 'Latté Macchiato Gourmand', ar: 'لاتيه ماكياتو غورمان' }, price: 23 },
    ],
  },
  {
    id: 'chocolat-chaud',
    universe: 'coffeeshop',
    category: 'chauds',
    name: { fr: 'Chocolat Chaud & Dahab Spécial', ar: 'شوكولاتة ساخنة ودهب سبيسيال' },
    subtitle: { fr: 'Chocolat Italien onctueux, Viennois & Gourmand', ar: 'شوكولاتة إيطالية كثيفة، فيينوا وغورمان' },
    description: {
      fr: 'Un chocolat chaud riche et réconfortant, de la tasse classique au véritable Chocolat Chaud Italien ou au fameux Dahab Spécial.',
      ar: 'شوكولاتة ساخنة غنية وكريمية، من الحجم الصغير إلى الشوكولاتة الإيطالية الأصيلة ومشروب دهب سبيسيال.',
    },
    image: '/images/hot-chocolate.jpg',
    variants: [
      { id: 'petit', label: { fr: 'Chocolat Chaud Petit', ar: 'شوكولاتة ساخنة صغير' }, price: 8 },
      { id: 'moyen', label: { fr: 'Chocolat Chaud Moyen', ar: 'شوكولاتة ساخنة متوسط' }, price: 13 },
      { id: 'viennois-p', label: { fr: 'Chocolat Viennois Petit', ar: 'شوكولاتة فيينوا صغير' }, price: 13 },
      { id: 'dahab-p', label: { fr: 'Dahab Spécial Petit', ar: 'دهب سبيسيال صغير' }, price: 15 },
      { id: 'italien', label: { fr: 'Chocolat Chaud Italien', ar: 'شوكولاتة ساخنة إيطالية' }, price: 17 },
      { id: 'grand', label: { fr: 'Chocolat Chaud Grand', ar: 'شوكولاتة ساخنة كبير' }, price: 19 },
      { id: 'viennois-g', label: { fr: 'Chocolat Viennois Grand', ar: 'شوكولاتة فيينوا كبير' }, price: 21 },
      { id: 'gourmand-g', label: { fr: 'Chocolat Gourmand Grand', ar: 'شوكولاتة غورمان كبير' }, price: 25 },
      { id: 'dahab-g', label: { fr: 'Dahab Spécial Grand', ar: 'دهب سبيسيال كبير' }, price: 27 },
    ],
  },
  {
    id: 'famille-chai',
    universe: 'coffeeshop',
    category: 'chai-the',
    name: { fr: 'Famille Chaï Épicé & Vanille', ar: 'تشكيلة التشاي بالتوابل والفانيليا' },
    subtitle: { fr: 'Cannelle, Gingembre, Cardamome, Clou de Girofle, Thé Noir', ar: 'قرفة، زنجبيل، هيل، قرنفل، شاي أسود وحليب' },
    description: {
      fr: 'Notre recette signature d’épices infusées avec du thé noir et du lait onctueux, servie chaude, avec un shot d’Espresso Arabica, glacée ou frappée.',
      ar: 'وصفتنا المميزة من التوابل العطرية والشاي الأسود والحليب المخملي، تُقدم ساخنة أو مع إسبريسو أرابيكا أو مثلجة أو فرابيه.',
    },
    image: '/images/chai-tea.jpg',
    badge: 'bestseller',
    variants: [
      { id: 'vanilla-chai', label: { fr: 'Vanilla Chai', ar: 'فانيليا تشاي' }, price: 25 },
      { id: 'spiced-chai', label: { fr: 'Spiced Chai (moins sucré)', ar: 'سبايسد تشاي (أقل سكراً)' }, price: 27 },
      { id: 'vanilla-latte', label: { fr: 'Vanilla Chai Latté (+ Espresso)', ar: 'فانيليا تشاي لاتيه (+ إسبريسو)' }, price: 27 },
      { id: 'spiced-latte', label: { fr: 'Spiced Chai Latté', ar: 'سبايسد تشاي لاتيه' }, price: 29 },
      { id: 'ice-vanilla', label: { fr: 'Ice Vanilla Chai', ar: 'آيس فانيليا تشاي' }, price: 32 },
      { id: 'frappe-vanilla', label: { fr: 'Vanilla Chai Frappé', ar: 'فانيليا تشاي فرابيه' }, price: 33 },
      { id: 'ice-spiced', label: { fr: 'Ice Spiced Chai Latté', ar: 'آيس سبايسد تشاي لاتيه' }, price: 34 },
      { id: 'frappe-spiced', label: { fr: 'Spiced Chai Frappé', ar: 'سبايسد تشاي فرابيه' }, price: 35 },
    ],
  },
  {
    id: 'thes-infusions',
    universe: 'coffeeshop',
    category: 'chai-the',
    name: { fr: 'Thés & Infusions', ar: 'الشاي والأعشاب الطبيعية' },
    subtitle: { fr: 'Thé Noir, Verbena, Manzanilla, Miel naturel', ar: 'شاي أسود، لويزة، بابونج، عسل طبيعي' },
    description: {
      fr: 'Des infusions chaudes et apaisantes préparées à la minute, nature ou adoucies au miel naturel Dahab.',
      ar: 'مشروبات دافئة ومهدئة من الشاي والأعشاب الطبيعية، سادة أو محلاة بعسل دهب الطبيعي.',
    },
    image: '/images/the-bar.jpg',
    variants: [
      { id: 'the-noir', label: { fr: 'Thé Noir', ar: 'شاي أسود' }, price: 7 },
      { id: 'verbena', label: { fr: 'Verbena (L’wiza)', ar: 'لويزة' }, price: 7 },
      { id: 'manzanilla', label: { fr: 'Manzanilla', ar: 'بابونج (مانزانيلا)' }, price: 7 },
      { id: 'the-miel', label: { fr: 'Thé Noir au Miel', ar: 'شاي أسود بالعسل' }, price: 8 },
      { id: 'the-americain', label: { fr: 'Thé Américain', ar: 'شاي أمريكي' }, price: 9 },
    ],
  },
  {
    id: 'frappes-bar',
    universe: 'coffeeshop',
    category: 'glaces',
    name: { fr: 'Frappés Signatures', ar: 'فرابيه دهب المميز' },
    subtitle: { fr: 'Frappé Dahab (Banane, Dattes, Cannelle), Moka Oreo, Caramel', ar: 'فرابيه دهب (موز، تمر، قرفة)، موكا أوريو، كراميل' },
    description: {
      fr: 'Mixés sur glace pilée pour une texture ultra-crémeuse et rafraîchissante. Ne manquez pas notre Frappé Dahab aux dattes et notre Moka Oreo.',
      ar: 'مشروبات مثلجة بقوام كريمي منعش، جرب فرابيه دهب بالموز والتمر والقرفة أو فرابيه موكا أوريو الغني.',
    },
    image: '/images/frappe-bar.jpg',
    badge: 'bestseller',
    variants: [
      { id: 'cafe', label: { fr: 'Café Frappé', ar: 'كافيه فرابيه' }, price: 20 },
      { id: 'chocolat', label: { fr: 'Chocolat Frappé', ar: 'شوكولاتة فرابيه' }, price: 24 },
      { id: 'fraise', label: { fr: 'Frappé Fraise', ar: 'فرابيه فراولة' }, price: 24 },
      { id: 'mangue', label: { fr: 'Frappé Mangue', ar: 'فرابيه مانجو' }, price: 24 },
      { id: 'caramel', label: { fr: 'Caramel Frappé', ar: 'كراميل فرابيه' }, price: 26 },
      { id: 'moka', label: { fr: 'Frappé Moka', ar: 'فرابيه موكا' }, price: 26 },
      { id: 'caramel-latte', label: { fr: 'Caramel Latté Frappé', ar: 'كراميل لاتيه فرابيه' }, price: 28 },
      { id: 'moka-oreo', label: { fr: 'Frappé Moka Oreo', ar: 'فرابيه موكا أوريو' }, price: 29 },
      { id: 'dahab', label: { fr: 'Frappé Dahab (Banane, Dattes, Cannelle)', ar: 'فرابيه دهب (موز، تمر، قرفة)' }, price: 30 },
    ],
  },
  {
    id: 'ice-bar',
    universe: 'coffeeshop',
    category: 'glaces',
    name: { fr: 'Collection Ice Coffee', ar: 'تشكيلة القهوة المثلجة' },
    subtitle: { fr: 'Ice Coffee, Ice Caramel Latte, Ice Arabica, Ice Tea', ar: 'آيس كوفي، آيس كراميل لاتيه، آيس أرابيكا، آيس تي' },
    description: {
      fr: 'La fraîcheur pure de nos espressos versés sur glaçons cristallins, avec ou sans lait frais et caramel onctueux.',
      ar: 'انتعاش الإسبريسو الطازج فوق مكعبات الثلج مع الحليب البارد أو الكراميل الناعم.',
    },
    image: '/images/cold-drinks.jpg',
    variants: [
      { id: 'ice-tea', label: { fr: 'Ice Tea', ar: 'آيس تي' }, price: 14 },
      { id: 'ice-coffee', label: { fr: 'Ice Coffee', ar: 'آيس كوفي' }, price: 16 },
      { id: 'ice-caramel', label: { fr: 'Ice Caramel Latte', ar: 'آيس كراميل لاتيه' }, price: 18 },
      { id: 'ice-moka', label: { fr: 'Ice Moka', ar: 'آيس موكا' }, price: 18 },
      { id: 'ice-mocha', label: { fr: 'Ice Mocha', ar: 'آيس موكا شوكولاتة' }, price: 20 },
      { id: 'ice-arabica', label: { fr: 'Ice Arabica', ar: 'آيس أرابيكا' }, price: 20 },
    ],
  },
  {
    id: 'cocktails-detox',
    universe: 'coffeeshop',
    category: 'cocktails',
    name: { fr: 'Cocktails & Detox Dahab', ar: 'كوكتيلات وديتوكس دهب' },
    subtitle: { fr: 'Virgin Mojito, Tonic Espresso, Piña Colada, Detox Ananas-Kiwi-Miel', ar: 'فيرجن موهيتو، تونيك إسبريسو، بينيا كولادا، ديتوكس طبيعي' },
    description: {
      fr: 'Créations pétillantes aux agrumes et menthe fraîche, ainsi que notre Detox Dahab 100% naturel à l’ananas, kiwi et miel pur.',
      ar: 'مشروبات فوارة ومنعشة بالنعناع والليمون، إضافة إلى ديتوكس دهب الطبيعي 100% بالأناناس والكيوي والعسل.',
    },
    image: '/images/mojito-detox.jpg',
    badge: 'natural',
    variants: [
      { id: 'soda', label: { fr: 'Soda Italien Aromatisé', ar: 'صودا إيطالية منكّهة' }, price: 16 },
      { id: 'virgin-mojito', label: { fr: 'Virgin Mojito (Citron, Menthe, Soda)', ar: 'فيرجن موهيتو (ليمون، نعناع، صودا)' }, price: 17 },
      { id: 'tonic-esp', label: { fr: 'Tonic Espresso', ar: 'تونيك إسبريسو' }, price: 18 },
      { id: 'fresh-dahab', label: { fr: 'Fresh Dahab', ar: 'فريش دهب' }, price: 19 },
      { id: 'mojito-peche', label: { fr: 'Mojito Pêche', ar: 'موهيتو خوخ' }, price: 22 },
      { id: 'mojito-fraise', label: { fr: 'Mojito Fraise', ar: 'موهيتو فراولة' }, price: 22 },
      { id: 'pina-colada', label: { fr: 'Piña Colada', ar: 'بينيا كولادا' }, price: 27 },
      { id: 'detox-dahab', label: { fr: 'Detox Dahab (Ananas, Kiwi, Miel)', ar: 'ديتوكس دهب (أناناس، كيوي، عسل)' }, price: 35 },
    ],
  },
  {
    id: 'nouveautes-fizz',
    universe: 'coffeeshop',
    category: 'cocktails',
    name: { fr: 'Éditions Fraîcheur & Smoothies', ar: 'إصدارات الصيف الفوارة والسموذي' },
    subtitle: { fr: 'Golden Fizz, Sunrise Tropical, Red Berry, Solero & Stracciatella', ar: 'جولدن فيز، تروبيكال فيز، ريد بيري، سوليرو وستراتشياتيلا' },
    description: {
      fr: 'Nos toutes dernières créations fruitées, pétillantes et gourmandes préparées à base de purées de fruits exotiques et de baies rouges.',
      ar: 'أحدث إبداعاتنا الفاكهية الفوارة والسموذي الكريمي المحضر بالفواكه الاستوائية والتوت الأحمر.',
    },
    image: '/images/fizz-bar.jpg',
    badge: 'new',
    variants: [
      { id: 'golden-fizz', label: { fr: 'Golden Fizz', ar: 'جولدن فيز' }, price: 28 },
      { id: 'sunrise-fizz', label: { fr: 'Sunrise Tropical Fizz', ar: 'صنرايز تروبيكال فيز' }, price: 28 },
      { id: 'red-berry', label: { fr: 'Red Berry Splash', ar: 'ريد بيري سبلاش' }, price: 28 },
      { id: 'solero', label: { fr: 'Solero Choco Smoothie', ar: 'سوليرو شوكو سموذي' }, price: 35 },
      { id: 'stracciatella', label: { fr: 'Strawberry Crunch Stracciatella', ar: 'ستروبيري كرانش ستراتشياتيلا' }, price: 35 },
    ],
  },
  {
    id: 'patisserie-miel',
    universe: 'coffeeshop',
    category: 'patisserie',
    name: { fr: 'Pâtisserie Artisanale au Miel', ar: 'حلويات فاخرة بالعسل الطبيعي' },
    subtitle: { fr: 'Sans sucre ajouté · Sans colorant · Sans conservateur', ar: 'بدون سكر مضاف · بدون ملونات · بالعسل الطبيعي' },
    description: {
      fr: 'Des douceurs préparées chaque matin avec du miel naturel pur : Cookie chocolat spécial, Macaron amande & miel, Brownie double chocolat, Tartes au citron et aux noix.',
      ar: 'حلويات يومية طازجة محلاة بالعسل الطبيعي فقط: كوكي الشوكولاتة، ماكارون اللوز والعسل، براوني دبل شوكولاتة، تارت الليمون وتارت الجوز والعسل.',
    },
    image: '/images/pastries.jpg',
    badge: 'natural',
    noAddedSugar: true,
    variants: [
      { id: 'cookie', label: { fr: 'Cookie Dahab (Chocolat Spécial)', ar: 'كوكي دهب (شوكولاتة خاصة)' }, price: 8 },
      { id: 'macaron', label: { fr: 'Macaron Dahab (Amande & Miel)', ar: 'ماكارون دهب (لوز وعسل طبيعي)' }, price: 9 },
      { id: 'brownie', label: { fr: 'Brownie Double Chocolat & Noix', ar: 'براوني دبل شوكولاتة وجوز' }, price: 12 },
      { id: 'popcake', label: { fr: 'Pop Cake Dahab (Double Chocolat)', ar: 'بوب كيك دهب (دبل شوكولاتة)' }, price: 12 },
      { id: 'tarte-citron', label: { fr: 'Tarte au Citron', ar: 'تارت الليمون' }, price: 15 },
      { id: 'tarte-noix', label: { fr: 'Tarte aux Noix et Miel Naturel', ar: 'تارت الجوز والعسل الطبيعي' }, price: 17 },
    ],
  },
];

export function getMinPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}

export function formatMAD(price: number): string {
  return Number.isInteger(price) ? `${price}` : price.toFixed(2).replace('.', ',');
}
