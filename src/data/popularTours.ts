export interface PopularTourItem {
  id: string;
  titleEn: string;
  titleAr: string;
  titleId: string;
  categoryEn: string;
  categoryAr: string;
  categoryId: string;
  priceSar?: number;
  priceIdr?: number;
  badgeEn?: string;
  badgeAr?: string;
  badgeId?: string;
  durationEn: string;
  durationAr: string;
  durationId: string;
  capacityEn: string;
  capacityAr: string;
  capacityId: string;
  image: string;
  anchorHref: string;
}

export const POPULAR_TOURS: PopularTourItem[] = [
  {
    id: "showcase-cars",
    titleEn: "Private Car Rental",
    titleAr: "تأجير سيارات خاصة بسائق",
    titleId: "Sewa Mobil Privat + Supir",
    categoryEn: "Chauffeur & Fuel Included",
    categoryAr: "شامل السائق والوقود",
    categoryId: "Termasuk Supir & BBM",
    priceSar: 150,
    priceIdr: 600000,
    durationEn: "8–10 Hours",
    durationAr: "8–10 ساعات",
    durationId: "8–10 Jam",
    capacityEn: "7 Models · 5–15 Seats",
    capacityAr: "7 موديلات · 5–15 راكباً",
    capacityId: "7 Model · 5–15 Penumpang",
    image: "/images/cars/new-alphard/front.jpg",
    anchorHref: "#cars",
  },
  {
    id: "showcase-rafting",
    titleEn: "BMW Rafting & Flying Fox",
    titleAr: "تجديف النهر وفلاينج فوكس",
    titleId: "BMW Rafting & Flying Fox",
    categoryEn: "River & Valley Adventure",
    categoryAr: "مغامرة نهرية وجبلية",
    categoryId: "Petualangan Sungai & Lembah",
    priceSar: 65,
    priceIdr: 250000,
    durationEn: "2 Hours Private Boat",
    durationAr: "ساعتان - قارب خاص",
    durationId: "2 Jam Private Boat",
    capacityEn: "Meal & Gear Included",
    capacityAr: "شامل الوجبة والمعدات",
    capacityId: "Termasuk Makan & Peralatan",
    image: "/images/activities/rafting.webp",
    anchorHref: "#rafting",
  },
  {
    id: "showcase-atv",
    titleEn: "Kuber ATV Adventure",
    titleAr: "مغامرة دبابات Kuber ATV",
    titleId: "Kuber ATV Adventure",
    categoryEn: "Jungle & Rice Terrace Trails",
    categoryAr: "مسارات الغابات والطبيعة",
    categoryId: "Jalur Hutan & Persawahan",
    priceSar: 175,
    priceIdr: 700000,
    durationEn: "1 – 1.5 Hours",
    durationAr: "1 إلى 1.5 ساعة",
    durationId: "1 – 1,5 Jam",
    capacityEn: "Single / Tandem",
    capacityAr: "فردي / ثنائي",
    capacityId: "Single / Tandem",
    image: "/images/activities/atv.webp",
    anchorHref: "#atv",
  },
  {
    id: "showcase-watersport",
    titleEn: "Tanjung Benoa Water Sports",
    titleAr: "الرياضات المائية تانجونج بينوا",
    titleId: "Water Sports Tanjung Benoa",
    categoryEn: "10 Activity Combo Packages",
    categoryAr: "10 باقات ألعاب بحرية",
    categoryId: "10 Paket Kombinasi",
    priceSar: 138,
    priceIdr: 550000,
    durationEn: "2 – 3 Rides / Package",
    durationAr: "2 إلى 3 أنشطة للباقة",
    durationId: "2 – 3 Permainan / Paket",
    capacityEn: "Jet Ski · Parasailing",
    capacityAr: "جيت سكي · باراسيلنج",
    capacityId: "Jet Ski · Parasailing",
    image: "/images/activities/watersport-jetski.webp",
    anchorHref: "#watersport",
  },
  {
    id: "showcase-routes",
    titleEn: "Bali Tour Routes by Region",
    titleAr: "مسارات جولات بالي حسب المنطقة",
    titleId: "Rute Tour Bali per Wilayah",
    categoryEn: "Curated Day Itineraries",
    categoryAr: "برامج يومية مختارة",
    categoryId: "Rekomendasi Rute Harian",
    badgeEn: "5 Bali Regions",
    badgeAr: "5 مناطق في بالي",
    badgeId: "5 Wilayah Bali",
    durationEn: "Max 5 Stops / Day",
    durationAr: "حتى 5 وجهات يومياً",
    durationId: "Maks. 5 Tempat / Hari",
    capacityEn: "Bedugul · Ubud · Kintamani",
    capacityAr: "بيدوغول · أوبود · كينتاماني",
    capacityId: "Bedugul · Ubud · Kintamani",
    image: "/images/places/kintamani.jpg",
    anchorHref: "#tours",
  },
];
