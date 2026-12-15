export interface TierPrice {
  labelKey: string;
  priceSar: number;
  priceIdr: number;
}

export interface ActivityItem {
  id: string;
  titleKey: string;
  category: "rafting" | "atv" | "watersport";
  image: string;
  gallery?: string[];
  includesKeys: string[];
  pricing: TierPrice[];
}

export const ACTIVITIES_DATA: ActivityItem[] = [
  {
    id: "bmw-rafting",
    titleKey: "activity_rafting_title",
    category: "rafting",
    image: "/images/activities/rafting.webp",
    includesKeys: [
      "inc_private_boat",
      "inc_2_hours",
      "inc_meal_drink",
      "inc_towel",
    ],
    pricing: [
      { labelKey: "tier_min_2", priceSar: 150, priceIdr: 600000 },
      { labelKey: "tier_group_3_6", priceSar: 125, priceIdr: 500000 },
    ],
  },
  {
    id: "bmw-flying-fox",
    titleKey: "activity_flying_fox_title",
    category: "rafting",
    image: "/images/activities/flying-fox.webp",
    includesKeys: ["inc_safety_gear", "inc_instructor"],
    pricing: [{ labelKey: "tier_per_person", priceSar: 65, priceIdr: 250000 }],
  },
  {
    id: "atv-single-1-5",
    titleKey: "activity_atv_single_15_title",
    category: "atv",
    image: "/images/activities/atv.webp",
    gallery: [
      "/images/activities/atv.webp",
      "/images/activities/atv-trail.webp",
    ],
    includesKeys: ["inc_single_bike", "inc_meal_drink", "inc_boots"],
    pricing: [
      { labelKey: "tier_min_2", priceSar: 200, priceIdr: 800000 },
      { labelKey: "tier_group_3_6", priceSar: 188, priceIdr: 750000 },
    ],
  },
  {
    id: "atv-single-1",
    titleKey: "activity_atv_single_1_title",
    category: "atv",
    image: "/images/activities/atv.webp",
    gallery: [
      "/images/activities/atv.webp",
      "/images/activities/atv-trail.webp",
    ],
    includesKeys: ["inc_single_bike", "inc_meal_drink", "inc_boots"],
    pricing: [
      { labelKey: "tier_min_2", priceSar: 188, priceIdr: 750000 },
      { labelKey: "tier_group_3_6", priceSar: 175, priceIdr: 700000 },
    ],
  },
  {
    id: "atv-tandem-1-5",
    titleKey: "activity_atv_tandem_15_title",
    category: "atv",
    image: "/images/activities/atv.webp",
    gallery: [
      "/images/activities/atv.webp",
      "/images/activities/atv-trail.webp",
    ],
    includesKeys: ["inc_tandem_bike", "inc_meal_drink", "inc_boots"],
    pricing: [
      { labelKey: "tier_min_2", priceSar: 250, priceIdr: 1000000 },
      { labelKey: "tier_tandem_group_raw", priceSar: 225, priceIdr: 900000 },
    ],
  },
  {
    id: "atv-tandem-1",
    titleKey: "activity_atv_tandem_1_title",
    category: "atv",
    image: "/images/activities/atv.webp",
    gallery: [
      "/images/activities/atv.webp",
      "/images/activities/atv-trail.webp",
    ],
    includesKeys: ["inc_tandem_bike", "inc_meal_drink", "inc_boots"],
    pricing: [
      { labelKey: "tier_min_2", priceSar: 225, priceIdr: 900000 },
      { labelKey: "tier_tandem_group_raw", priceSar: 213, priceIdr: 850000 },
    ],
  },
];

export interface WatersportPackage {
  id: string;
  packageLetter: string;
  activitiesAr: string;
  activitiesEn: string;
  activitiesId: string;
  priceSar: number;
  priceIdr: number;
}

export const WATERSPORT_PACKAGES: WatersportPackage[] = [
  {
    id: "ws-pkg-a",
    packageLetter: "A",
    activitiesAr: "قارب الموز (Banana Boat) + باراسيلنج مغامرة (Parasailing)",
    activitiesEn: "Banana Boat + Parasailing Adventure",
    activitiesId: "Banana Boat + Parasailing Adventure",
    priceSar: 163,
    priceIdr: 650000,
  },
  {
    id: "ws-pkg-b",
    packageLetter: "B",
    activitiesAr: "باراسيلنج مغامرة + السمكة الطائرة (Flying Fish) + قارب الموز",
    activitiesEn: "Parasailing Adventure + Flying Fish + Banana Boat",
    activitiesId: "Parasailing Adventure + Flying Fish + Banana Boat",
    priceSar: 163,
    priceIdr: 650000,
  },
  {
    id: "ws-pkg-c",
    packageLetter: "C",
    activitiesAr: "سنوركلينج (Snorkeling) + قارب الموز + السمكة الطائرة",
    activitiesEn: "Snorkeling + Banana Boat + Flying Fish",
    activitiesId: "Snorkeling + Banana Boat + Flying Fish",
    priceSar: 138,
    priceIdr: 550000,
  },
  {
    id: "ws-pkg-d",
    packageLetter: "D",
    activitiesAr: "غوص سكوبا (Scuba Diving) + باراسيلنج مغامرة + قارب الموز",
    activitiesEn: "Scuba Diving + Parasailing Adventure + Banana Boat",
    activitiesId: "Scuba Diving + Parasailing Adventure + Banana Boat",
    priceSar: 200,
    priceIdr: 800000,
  },
  {
    id: "ws-pkg-e",
    packageLetter: "E",
    activitiesAr: "رولينج دونات (Rolling Donut) + باراسيلنج مغامرة + السمكة الطائرة",
    activitiesEn: "Rolling Donut + Parasailing Adventure + Flying Fish",
    activitiesId: "Rolling Donut + Parasailing Adventure + Flying Fish",
    priceSar: 175,
    priceIdr: 700000,
  },
  {
    id: "ws-pkg-f",
    packageLetter: "F",
    activitiesAr: "دراجة مائية (Jet Ski) + باراسيلنج مغامرة + رولينج دونات",
    activitiesEn: "Jet Ski + Parasailing Adventure + Rolling Donut",
    activitiesId: "Jet Ski + Parasailing Adventure + Rolling Donut",
    priceSar: 175,
    priceIdr: 700000,
  },
  {
    id: "ws-pkg-g",
    packageLetter: "G",
    activitiesAr: "المشي تحت الماء (Sea Walker) + قارب الموز + باراسيلنج مغامرة",
    activitiesEn: "Sea Walker + Banana Boat + Parasailing Adventure",
    activitiesId: "Sea Walker + Banana Boat + Parasailing Adventure",
    priceSar: 200,
    priceIdr: 800000,
  },
  {
    id: "ws-pkg-h",
    packageLetter: "H",
    activitiesAr: "سنوركلينج + قارب زجاجي القاع / جزيرة السلاحف",
    activitiesEn: "Snorkeling + Glass Bottom Boat / Turtle Island",
    activitiesId: "Snorkeling + Glass Bottom Boat / Pulau Penyu",
    priceSar: 200,
    priceIdr: 800000,
  },
  {
    id: "ws-pkg-i",
    packageLetter: "I",
    activitiesAr: "دراجة مائية + السمكة الطائرة + قارب الموز",
    activitiesEn: "Jet Ski + Flying Fish + Banana Boat",
    activitiesId: "Jet Ski + Flying Fish + Banana Boat",
    priceSar: 138,
    priceIdr: 550000,
  },
  {
    id: "ws-pkg-j",
    packageLetter: "J",
    activitiesAr: "قارب الموز + السمكة الطائرة + رولينج دونات",
    activitiesEn: "Banana Boat + Flying Fish + Rolling Donut",
    activitiesId: "Banana Boat + Flying Fish + Rolling Donut",
    priceSar: 138,
    priceIdr: 550000,
  },
];
