export interface TourSpot {
  id: string;
  nameEn: string;
  nameAr: string;
  anchorHref?: string;
}

export interface TourRouteArea {
  id: string;
  nameEn: string;
  nameAr: string;
  taglineEn: string;
  taglineAr: string;
  image: string;
  spots: TourSpot[];
}

export const TOUR_ROUTES_DATA: TourRouteArea[] = [
  {
    id: "bedugul",
    nameEn: "Bedugul Area",
    nameAr: "منطقة بيدوغول",
    taglineEn:
      "Cool highland lakes, scenic mountain gates, strawberry farms, and northern Bali waterfalls.",
    taglineAr:
      "بحيرات المرتفعات الباردة، البوابات الجبلية الشهيرة، مزارع الفراولة، وشلالات شمال بالي.",
    image: "/images/places/bedugul.jpg",
    spots: [
      {
        id: "bedugul-chocolate",
        nameEn: "Jungle Gold Chocolate Factory",
        nameAr: "مصنع شوكولاتة جانغل غولد",
      },
      {
        id: "bedugul-cocoaland",
        nameEn: "Cocoa Land Bali",
        nameAr: "كوكوا لاند بالي",
      },
      {
        id: "bedugul-secret-garden",
        nameEn: "Secret Garden Village",
        nameAr: "قرية سيكريت غاردن",
      },
      {
        id: "bedugul-luwak",
        nameEn: "Luwak Coffee Plantation",
        nameAr: "مزرعة قهوة لواك",
      },
      {
        id: "bedugul-strawberry",
        nameEn: "Strawberry Picking Farm",
        nameAr: "مزرعة قطف الفراولة",
      },
      {
        id: "bedugul-mountain-spot",
        nameEn: "Mountain View Photo Spot",
        nameAr: "نقطة تصوير إطلالة الجبال",
      },
      {
        id: "bedugul-handara",
        nameEn: "Bali Handara Gate",
        nameAr: "بوابة بالي هاندارا",
      },
      {
        id: "bedugul-beratan",
        nameEn: "Lake Beratan Bedugul",
        nameAr: "بحيرة براتان بيدوغول",
      },
      {
        id: "bedugul-twin-lakes",
        nameEn: "Twin Lakes (Lake Buyan & Lake Tamblingan)",
        nameAr: "البحيرتان التوأم (بحيرة بويان وتامبلينغان)",
      },
      {
        id: "bedugul-gitgit",
        nameEn: "Gitgit Waterfall",
        nameAr: "شلال جيت جيت",
      },
    ],
  },
  {
    id: "kintamani",
    nameEn: "Kintamani Area",
    nameAr: "منطقة كينتاماني",
    taglineEn:
      "Volcanic caldera views over Mount & Lake Batur, artisan craft studios, coffee viewpoints, and off-road trails.",
    taglineAr:
      "إطلالات بركان وبحيرة باتور، ورش الحرف والذهب، مقاهي المرتفعات، ومسارات المغامرات الجبلية.",
    image: "/images/places/kintamani.jpg",
    spots: [
      {
        id: "kintamani-uc-jewelry",
        nameEn: "UC Jewelry Gold & Silver",
        nameAr: "مجوهرات يو سي للذهب والفضة",
      },
      {
        id: "kintamani-batik",
        nameEn: "Batik Collection & Factory Production",
        nameAr: "معرض ومصنع إنتاج الباتيك",
      },
      {
        id: "kintamani-luwak",
        nameEn: "Luwak Coffee Plantation",
        nameAr: "مزرعة قهوة لواك",
      },
      {
        id: "kintamani-lake-batur",
        nameEn: "Lake Batur",
        nameAr: "بحيرة باتور",
      },
      {
        id: "kintamani-mount-batur",
        nameEn: "Mount Batur View Point",
        nameAr: "نقطة إطلالة جبل باتور",
      },
      {
        id: "kintamani-cafe",
        nameEn: "Restaurant & Coffee View Point",
        nameAr: "مطعم ومقهى بإطلالة جبلية",
      },
      {
        id: "kintamani-atv",
        nameEn: "Kintamani ATV Adventure",
        nameAr: "مغامرة دبابات ATV كينتاماني",
        anchorHref: "#atv",
      },
      {
        id: "kintamani-sunrise",
        nameEn: "Mount Batur Volcano Sunrise Trekking",
        nameAr: "تسلق بركان جبل باتور عند الشروق",
      },
    ],
  },
  {
    id: "ubud",
    nameEn: "Ubud Area",
    nameAr: "منطقة أوبود",
    taglineEn:
      "Lush rice terraces, family wildlife parks, Arabic dining, river rafting, swings, and cultural markets.",
    taglineAr:
      "مدرجات الأرز الخضراء، حدائق العائلة والحيوانات، مطعم عربي، التجديف، الأرجوحة، والأسواق التراثية.",
    image: "/images/places/Ubud.jpg",
    spots: [
      {
        id: "ubud-tegalalang",
        nameEn: "Tegalalang Rice Terrace",
        nameAr: "مدرجات الأرز تيغالالانغ",
      },
      {
        id: "ubud-zoo",
        nameEn: "Bali Zoo",
        nameAr: "حديقة حيوانات بالي",
      },
      {
        id: "ubud-bird-park",
        nameEn: "Bali Bird Park",
        nameAr: "حديقة طيور بالي",
      },
      {
        id: "ubud-butterfly",
        nameEn: "Kemenuh Butterfly Park",
        nameAr: "حديقة فراشات كيمينوه",
      },
      {
        id: "ubud-tegenungan",
        nameEn: "Tegenungan Waterfall",
        nameAr: "شلال تيغينونغان",
      },
      {
        id: "ubud-glass-bridge",
        nameEn: "Bali Glass Bridge",
        nameAr: "جسر بالي الزجاجي",
      },
      {
        id: "ubud-omma",
        nameEn: "Restaurant Omma Day Club Bali",
        nameAr: "مطعم أوما داي كلوب بالي",
      },
      {
        id: "ubud-arabic-rest",
        nameEn: "Restaurant Arabic Ubud",
        nameAr: "مطعم عربي في أوبود",
      },
      {
        id: "ubud-market",
        nameEn: "Central Market Ubud",
        nameAr: "سوق أوبود المركزي",
      },
      {
        id: "ubud-atv",
        nameEn: "ATV Adventure Ubud",
        nameAr: "مغامرة دبابات ATV أوبود",
        anchorHref: "#atv",
      },
      {
        id: "ubud-rafting",
        nameEn: "Rafting Ubud",
        nameAr: "تجديف النهر في أوبود",
        anchorHref: "#rafting",
      },
      {
        id: "ubud-painting",
        nameEn: "Portrait Painting & Painting Gallery",
        nameAr: "رسم البورتريه ومعرض اللوحات",
      },
      {
        id: "ubud-swing",
        nameEn: "Bali Swing Ubud",
        nameAr: "أرجوحة بالي أوبود",
      },
      {
        id: "ubud-vw",
        nameEn: "Classic Cars VW",
        nameAr: "جولة سيارات فولكس فاجن الكلاسيكية",
      },
    ],
  },
  {
    id: "nusa-dua-kuta",
    nameEn: "Nusa Dua & Kuta Area",
    nameAr: "منطقة نوسا دوا وكوتا",
    taglineEn:
      "Southern coastal beaches, Tanjung Benoa water sports, Jimbaran sunset seafood, spa relaxation, and shopping malls.",
    taglineAr:
      "شواطئ الجنوب، الرياضات المائية، عشاء جيمباران البحري، جلسات الاسترخاء، ومراكز التسوق.",
    image: "/images/places/nusa dua.jpg",
    spots: [
      {
        id: "ndk-watersport",
        nameEn: "Water Sport",
        nameAr: "الرياضات المائية",
        anchorHref: "#watersport",
      },
      {
        id: "ndk-massage",
        nameEn: "Body Massage",
        nameAr: "جلسة تدليك واسترخاء",
      },
      {
        id: "ndk-melasti",
        nameEn: "Melasti Beach",
        nameAr: "شاطئ ميلاستي",
      },
      {
        id: "ndk-pandawa",
        nameEn: "Pandawa Beach",
        nameAr: "شاطئ بانداوا",
      },
      {
        id: "ndk-jimbaran",
        nameEn: "Jimbaran Seafood",
        nameAr: "مأكولات جيمباران البحرية",
      },
      {
        id: "ndk-kuta-beach",
        nameEn: "Kuta Beach",
        nameAr: "شاطئ كوتا",
      },
      {
        id: "ndk-beachwalk",
        nameEn: "Beachwalk Mall Kuta",
        nameAr: "مول بيتش ووك كوتا",
      },
      {
        id: "ndk-galeria",
        nameEn: "Bali Galeria Mall Kuta",
        nameAr: "مول بالي جاليريا كوتا",
      },
    ],
  },
  {
    id: "gianyar",
    nameEn: "Gianyar Area",
    nameAr: "منطقة غيانيار",
    taglineEn:
      "Safari wildlife encounters, Telaga Waja rafting, beach horseback riding, cruises, and Sanur coastal malls.",
    taglineAr:
      "حديقة السفاري، تجديف نهر تيلاجا واجا، ركوب الخيل، الرحلات البحرية، ومولات سانور.",
    image: "/images/places/gg.jpg",
    spots: [
      {
        id: "gianyar-safari",
        nameEn: "Bali Safari Marine Park",
        nameAr: "منتزه بالي سفاري البحري",
      },
      {
        id: "gianyar-rafting",
        nameEn: "Rafting Telaga Waja",
        nameAr: "تجديف نهر تيلاجا واجا",
        anchorHref: "#rafting",
      },
      {
        id: "gianyar-horse",
        nameEn: "Bali Horse Riding",
        nameAr: "ركوب الخيل في بالي",
      },
      {
        id: "gianyar-luwak",
        nameEn: "Luwak Coffee Plantation",
        nameAr: "مزرعة قهوة لواك",
      },
      {
        id: "gianyar-chocolate",
        nameEn: "Jungle Gold Chocolate Factory",
        nameAr: "مصنع شوكولاتة جانغل غولد",
      },
      {
        id: "gianyar-bounty",
        nameEn: "Bounty Cruises",
        nameAr: "رحلات باونتي البحرية",
      },
      {
        id: "gianyar-icon-sanur",
        nameEn: "Icon Mall Sanur",
        nameAr: "آيكون مول سانور",
      },
      {
        id: "gianyar-sira",
        nameEn: "Sira Village Mall",
        nameAr: "سيرا فيليج مول",
      },
    ],
  },
];
