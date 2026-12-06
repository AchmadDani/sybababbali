export interface PopularTourItem {
  id: string;
  titleEn: string;
  titleAr: string;
  categoryEn: string;
  categoryAr: string;
  priceSar?: number;
  badgeEn?: string;
  badgeAr?: string;
  durationEn: string;
  durationAr: string;
  capacityEn: string;
  capacityAr: string;
  image: string;
  anchorHref: string;
}

export const POPULAR_TOURS: PopularTourItem[] = [
  {
    id: "showcase-cars",
    titleEn: "Private Car Rental",
    titleAr: "تأجير سيارات خاصة بسائق",
    categoryEn: "Chauffeur & Fuel Included",
    categoryAr: "شامل السائق والوقود",
    priceSar: 150,
    durationEn: "8–10 Hours",
    durationAr: "8–10 ساعات",
    capacityEn: "7 Models · 5–15 Seats",
    capacityAr: "7 موديلات · 5–15 راكباً",
    image: "/images/cars/new-alphard/front.jpg",
    anchorHref: "#cars",
  },
  {
    id: "showcase-rafting",
    titleEn: "BMW Rafting & Flying Fox",
    titleAr: "تجديف النهر وفلاينج فوكس",
    categoryEn: "River & Valley Adventure",
    categoryAr: "مغامرة نهرية وجبلية",
    priceSar: 65,
    durationEn: "2 Hours Private Boat",
    durationAr: "ساعتان - قارب خاص",
    capacityEn: "Meal & Gear Included",
    capacityAr: "شامل الوجبة والمعدات",
    image: "/images/activities/rafting.webp",
    anchorHref: "#rafting",
  },
  {
    id: "showcase-atv",
    titleEn: "Kuber ATV Adventure",
    titleAr: "مغامرة دبابات Kuber ATV",
    categoryEn: "Jungle & Rice Terrace Trails",
    categoryAr: "مسارات الغابات والطبيعة",
    priceSar: 175,
    durationEn: "1 – 1.5 Hours",
    durationAr: "1 إلى 1.5 ساعة",
    capacityEn: "Single / Tandem",
    capacityAr: "فردي / ثنائي",
    image: "/images/activities/atv.webp",
    anchorHref: "#atv",
  },
  {
    id: "showcase-watersport",
    titleEn: "Tanjung Benoa Water Sports",
    titleAr: "الرياضات المائية تانجونج بينوا",
    categoryEn: "10 Activity Combo Packages",
    categoryAr: "10 باقات ألعاب بحرية",
    priceSar: 138,
    durationEn: "2 – 3 Rides / Package",
    durationAr: "2 إلى 3 أنشطة للباقة",
    capacityEn: "Jet Ski · Parasailing",
    capacityAr: "جيت سكي · باراسيلنج",
    image: "/images/activities/watersport-jetski.webp",
    anchorHref: "#watersport",
  },
  {
    id: "showcase-routes",
    titleEn: "Bali Tour Routes by Region",
    titleAr: "مسارات جولات بالي حسب المنطقة",
    categoryEn: "Curated Day Itineraries",
    categoryAr: "برامج يومية مختارة",
    badgeEn: "5 Bali Regions",
    badgeAr: "5 مناطق في بالي",
    durationEn: "Max 5 Stops / Day",
    durationAr: "حتى 5 وجهات يومياً",
    capacityEn: "Bedugul · Ubud · Kintamani",
    capacityAr: "بيدوغول · أوبود · كينتاماني",
    image: "/images/places/kintamani.jpg",
    anchorHref: "#tours",
  },
];
