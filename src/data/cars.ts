export interface CarItem {
  id: string;
  name: string;
  nameAr: string;
  category: "family" | "van" | "premium";
  capacity: number;
  priceSar: number;
  image: string;
  gallery?: string[];
  video?: string;
  descriptionEn: string;
  descriptionAr: string;
  featured?: boolean;
}

export const CARS_DATA: CarItem[] = [
  {
    id: "new-avanza",
    name: "New Avanza",
    nameAr: "تويوتا أفانزا الجديدة",
    category: "family",
    capacity: 6,
    priceSar: 150,
    image: "/images/cars/new-avanza.webp",
    gallery: [
      "/images/cars/new-avanza.webp",
      "/images/cars/details/new-avanza-1.webp",
      "/images/cars/details/new-avanza-2.webp",
      "/images/cars/details/new-avanza-3.webp",
      "/images/cars/details/new-avanza-4.webp",
    ],
    descriptionEn:
      "Agile and dependable compact MPV, ideal for small families exploring Bali's scenic destinations with dedicated chauffeur.",
    descriptionAr:
      "سيارة عائلية مدمجة ورشيقة، مثالية للعائلات الصغيرة للتنقل بين وجهات بالي السياحية بكل راحة وسلاسة مع سائق خاص.",
  },
  {
    id: "innova-reborn",
    name: "Innova Reborn",
    nameAr: "تويوتا إنوفا ريبورن",
    category: "family",
    capacity: 6,
    priceSar: 215,
    image: "/images/cars/innova-reborn.webp",
    gallery: [
      "/images/cars/innova-reborn.webp",
      "/images/cars/details/innova-reborn-1.webp",
      "/images/cars/details/innova-reborn-2.webp",
    ],
    descriptionEn:
      "Bali's most favored executive MPV offering superior suspension, spacious seating, and quiet cabin comfort.",
    descriptionAr:
      "الخيار الأكثر طلباً وراحة للرحلات العائلية في بالي، توفر مقصورة فسيحة وهادئة وتكييفاً ممتازاً لرحلات طويلة.",
    featured: true,
  },
  {
    id: "hiace-commuter",
    name: "Hiace Commuter",
    nameAr: "تويوتا هايس كوميوتر",
    category: "van",
    capacity: 15,
    priceSar: 325,
    image: "/images/cars/hiace-commuter.webp",
    descriptionEn:
      "Spacious 15-passenger touring van engineered for group excursions, corporate delegations, and abundant luggage capacity.",
    descriptionAr:
      "حافلة سياحية فسيحة تتسع لـ 15 راكباً، مخصصة للمجموعات الكبيرة والرحلات العائلية المشتركة مع سعة أمتعة وافرة.",
  },
  {
    id: "hiace-premio",
    name: "Hiace Premio",
    nameAr: "تويوتا هايس بريميو",
    category: "van",
    capacity: 15,
    priceSar: 400,
    image: "/images/cars/hiace-premio.webp",
    gallery: [
      "/images/cars/hiace-premio.webp",
      "/images/cars/hiace-premio-side.webp",
      "/images/cars/details/hiace-premio-1.webp",
      "/images/cars/details/hiace-premio-2.webp",
      "/images/cars/details/hiace-premio-3.webp",
      "/images/cars/details/hiace-premio-4.webp",
      "/images/cars/details/hiace-premio-5.webp",
    ],
    descriptionEn:
      "Next-generation modern touring van with wide panoramic view, refined ride quality, and maximum legroom.",
    descriptionAr:
      "طراز متطور بتصميم أوروبي راقٍ، نوافذ بانورامية واسعة، ومقاعد مريحة توفر تجربة تنقل استثنائية للمجموعات.",
  },
  {
    id: "hiace-premio-luxury",
    name: "Hiace Premio Luxury",
    nameAr: "تويوتا هايس بريميو الفاخرة",
    category: "premium",
    capacity: 8,
    priceSar: 650,
    image: "/images/cars/hiace-premio-luxury.webp",
    gallery: [
      "/images/cars/hiace-premio-luxury.webp",
      "/images/cars/hiace-premio-luxury/cabin-side.jpg",
      "/images/cars/hiace-premio-luxury/cabin-full.jpg",
      "/images/cars/hiace-premio-luxury/cabin-tv.jpg",
    ],
    video: "/images/cars/hiace-premio-luxury/cabin-tour.mp4",
    descriptionEn:
      "Exclusive VIP cabin with plush captain seats, ambient illumination, and bespoke executive hospitality.",
    descriptionAr:
      "مقصورة كبار الشخصيات الفاخرة بمقاعد كابتن ملكية مريحة وأجواء تنفيذية مميزة للرحلات الخاصة والاستجمام الراقي.",
  },
  {
    id: "alphard-transformer",
    name: "Alphard Transformer",
    nameAr: "تويوتا ألفارد ترانسفورمر",
    category: "premium",
    capacity: 5,
    priceSar: 700,
    image: "/images/cars/alphard-transformer.webp",
    gallery: [
      "/images/cars/alphard-transformer.webp",
      "/images/cars/details/alphard-transformer-1.webp",
      "/images/cars/details/alphard-transformer-2.webp",
    ],
    descriptionEn:
      "First-class VIP luxury travel featuring power Ottoman reclining seats, privacy blinds, and prestige road presence.",
    descriptionAr:
      "فخامة الدرجة الأولى بمقاعد أوتومان كهربائية وستائر خصوصية ونظام تعليق ناعم للغاية لتجربة سفر ملكية في بالي.",
  },
  {
    id: "new-alphard",
    name: "New Alphard",
    nameAr: "تويوتا ألفارد الجديدة كلياً",
    category: "premium",
    capacity: 5,
    priceSar: 900,
    image: "/images/cars/new-alphard.webp",
    gallery: [
      "/images/cars/new-alphard.webp",
      "/images/cars/new-alphard/front.jpg",
      "/images/cars/new-alphard/cabin-side.jpg",
      "/images/cars/new-alphard/cabin-interior.jpg",
      "/images/cars/new-alphard/trunk.jpg",
    ],
    descriptionEn:
      "The pinnacle of Japanese VIP luxury with cutting-edge comfort, whisper-quiet cabin, and supreme travel prestige.",
    descriptionAr:
      "قمة الفخامة والرفاهية المطلقة، مقصورة فائقة الهدوء وأرقى معايير الراحة الحديثة لضيوفنا من كبار الشخصيات.",
    featured: true,
  },
];
