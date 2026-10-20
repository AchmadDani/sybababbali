export interface PopularTourItem {
  id: string;
  titleEn: string;
  titleAr: string;
  categoryEn: string;
  categoryAr: string;
  priceSar: number;
  durationEn: string;
  durationAr: string;
  capacityEn: string;
  capacityAr: string;
  image: string;
  anchorHref: string;
}

export const POPULAR_TOURS: PopularTourItem[] = [
  {
    id: "tour-avanza",
    titleEn: "New Avanza Scenic Explorer",
    titleAr: "تويوتا أفانزا - جولة استكشاف بالي",
    categoryEn: "Family Private Rental",
    categoryAr: "سيارة عائلية خاصة",
    priceSar: 150,
    durationEn: "8–10 Hours",
    durationAr: "8–10 ساعات",
    capacityEn: "6 Passengers",
    capacityAr: "6 ركاب",
    image: "/images/cars/innova.jpg",
    anchorHref: "#cars",
  },
  {
    id: "tour-innova",
    titleEn: "Innova Reborn Comfort Tour",
    titleAr: "تويوتا إنوفا ريبورن المريحة",
    categoryEn: "Comfort Island Cruise",
    categoryAr: "راحة وفخامة عائلية",
    priceSar: 215,
    durationEn: "8–10 Hours",
    durationAr: "8–10 ساعات",
    capacityEn: "6 Passengers",
    capacityAr: "6 رkاب",
    image: "/images/cars/innova.jpg",
    anchorHref: "#cars",
  },
  {
    id: "tour-rafting",
    titleEn: "BMW Ayung Rafting & Flying Fox",
    titleAr: "تجديف نهر أيونج وفلاينج فوكس",
    categoryEn: "River Adventure",
    categoryAr: "مغامرة نهرية",
    priceSar: 150,
    durationEn: "2 Hours Private Boat",
    durationAr: "ساعتان - قارب خاص",
    capacityEn: "Min. 2 Persons",
    capacityAr: "شخصين كحد أدنى",
    image: "/images/activities/rafting.jpg",
    anchorHref: "#activities",
  },
  {
    id: "tour-atv",
    titleEn: "Kuber Jungle & Waterfall ATV",
    titleAr: "مغامرة كوبر ATV عبر الكهوف والشلالات",
    categoryEn: "Offroad Quad Bike",
    categoryAr: "دراجات الدفع الرباعي",
    priceSar: 200,
    durationEn: "1.5 Hours Track",
    durationAr: "مسار 1.5 ساعة",
    capacityEn: "Single / Tandem",
    capacityAr: "فردي / ثنائي",
    image: "/images/activities/atv.jpg",
    anchorHref: "#activities",
  },
  {
    id: "tour-alphard",
    titleEn: "Toyota Alphard VIP Elegance",
    titleAr: "تويوتا ألفارد الفاخرة VIP",
    categoryEn: "Luxury VIP Chauffeur",
    categoryAr: "تنقل فاخر لرجال الأعمال",
    priceSar: 700,
    durationEn: "8–10 Hours",
    durationAr: "8–10 ساعات",
    capacityEn: "5 Passengers",
    capacityAr: "5 ركاب",
    image: "/images/cars/alphard.jpg",
    anchorHref: "#cars",
  },
];
