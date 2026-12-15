export interface CustomerStoryItem {
  id: string;
  image: string;
  gallery?: string[];
  titleEn: string;
  titleAr: string;
  titleId: string;
  descEn: string;
  descAr: string;
  descId: string;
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
    titleId: "Penjemputan Bandara Ngurah Rai",
    descEn:
      "Personal welcome and airport pickup for guests arriving at Ngurah Rai International Airport, Bali.",
    descAr:
      "استقبال وترحيب خاص بضيوفنا فور وصولهم إلى مطار نجوراه راي الدولي في بالي.",
    descId:
      "Sambutan hangat dan penjemputan langsung untuk tamu setibanya di Bandara Internasional Ngurah Rai, Bali.",
  },
  {
    id: "story-2",
    image: "/images/testimonials/story-2.jpg",
    titleEn: "Family Arrival & Private Van Service",
    titleAr: "استقبال العائلات ونقل خاص بالحافلة",
    titleId: "Penjemputan Keluarga & Van Privat",
    descEn:
      "Spacious, air-conditioned van transport for families with children, strollers, and full luggage.",
    descAr:
      "تنقل عائلي مريح وفسيح مع سائق خاص يتسع للأطفال وعربات الأطفال وكامل الحقائب.",
    descId:
      "Transportasi van ber-AC yang lega untuk keluarga bersama anak-anak, stroller, dan koper lengkap.",
  },
  {
    id: "story-3",
    image: "/images/testimonials/story-3.jpg",
    titleEn: "Kuber ATV Quad Bike Adventure",
    titleAr: "مغامرة دبابات Kuber ATV",
    titleId: "Petualangan Kuber ATV",
    descEn:
      "Exciting all-terrain quad biking through Bali's jungle tracks, caves, and muddy terrain.",
    descAr:
      "مسار حماسي بدبابات الدفع الرباعي عبر مسارات الغابات الماطرة والكهوف والمسارات الطينية.",
    descId:
      "Serunya berkendara ATV melewati jalur hutan tropis, gua, dan lintasan lumpur di Bali.",
  },
  {
    id: "story-4",
    image: "/images/testimonials/story-4.jpg",
    titleEn: "BMW White Water River Rafting",
    titleAr: "مغامرة تجديف النهر (BMW Rafting)",
    titleId: "Arung Jeram BMW Rafting",
    descEn:
      "2-hour river rafting through scenic tropical canyons with private boat, gear, and meal included.",
    descAr:
      "جولة تجديف لمدة ساعتين بقارب خاص بين منحدرات النهر الساحرة شاملة الغداء والمعدات.",
    descId:
      "Arung jeram 2 jam menyusuri ngarai tropis dengan private boat, peralatan lengkap, dan makan siang.",
  },
  {
    id: "story-5",
    image: "/images/testimonials/story-5.jpg",
    titleEn: "Flying Fox Canopy Zipline",
    titleAr: "تجربة فلاينج فوكس (الحبل المعلق)",
    titleId: "Wahana Flying Fox Bali",
    descEn:
      "Thrilling zipline flight across Bali's lush green valleys with certified safety gear and guides.",
    descAr:
      "تحليق بالحبل المعلق فوق مزارع ووادي بالي الأخضر بإشراف مدربين معتمدين ومعدات سلامة.",
    descId:
      "Meluncur melintasi lembah hijau Bali dengan perlengkapan keamanan lengkap dan pemandu berpengalaman.",
  },
  {
    id: "story-6",
    image: "/images/testimonials/story-6.jpg",
    titleEn: "Scenic Countryside ATV Safari",
    titleAr: "جولة سفاري الدبابات في الطبيعة",
    titleId: "Safari ATV Pedesaan Bali",
    descEn:
      "Outdoor quad biking convoy along rural village routes and tropical palm-lined tracks.",
    descAr:
      "جولة بالدبابات بين القرى الريفية ومزارع النخيل الاستوائية في أجواء طبيعية ممتعة.",
    descId:
      "Konvoi ATV menyusuri jalur pedesaan alami dan perkebunan tropis yang asri di Bali.",
  },
];
