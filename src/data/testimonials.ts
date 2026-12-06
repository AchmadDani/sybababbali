export interface CustomerStoryItem {
  id: string;
  image: string;
  gallery?: string[];
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export const CUSTOMER_STORIES: CustomerStoryItem[] = [
  {
    id: "story-1",
    image: "/images/testimonials/story-1.jpg",
    gallery: [
      "/images/testimonials/story-1.jpg",
      "/images/testimonials/story-1-b.jpg",
    ],
    titleEn: "Airport Meet & Warm Welcome",
    titleAr: "استقبال وترحيب المطار",
    descEn: "Personal welcome and airport pickup for guests arriving at Ngurah Rai International Airport, Bali.",
    descAr: "استقبال وترحيب خاص بضيوفنا فور وصولهم إلى مطار نجوراه راي الدولي في بالي.",
  },
  {
    id: "story-2",
    image: "/images/testimonials/story-2.jpg",
    titleEn: "Family Arrival & Private Van Service",
    titleAr: "استقبال العائلات ونقل خاص بالحافلة",
    descEn: "Spacious, air-conditioned van transport for families with children, strollers, and full luggage.",
    descAr: "تنقل عائلي مريح وفسيح مع سائق خاص يتسع للأطفال وعربات الأطفال وكامل الحقائب.",
  },
  {
    id: "story-3",
    image: "/images/testimonials/story-3.jpg",
    titleEn: "Kuber ATV Quad Bike Adventure",
    titleAr: "مغامرة دبابات Kuber ATV",
    descEn: "Exciting all-terrain quad biking through Bali's jungle tracks, caves, and muddy terrain.",
    descAr: "مسار حماسي بدبابات الدفع الرباعي عبر مسارات الغابات الماطرة والكهوف والمسارات الطينية.",
  },
  {
    id: "story-4",
    image: "/images/testimonials/story-4.jpg",
    titleEn: "BMW White Water River Rafting",
    titleAr: "مغامرة تجديف النهر (BMW Rafting)",
    descEn: "2-hour river rafting through scenic tropical canyons with private boat, gear, and meal included.",
    descAr: "جولة تجديف لمدة ساعتين بقارب خاص بين منحدرات النهر الساحرة شاملة الغداء والمعدات.",
  },
  {
    id: "story-5",
    image: "/images/testimonials/story-5.jpg",
    titleEn: "Flying Fox Canopy Zipline",
    titleAr: "تجربة فلاينج فوكس (الحبل المعلق)",
    descEn: "Thrilling zipline flight across Bali's lush green valleys with certified safety gear and guides.",
    descAr: "تحليق بالحبل المعلق فوق مزارع ووادي بالي الأخضر بإشراف مدربين معتمدين ومعدات سلامة.",
  },
  {
    id: "story-6",
    image: "/images/testimonials/story-6.jpg",
    titleEn: "Scenic Countryside ATV Safari",
    titleAr: "جولة سفاري الدبابات في الطبيعة",
    descEn: "Outdoor quad biking convoy along rural village routes and tropical palm-lined tracks.",
    descAr: "جولة بالدبابات بين القرى الريفية ومزارع النخيل الاستوائية في أجواء طبيعية ممتعة.",
  },
];
