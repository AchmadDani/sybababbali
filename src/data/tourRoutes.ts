export interface TourSpot {
  id: string;
  nameEn: string;
  nameAr: string;
  nameId: string;
  anchorHref?: string;
}

export interface TourRouteArea {
  id: string;
  nameEn: string;
  nameAr: string;
  nameId: string;
  taglineEn: string;
  taglineAr: string;
  taglineId: string;
  image: string;
  spots: TourSpot[];
}

export const TOUR_ROUTES_DATA: TourRouteArea[] = [
  {
    id: "bedugul",
    nameEn: "Bedugul Area",
    nameAr: "منطقة بيدوغول",
    nameId: "Area Bedugul",
    taglineEn:
      "Cool highland lakes, scenic mountain gates, strawberry farms, and northern Bali waterfalls.",
    taglineAr:
      "بحيرات المرتفعات الباردة، البوابات الجبلية الشهيرة، مزارع الفراولة، وشلالات شمال بالي.",
    taglineId:
      "Danau dataran tinggi yang sejuk, gerbang pegunungan ikonik, kebun stroberi, dan air terjun Bali utara.",
    image: "/images/places/bedugul.jpg",
    spots: [
      {
        id: "bedugul-chocolate",
        nameEn: "Jungle Gold Chocolate Factory",
        nameAr: "مصنع شوكولاتة جانغل غولد",
        nameId: "Jungle Gold Chocolate Factory",
      },
      {
        id: "bedugul-cocoaland",
        nameEn: "Cocoa Land Bali",
        nameAr: "كوكوا لاند بالي",
        nameId: "Cocoa Land Bali",
      },
      {
        id: "bedugul-secret-garden",
        nameEn: "Secret Garden Village",
        nameAr: "قرية سيكريت غاردن",
        nameId: "Secret Garden Village",
      },
      {
        id: "bedugul-luwak",
        nameEn: "Luwak Coffee Plantation",
        nameAr: "مزرعة قهوة لواك",
        nameId: "Kebun Kopi Luwak",
      },
      {
        id: "bedugul-strawberry",
        nameEn: "Strawberry Picking Farm",
        nameAr: "مزرعة قطف الفراولة",
        nameId: "Kebun Petik Stroberi",
      },
      {
        id: "bedugul-mountain-spot",
        nameEn: "Mountain View Photo Spot",
        nameAr: "نقطة تصوير إطلالة الجبال",
        nameId: "Spot Foto Pemandangan Gunung",
      },
      {
        id: "bedugul-handara",
        nameEn: "Bali Handara Gate",
        nameAr: "بوابة بالي هاندارا",
        nameId: "Bali Handara Gate",
      },
      {
        id: "bedugul-beratan",
        nameEn: "Lake Beratan Bedugul",
        nameAr: "بحيرة براتان بيدوغول",
        nameId: "Danau Beratan Bedugul",
      },
      {
        id: "bedugul-twin-lakes",
        nameEn: "Twin Lakes (Lake Buyan & Lake Tamblingan)",
        nameAr: "البحيرتان التوأم (بحيرة بويان وتامبلينغان)",
        nameId: "Danau Kembar (Danau Buyan & Danau Tamblingan)",
      },
      {
        id: "bedugul-gitgit",
        nameEn: "Gitgit Waterfall",
        nameAr: "شلال جيت جيت",
        nameId: "Air Terjun Gitgit",
      },
    ],
  },
  {
    id: "kintamani",
    nameEn: "Kintamani Area",
    nameAr: "منطقة كينتاماني",
    nameId: "Area Kintamani",
    taglineEn:
      "Volcanic caldera views over Mount & Lake Batur, artisan craft studios, coffee viewpoints, and off-road trails.",
    taglineAr:
      "إطلالات بركان وبحيرة باتور، ورش الحرف والذهب، مقاهي المرتفعات، ومسارات المغامرات الجبلية.",
    taglineId:
      "Panorama kaldera Gunung & Danau Batur, galeri kerajinan, kafe pemandangan gunung, dan jalur off-road.",
    image: "/images/places/kintamani.jpg",
    spots: [
      {
        id: "kintamani-uc-jewelry",
        nameEn: "UC Jewelry Gold & Silver",
        nameAr: "مجوهرات يو سي للذهب والفضة",
        nameId: "UC Jewelry Gold & Silver",
      },
      {
        id: "kintamani-batik",
        nameEn: "Batik Collection & Factory Production",
        nameAr: "معرض ومصنع إنتاج الباتيك",
        nameId: "Galeri & Produksi Batik Bali",
      },
      {
        id: "kintamani-luwak",
        nameEn: "Luwak Coffee Plantation",
        nameAr: "مزرعة قهوة لواك",
        nameId: "Kebun Kopi Luwak",
      },
      {
        id: "kintamani-lake-batur",
        nameEn: "Lake Batur",
        nameAr: "بحيرة باتور",
        nameId: "Danau Batur",
      },
      {
        id: "kintamani-mount-batur",
        nameEn: "Mount Batur View Point",
        nameAr: "نقطة إطلالة جبل باتور",
        nameId: "Spot Pemandangan Gunung Batur",
      },
      {
        id: "kintamani-cafe",
        nameEn: "Restaurant & Coffee View Point",
        nameAr: "مطعم ومقهى بإطلالة جبلية",
        nameId: "Restoran & Kafe Pemandangan Gunung",
      },
      {
        id: "kintamani-atv",
        nameEn: "Kintamani ATV Adventure",
        nameAr: "مغامرة دبابات ATV كينتاماني",
        nameId: "Kintamani ATV Adventure",
        anchorHref: "#atv",
      },
      {
        id: "kintamani-sunrise",
        nameEn: "Mount Batur Volcano Sunrise Trekking",
        nameAr: "تسلق بركان جبل باتور عند الشروق",
        nameId: "Sunrise Trekking Gunung Batur",
      },
    ],
  },
  {
    id: "ubud",
    nameEn: "Ubud Area",
    nameAr: "منطقة أوبود",
    nameId: "Area Ubud",
    taglineEn:
      "Lush rice terraces, family wildlife parks, Arabic dining, river rafting, swings, and cultural markets.",
    taglineAr:
      "مدرجات الأرز الخضراء، حدائق العائلة والحيوانات، مطعم عربي، التجديف، الأرجوحة، والأسواق التراثية.",
    taglineId:
      "Terasering sawah hijau, taman satwa keluarga, restoran Arab, arung jeram, ayunan, dan pasar seni Ubud.",
    image: "/images/places/Ubud.jpg",
    spots: [
      {
        id: "ubud-tegalalang",
        nameEn: "Tegalalang Rice Terrace",
        nameAr: "مدرجات الأرز تيغالالانغ",
        nameId: "Terasering Sawah Tegalalang",
      },
      {
        id: "ubud-zoo",
        nameEn: "Bali Zoo",
        nameAr: "حديقة حيوانات بالي",
        nameId: "Bali Zoo",
      },
      {
        id: "ubud-bird-park",
        nameEn: "Bali Bird Park",
        nameAr: "حديقة طيور بالي",
        nameId: "Bali Bird Park",
      },
      {
        id: "ubud-butterfly",
        nameEn: "Kemenuh Butterfly Park",
        nameAr: "حديقة فراشات كيمينوه",
        nameId: "Kemenuh Butterfly Park",
      },
      {
        id: "ubud-tegenungan",
        nameEn: "Tegenungan Waterfall",
        nameAr: "شلال تيغينونغان",
        nameId: "Air Terjun Tegenungan",
      },
      {
        id: "ubud-glass-bridge",
        nameEn: "Bali Glass Bridge",
        nameAr: "جسر بالي الزجاجي",
        nameId: "Bali Glass Bridge",
      },
      {
        id: "ubud-omma",
        nameEn: "Restaurant Omma Day Club Bali",
        nameAr: "مطعم أوما داي كلوب بالي",
        nameId: "Restaurant Omma Day Club Bali",
      },
      {
        id: "ubud-arabic-rest",
        nameEn: "Restaurant Arabic Ubud",
        nameAr: "مطعم عربي في أوبود",
        nameId: "Restoran Arab Ubud",
      },
      {
        id: "ubud-market",
        nameEn: "Central Market Ubud",
        nameAr: "سوق أوبود المركزي",
        nameId: "Pasar Seni Ubud",
      },
      {
        id: "ubud-atv",
        nameEn: "ATV Adventure Ubud",
        nameAr: "مغامرة دبابات ATV أوبود",
        nameId: "ATV Adventure Ubud",
        anchorHref: "#atv",
      },
      {
        id: "ubud-rafting",
        nameEn: "Rafting Ubud",
        nameAr: "تجديف النهر في أوبود",
        nameId: "Rafting Ubud",
        anchorHref: "#rafting",
      },
      {
        id: "ubud-painting",
        nameEn: "Portrait Painting & Painting Gallery",
        nameAr: "رسم البورتريه ومعرض اللوحات",
        nameId: "Galeri & Lukis Potret Ubud",
      },
      {
        id: "ubud-swing",
        nameEn: "Bali Swing Ubud",
        nameAr: "أرجوحة بالي أوبود",
        nameId: "Bali Swing Ubud",
      },
      {
        id: "ubud-vw",
        nameEn: "Classic Cars VW",
        nameAr: "جولة سيارات فولكس فاجن الكلاسيكية",
        nameId: "Wisata Mobil Klasik VW",
      },
    ],
  },
  {
    id: "nusa-dua-kuta",
    nameEn: "Nusa Dua & Kuta Area",
    nameAr: "منطقة نوسا دوا وكوتا",
    nameId: "Area Nusa Dua & Kuta",
    taglineEn:
      "Southern coastal beaches, Tanjung Benoa water sports, Jimbaran sunset seafood, spa relaxation, and shopping malls.",
    taglineAr:
      "شواطئ الجنوب، الرياضات المائية، عشاء جيمباران البحري، جلسات الاسترخاء، ومراكز التسوق.",
    taglineId:
      "Pantai selatan Bali, water sports Tanjung Benoa, seafood Jimbaran, relaksasi spa, dan pusat perbelanjaan.",
    image: "/images/places/nusa dua.jpg",
    spots: [
      {
        id: "ndk-watersport",
        nameEn: "Water Sport",
        nameAr: "الرياضات المائية",
        nameId: "Water Sport Tanjung Benoa",
        anchorHref: "#watersport",
      },
      {
        id: "ndk-massage",
        nameEn: "Body Massage",
        nameAr: "جلسة تدليك واسترخاء",
        nameId: "Body Massage & Spa",
      },
      {
        id: "ndk-melasti",
        nameEn: "Melasti Beach",
        nameAr: "شاطئ ميلاستي",
        nameId: "Pantai Melasti",
      },
      {
        id: "ndk-pandawa",
        nameEn: "Pandawa Beach",
        nameAr: "شاطئ بانداوا",
        nameId: "Pantai Pandawa",
      },
      {
        id: "ndk-jimbaran",
        nameEn: "Jimbaran Seafood",
        nameAr: "مأكولات جيمباران البحرية",
        nameId: "Seafood Pantai Jimbaran",
      },
      {
        id: "ndk-kuta-beach",
        nameEn: "Kuta Beach",
        nameAr: "شاطئ كوتا",
        nameId: "Pantai Kuta",
      },
      {
        id: "ndk-beachwalk",
        nameEn: "Beachwalk Mall Kuta",
        nameAr: "مول بيتش ووك كوتا",
        nameId: "Beachwalk Mall Kuta",
      },
      {
        id: "ndk-galeria",
        nameEn: "Bali Galeria Mall Kuta",
        nameAr: "مول بالي جاليريا كوتا",
        nameId: "Bali Galeria Mall Kuta",
      },
    ],
  },
  {
    id: "gianyar",
    nameEn: "Gianyar Area",
    nameAr: "منطقة غيانيار",
    nameId: "Area Gianyar",
    taglineEn:
      "Safari wildlife encounters, Telaga Waja rafting, beach horseback riding, cruises, and Sanur coastal malls.",
    taglineAr:
      "حديقة السفاري، تجديف نهر تيلاجا واجا، ركوب الخيل، الرحلات البحرية، ومولات سانور.",
    taglineId:
      "Taman safari satwa, rafting Telaga Waja, berkuda di pantai, wisata cruise, dan mal pesisir Sanur.",
    image: "/images/places/gg.jpg",
    spots: [
      {
        id: "gianyar-safari",
        nameEn: "Bali Safari Marine Park",
        nameAr: "منتزه بالي سفاري البحري",
        nameId: "Bali Safari Marine Park",
      },
      {
        id: "gianyar-rafting",
        nameEn: "Rafting Telaga Waja",
        nameAr: "تجديف نهر تيلاجا واجا",
        nameId: "Rafting Telaga Waja",
        anchorHref: "#rafting",
      },
      {
        id: "gianyar-horse",
        nameEn: "Bali Horse Riding",
        nameAr: "ركوب الخيل في بالي",
        nameId: "Bali Horse Riding",
      },
      {
        id: "gianyar-luwak",
        nameEn: "Luwak Coffee Plantation",
        nameAr: "مزرعة قهوة لواك",
        nameId: "Kebun Kopi Luwak",
      },
      {
        id: "gianyar-chocolate",
        nameEn: "Jungle Gold Chocolate Factory",
        nameAr: "مصنع شوكولاتة جانغل غولد",
        nameId: "Jungle Gold Chocolate Factory",
      },
      {
        id: "gianyar-bounty",
        nameEn: "Bounty Cruises",
        nameAr: "رحلات باونتي البحرية",
        nameId: "Bounty Cruises",
      },
      {
        id: "gianyar-icon-sanur",
        nameEn: "Icon Mall Sanur",
        nameAr: "آيكون مول سانور",
        nameId: "Icon Mall Sanur",
      },
      {
        id: "gianyar-sira",
        nameEn: "Sira Village Mall",
        nameAr: "سيرا فيليج مول",
        nameId: "Sira Village Mall",
      },
    ],
  },
];
