export type Locale = "ar" | "en" | "id";

export const TRANSLATIONS: Record<Locale, Record<string, string>> = {
  ar: {
    // Navigation
    nav_home: "الرئيسية",
    nav_cars: "تأجير السيارات",
    nav_activities: "الأنشطة والمغامرات",
    nav_tours: "مسارات الجولات",
    nav_about: "من نحن",
    nav_contact: "اتصل بنا",
    nav_cta_wa: "واتساب",

    // Hero Section (Option 1)
    hero_headline_1: "رحلتك في بالي،",
    hero_headline_accent: "على طريقتك.",
    hero_headline_2: "تنقل خاص ومغامرات استثنائية.",
    hero_subheadline:
      "اكتشف جزيرة بالي برحلات خاصة، وجهات خلابة، ومغامرات لا تُنسى. من التنقل العائلي المريح إلى الأنشطة الخارجية الحماسية، اجعل كل لحظة في بالي كما تحب.",
    hero_cta_pill: "استكشف خدماتنا",
    hero_cta_wa_subtle: "تواصل عبر واتساب",

    // Section 1: Vehicle Rental
    label_fleet: "تأجير السيارات",
    cars_title: "المركبة المناسبة لكل رحلة.",
    cars_title_1: "المركبة المناسبة",
    cars_title_accent: "لكل رحلة.",
    cars_subtitle:
      "اختر من سيارات عائلية مريحة، حافلات سياحية فسيحة، وسيارات فاخرة لرحلاتك في بالي.",
    cars_filter_all: "جميع السيارات",
    cars_filter_family: "سيارات عائلية",
    cars_filter_van: "فانات وحافلات",
    cars_filter_premium: "سيارات فاخرة VIP",
    cars_duration_note: "مدة الاستخدام: 8 إلى 10 ساعات يومياً",
    cars_included_note: "السعر يشمل: السيارة، السائق الخاص، والوقود",
    cars_overtime_note:
      "الساعات الإضافية: 10% من سعر السيارة اليومي لكل ساعة إضافية.",
    cars_spec_duration_label: "مدة الاستخدام",
    cars_spec_duration_val: "8–10 ساعات يومياً",
    cars_spec_included_label: "السعر يشمل",
    cars_spec_included_val: "السيارة، السائق الخاص، والوقود",
    cars_spec_overtime_label: "الساعات الإضافية",
    cars_spec_overtime_val: "10% لكل ساعة إضافية",
    cars_passengers: "ركاب",
    cars_sar: "ريال",
    cars_book_now: "احجز الآن",
    cars_per_day: "يومياً",
    cars_seats: "مقاعد",
    cars_chauffeur_fuel: "سائق + وقود مشمول",
    cars_duration_short: "8-10 ساعات",
    cars_top_rated: "خيار مميز",
    cars_overtime_short: "إضافي 10%/ساعة",
    cars_book_wa: "حجز عبر واتساب",
    cars_cta_fleet: "استكشف أسطولنا",
    cars_photos_count: "صور",
    cars_video_badge: "فيديو",
    cars_open_gallery: "الصور والفيديو",
    cars_close_gallery: "إغلاق المعرض",
    cars_prev_media: "السابق",
    cars_next_media: "التالي",
    cars_video_label: "فيديو المقصورة",
    cars_view_details: "عرض التفاصيل",
    cars_badge_family: "عائلية MPV",
    cars_badge_van: "فان سياحي",
    cars_badge_premium: "فاخرة VIP",

    // Section 2: Tourism Activities
    label_activities: "الأنشطة السياحية",
    activities_title: "أفسح المجال للمغامرة.",
    activities_title_1: "أفسح المجال",
    activities_title_accent: "للمغامرة.",
    activities_subtitle:
      "استمتع بأنهار بالي، مسارات الغابات، والأنشطة البحرية. اختر المغامرة التي تناسب خطط سفرك.",
    activities_tab_rafting: "التجديف وفلاينج فوكس",
    activities_tab_atv: "دبابات ATV",
    activities_tab_watersport: "الرياضات المائية",
    badge_rafting: "تجديف النهر",
    badge_flying_fox: "فلاينج فوكس",
    activities_per_person: "للشخص",
    activities_book_now: "احجز الآن",
    watersport_title: "الرياضات المائية: تانجونج بينوا",
    watersport_note: "باقات تشمل سترة النجاة والمعدات ومدرباً معتمداً",
    watersport_filter_all: "جميع الباقات",
    watersport_rides_unit: "أنشطة",
    package_prefix: "باقة",
    activity_rafting_title: "تجديف النهر: BMW Rafting",
    activity_flying_fox_title: "فلاينج فوكس: تحليق الحبل المعلق",
    activity_atv_single_15_title: "دباب ATV فردي: 1.5 ساعة",
    activity_atv_single_1_title: "دباب ATV فردي: 1 ساعة",
    activity_atv_tandem_15_title: "دباب ATV ثنائي: 1.5 ساعة",
    activity_atv_tandem_1_title: "دباب ATV ثنائي: 1 ساعة",
    inc_private_boat: "قارب خاص",
    inc_2_hours: "جولة ساعتين",
    inc_meal_drink: "وجبة ومشروبات",
    inc_towel: "منشفة",
    inc_safety_gear: "معدات سلامة",
    inc_instructor: "مدرب معتمد",
    inc_single_bike: "دباب فردي",
    inc_tandem_bike: "دباب ثنائي",
    inc_boots: "حذاء مخصص للمسار",
    tier_min_2: "الحد الأدنى شخصان",
    tier_group_3_6: "مجموعة 3 إلى 6 أشخاص",
    tier_per_person: "للشخص الواحد",
    tier_tandem_group_raw: "مجموعة شخصين إلى 6 أشخاص",
    activities_cta_explore: "استكشف الأنشطة",

    // Section 3: Why Choose SYABAB
    label_about_syabab: "لماذا تختار شباب بالي",
    why_choose_title: "رحلتك في بالي، بكل بساطة.",
    why_choose_desc:
      "اكتشف خيارات المركبات المناسبة لمختلف أحجام المجموعات، مع سائق ووقود مشمولين في الأسعار المحددة. تواصل معنا مباشرة لترتيب خطط سفرك.",
    about_split_text:
      "اكتشف خيارات المركبات المناسبة لمختلف أحجام المجموعات، مع سائق ووقود مشمولين في الأسعار المحددة. تواصل معنا مباشرة لترتيب خطط سفرك.",
    bento_card1_title: "رحلتك في بالي، بكل بساطة.",
    bento_card1_desc:
      "اكتشف خيارات المركبات المناسبة لمختلف أحجام المجموعات، مع سائق ووقود مشمولين في الأسعار المحددة. تواصل معنا مباشرة لترتيب خطط سفرك.",
    bento_card1_check1: "السعر شامل السائق الخاص والوقود بالكامل",
    bento_card1_check2: "استخدام يومي من 8 إلى 10 ساعات مع وضوح تكلفة الساعات الإضافية",
    bento_card1_check3: "مركبات مكيفة ونظيفة تتسع من 5 إلى 15 راكباً",
    bento_card1_cta: "تواصل عبر واتساب",
    bento_card2_badge: "خدمة يومية",
    bento_card2_title: "تنقل مريح وجولات ترفيهية في جزيرة بالي",
    bento_card3_title: "7 خيارات للمركبات وأكثر من 12 نشاطاً",
    bento_card3_sub: "من سيارات أفانزا الاقتصادية إلى تويوتا ألفارد الفاخرة وألعاب شاطئ بينوا",
    bento_stat_adventure: "التجديف ودبابات ATV والألعاب البحرية",
    bento_stat_family: "سيارات عائلية (أفانزا وإنوفا)",
    bento_stat_luxury: "فانات وسيارات فاخرة (هايس وألفارد)",

    // Stat Row
    stat_val_1: "8-10 ساعات",
    stat_label_1: "مدة الاستخدام اليومي للسيارة",
    stat_val_2: "15 راكباً",
    stat_label_2: "أكبر سعة للمجموعات العائلية",
    stat_val_3: "7 موديلات",
    stat_label_3: "خيارات سيارات حديثة ومجهزة",
    stat_val_4: "100%",
    stat_label_4: "شامل السائق والوقود",

    // Featured Highlights / Popular Tours
    label_your_journey: "خيارات مميزة",
    section_popular_tours_1: "أكثر",
    section_popular_tours_accent: "السيارات والأنشطة",
    section_popular_tours_2: "طلباً في بالي",
    carousel_view_more: "عرض كامل الأسطول",
    carousel_from_sar: "تبدأ من",
    carousel_explore_btn: "استكشف",

    // Tour Routes by Region
    tours_title_1: "مسارات جولات بالي",
    tours_title_accent: "حسب المنطقة.",
    tours_subtitle:
      "اختر المنطقة المناسبة لخطتك اليومية مع سائق خاص (8 إلى 10 ساعات) ونسق المحطات التي تفضلها.",
    tours_stops_label: "وجهة مقترحة",
    tours_itinerary_heading: "أبرز المعالم والأنشطة في المسار",
    tours_daily_limit_label: "حد أقصى 5 وجهات يومياً",
    tours_daily_limit_note:
      "يمكن اختيار حتى 5 وجهات لجولة اليوم الواحد (8–10 ساعات)، حيث لا يكفي الوقت لزيارة جميع الأماكن المذكورة.",
    tours_car_note: "متاح مع أي سيارة خاصة (8–10 ساعات، شامل السائق والوقود)",
    tours_view_cars: "اختر السيارة",
    tours_view_price: "الأسعار",
    tours_cta_wa: "استفسر عن هذا المسار عبر واتساب",

    // Testimonials / Customer Stories
    label_testimonials: "قصص وتجارب الضيوف",
    section_testi_1: "لحظات حقيقية مع",
    section_testi_accent: "ضيوفنا الكرام.",
    section_testi_sub:
      "لقطات وذكريات حقيقية لعائلات ومسافرين استكشفوا جزيرة بالي براحة تامة مع سائقي شباب بالي الخاصين.",
    story_badge: "قصة ضيف",
    story_view_photo: "تكبير الصورة",
    story_close: "إغلاق",

    // Editorial Promo
    promo_badge: "جولات يومية خاصة",
    promo_title: "نسق جدول زيارتك لجزيرة بالي معنا",
    promo_title_1: "نسق جدول",
    promo_title_accent: "رحلتك في بالي.",
    promo_text_1:
      "سواء أردت قضاء اليوم بين معابد أوبود وشلالاتها ومزارع القهوة، أو التوجه جنوباً نحو شواطئ أولواتو ونوسا دوا، يتولى سائقك الخاص القيادة والتنقل.",
    promo_text_2:
      "يمكنك حجز السيارة اليومية بمفردها أو إضافتها مع تذاكر التجديف ودبابات ATV والألعاب البحرية بأسعار معلنة ومنافسة بالريال السعودي.",
    promo_cta: "تواصل معنا عبر واتساب",

    // About Us (Footer Area)
    about_title: "عن SYABAB Bali",
    about_title_1: "عن",
    about_title_accent: "شباب بالي.",
    about_description_1:
      "وكالة متخصصة في تأجير السيارات الخاصة بسائق وتنسيق الأنشطة الترفيهية في بالي للعائلات والمجموعات القادمة من المملكة والخليج العربي ومختلف الوجهات.",
    about_description_2:
      "نقدم أسعاراً واضحة بالريال السعودي تشمل السيارة والسائق والوقود، دون تكاليف خفية، مع توفير سيارات نظيفة وسائقين متعاونين.",
    about_map_placeholder:
      "Perumahan Pondok Citra Residence، Jl. Gn. Sari / Jl. Pulau Galang، Pemogan - Denpasar Selatan، بالي",
    about_map_cta: "افتح في خرائط جوجل",

    // Contact
    contact_title: "تواصل معنا مباشرة عبر واتساب",
    contact_title_1: "تواصل معنا مباشرة",
    contact_title_accent: "عبر واتساب.",
    contact_subtitle:
      "أرسل لنا تواريخ رحلتك وعدد الأفراد والسيارة أو الأنشطة المطلوبة، وسنؤكد لك التوفر والأسعار بسرعة.",
    contact_phone_label: "رقم واتساب المباشر:",
    contact_wa_cta: "بدء محادثة واتساب الآن",

    // Footer
    footer_quick_links: "روابط سريعة",
    footer_services: "خدماتنا",
    footer_rights: "جميع الحقوق محفوظة لوكالة SYABAB Bali Tour & Travel.",
  },
  en: {
    // Navigation
    nav_home: "Home",
    nav_cars: "Car Rental",
    nav_activities: "Activities",
    nav_tours: "Tour Routes",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_cta_wa: "WhatsApp",

    // Hero Section (Option 1)
    hero_headline_1: "Your Bali Journey,",
    hero_headline_accent: "Your Way.",
    hero_headline_2: "Private Rides and Island Adventures.",
    hero_subheadline:
      "Discover Bali with private rides, beautiful destinations, and unforgettable adventures. From comfortable family travel to exciting outdoor activities, make every moment in Bali yours.",
    hero_cta_pill: "Explore Our Services",
    hero_cta_wa_subtle: "Chat on WhatsApp",

    // Section 1: Vehicle Rental
    label_fleet: "VEHICLE RENTAL",
    cars_title: "The Right Ride for Every Journey.",
    cars_title_1: "The Right Ride for",
    cars_title_accent: "Every Journey.",
    cars_subtitle:
      "Choose from comfortable family cars, spacious minibuses, and premium vehicles for your Bali travels.",
    cars_filter_all: "All Vehicles",
    cars_filter_family: "Family Cars",
    cars_filter_van: "Vans & Minibuses",
    cars_filter_premium: "VIP Luxury",
    cars_duration_note: "Rental duration: 8 to 10 hours per day",
    cars_included_note: "Price includes: vehicle, private driver, and fuel",
    cars_overtime_note:
      "Overtime rate: 10% of daily vehicle price per additional hour.",
    cars_spec_duration_label: "Duration",
    cars_spec_duration_val: "8–10 Hours / Day",
    cars_spec_included_label: "Included",
    cars_spec_included_val: "Vehicle, Private Driver & Fuel",
    cars_spec_overtime_label: "Overtime",
    cars_spec_overtime_val: "10% / Additional Hour",
    cars_passengers: "passengers",
    cars_sar: "SAR",
    cars_book_now: "Book Now",
    cars_per_day: "Day",
    cars_seats: "Seats",
    cars_chauffeur_fuel: "Driver & Fuel Included",
    cars_duration_short: "8-10 Hours",
    cars_top_rated: "Top Choice",
    cars_overtime_short: "Overtime 10%/hr",
    cars_book_wa: "Inquire via WhatsApp",
    cars_cta_fleet: "Explore Our Fleet",
    cars_photos_count: "Photos",
    cars_video_badge: "Video",
    cars_open_gallery: "Photos & Video",
    cars_close_gallery: "Close gallery",
    cars_prev_media: "Previous",
    cars_next_media: "Next",
    cars_video_label: "Cabin Video",
    cars_view_details: "View Details",
    cars_badge_family: "Family MPV",
    cars_badge_van: "Touring Van",
    cars_badge_premium: "VIP Luxury",

    // Section 2: Tourism Activities
    label_activities: "TOURISM ACTIVITIES",
    activities_title: "Make Room for Adventure.",
    activities_title_1: "Make Room for",
    activities_title_accent: "Adventure.",
    activities_subtitle:
      "Take on Bali's rivers, jungle trails, and ocean activities. Find an adventure that fits your travel plans.",
    activities_tab_rafting: "Rafting & Flying Fox",
    activities_tab_atv: "ATV Adventure",
    activities_tab_watersport: "Water Sports",
    badge_rafting: "Rafting",
    badge_flying_fox: "Flying Fox",
    activities_per_person: "person",
    activities_book_now: "Book Now",
    watersport_title: "Water Sports: Tanjung Benoa",
    watersport_note: "Packages include life vest, gear, and certified guide",
    watersport_filter_all: "All Packages",
    watersport_rides_unit: "Rides",
    package_prefix: "Package",
    activity_rafting_title: "BMW River Rafting",
    activity_flying_fox_title: "Flying Fox Zipline",
    activity_atv_single_15_title: "ATV Single: 1.5 Hours",
    activity_atv_single_1_title: "ATV Single: 1 Hour",
    activity_atv_tandem_15_title: "ATV Tandem: 1.5 Hours",
    activity_atv_tandem_1_title: "ATV Tandem: 1 Hour",
    inc_private_boat: "Private Boat",
    inc_2_hours: "2-Hour Journey",
    inc_meal_drink: "Meal & Drinks",
    inc_towel: "Towel",
    inc_safety_gear: "Safety Gear",
    inc_instructor: "Certified Instructor",
    inc_single_bike: "Single ATV Bike",
    inc_tandem_bike: "Tandem ATV Bike",
    inc_boots: "Waterproof Boots",
    tier_min_2: "Min. 2 persons",
    tier_group_3_6: "Group 3 to 6 persons",
    tier_per_person: "Per person",
    tier_tandem_group_raw: "Group 2 to 6 persons",
    activities_cta_explore: "Explore Activities",

    // Section 3: Why Choose SYABAB
    label_about_syabab: "WHY CHOOSE SYABAB",
    why_choose_title: "Your Trip, Made Simpler.",
    why_choose_desc:
      "Discover vehicle options for different group sizes, with driver and fuel included in listed rental prices. Contact us directly to discuss your travel plans.",
    about_split_text:
      "Discover vehicle options for different group sizes, with driver and fuel included in listed rental prices. Contact us directly to discuss your travel plans.",
    bento_card1_title: "Your Trip, Made Simpler.",
    bento_card1_desc:
      "Discover vehicle options for different group sizes, with driver and fuel included in listed rental prices. Contact us directly to discuss your travel plans.",
    bento_card1_check1: "Driver and fuel included in all listed rental prices",
    bento_card1_check2: "8 to 10 hours daily service with clear overtime terms",
    bento_card1_check3: "Clean, air-conditioned vehicles for 5 to 15 passengers",
    bento_card1_cta: "Chat on WhatsApp",
    bento_card2_badge: "Daily Service",
    bento_card2_title: "Private Island Travel & Island Activities",
    bento_card3_title: "7 Vehicle Models & 12+ Activity Packages",
    bento_card3_sub: "From compact family MPVs to passenger vans and Tanjung Benoa water sports",
    bento_stat_adventure: "Rafting, ATV & Water Sports",
    bento_stat_family: "Family MPVs (Avanza, Innova)",
    bento_stat_luxury: "Passenger Vans & VIP (Hiace, Alphard)",

    // Stat Row
    stat_val_1: "8-10 Hours",
    stat_label_1: "Daily Usage Time",
    stat_val_2: "15 Seats",
    stat_label_2: "Max Group Capacity",
    stat_val_3: "7 Models",
    stat_label_3: "Clean Vehicle Options",
    stat_val_4: "100%",
    stat_label_4: "Driver & Fuel Included",

    // Featured Highlights / Popular Tours
    label_your_journey: "FEATURED PICKS",
    section_popular_tours_1: "Popular",
    section_popular_tours_accent: "Daily Rentals",
    section_popular_tours_2: "& Activities",
    carousel_view_more: "View Full Fleet",
    carousel_from_sar: "From",
    carousel_explore_btn: "Explore",

    // Tour Routes by Region
    tours_title_1: "Bali Tour Routes",
    tours_title_accent: "by Region.",
    tours_subtitle:
      "Explore curated stops across five Bali regions for your 8–10 hour private chauffeur day.",
    tours_stops_label: "Suggested Stops",
    tours_itinerary_heading: "Highlights & Stops in This Area",
    tours_daily_limit_label: "Max 5 stops / day",
    tours_daily_limit_note:
      "Choose up to 5 places for a 1-day tour (8–10 hours), as time doesn't allow visiting every stop on the list.",
    tours_car_note: "Pair with any private car rental (8–10 hours, driver & fuel included)",
    tours_view_cars: "View Cars",
    tours_view_price: "Pricing",
    tours_cta_wa: "Ask About This Route on WhatsApp",

    // Testimonials / Customer Stories
    label_testimonials: "GUEST STORIES",
    section_testi_1: "Real Moments with",
    section_testi_accent: "Our Guests.",
    section_testi_sub:
      "Memories and authentic highlights from travelers and families exploring Bali with SYABAB's private chauffeurs.",
    story_badge: "Guest Story",
    story_view_photo: "View Photo",
    story_close: "Close",

    // Editorial Promo
    promo_badge: "DAILY PRIVATE TOURS",
    promo_title: "Plan Your Daily Bali Itinerary With Us",
    promo_title_1: "Plan Your Daily",
    promo_title_accent: "Bali Itinerary.",
    promo_text_1:
      "Whether you are heading north to the water temples and rice terraces of Bedugul or south to the beaches of Nusa Dua and Uluwatu, your private driver takes care of the road.",
    promo_text_2:
      "Combine your daily car hire with river rafting, quad biking, or water sports at clear, transparent rates. Send us your dates and passenger count to confirm your plans.",
    promo_cta: "Consult via WhatsApp",

    // About Us (Footer Area)
    about_title: "About SYABAB Bali",
    about_title_1: "About",
    about_title_accent: "SYABAB Bali.",
    about_description_1:
      "SYABAB Bali Tour & Travel organizes private car rentals and outdoor activity bookings across Bali. We work directly with local operators for river rafting, ATV tracks, and water sports.",
    about_description_2:
      "All vehicle rentals include a private driver, fuel, and standard daily hours with transparent pricing. We answer your questions directly on WhatsApp to help you plan your itinerary before you arrive.",
    about_map_placeholder:
      "Perumahan Pondok Citra Residence, Jl. Gn. Sari / Jl. Pulau Galang, Pemogan - Denpasar Selatan, Bali",
    about_map_cta: "Open in Google Maps",

    // Contact
    contact_title: "Contact Us Directly on WhatsApp",
    contact_title_1: "Contact Us Directly",
    contact_title_accent: "on WhatsApp.",
    contact_subtitle:
      "Message us your travel dates, group size, and preferred car or activities. We will confirm availability and pricing promptly.",
    contact_phone_label: "Direct Phone:",
    contact_wa_cta: "Start WhatsApp Chat Now",

    // Footer
    footer_quick_links: "Quick Navigation",
    footer_services: "Our Services",
    footer_rights: "All rights reserved. SYABAB Bali Tour & Travel.",
  },
  id: {
    // Navigation
    nav_home: "Beranda",
    nav_cars: "Sewa Mobil",
    nav_activities: "Aktivitas",
    nav_tours: "Rute Tour",
    nav_about: "Tentang Kami",
    nav_contact: "Kontak",
    nav_cta_wa: "WhatsApp",

    // Hero Section
    hero_headline_1: "Perjalanan Bali,",
    hero_headline_accent: "Sesuai Gaya Anda.",
    hero_headline_2: "Mobil Privat & Petualangan Pulau.",
    hero_subheadline:
      "Jelajahi Bali dengan kendaraan privat yang nyaman, destinasi indah, dan aktivitas seru. Dari wisata keluarga santai hingga petualangan alam, nikmati setiap momen di Bali.",
    hero_cta_pill: "Lihat Layanan Kami",
    hero_cta_wa_subtle: "Chat via WhatsApp",

    // Section 1: Vehicle Rental
    label_fleet: "SEWA KENDARAAN",
    cars_title: "Pilihan Mobil Tepat untuk Setiap Perjalanan.",
    cars_title_1: "Pilihan Mobil Tepat untuk",
    cars_title_accent: "Setiap Perjalanan.",
    cars_subtitle:
      "Pilih dari mobil keluarga yang nyaman, minibus rombongan yang lega, hingga kendaraan VIP mewah untuk perjalanan Anda di Bali.",
    cars_filter_all: "Semua Mobil",
    cars_filter_family: "Mobil Keluarga",
    cars_filter_van: "Van & Minibus",
    cars_filter_premium: "VIP Luxury",
    cars_duration_note: "Durasi pemakaian: 8 sampai 10 jam per hari",
    cars_included_note: "Harga sudah termasuk: mobil, supir, dan BBM",
    cars_overtime_note:
      "Biaya overtime: 10% dari harga sewa mobil harian per jam tambahan.",
    cars_spec_duration_label: "Durasi",
    cars_spec_duration_val: "8–10 Jam / Hari",
    cars_spec_included_label: "Sudah Termasuk",
    cars_spec_included_val: "Mobil, Supir Privat & BBM",
    cars_spec_overtime_label: "Overtime",
    cars_spec_overtime_val: "10% / Jam Tambahan",
    cars_passengers: "penumpang",
    cars_sar: "Rp",
    cars_book_now: "Pesan Sekarang",
    cars_per_day: "Hari",
    cars_seats: "Penumpang",
    cars_chauffeur_fuel: "Termasuk Supir & BBM",
    cars_duration_short: "8–10 Jam",
    cars_top_rated: "Pilihan Favorit",
    cars_overtime_short: "Overtime 10%/jam",
    cars_book_wa: "Tanya via WhatsApp",
    cars_cta_fleet: "Lihat Armada Kami",
    cars_photos_count: "Foto",
    cars_video_badge: "Video",
    cars_open_gallery: "Foto & Video",
    cars_close_gallery: "Tutup galeri",
    cars_prev_media: "Sebelumnya",
    cars_next_media: "Berikutnya",
    cars_video_label: "Video Kabin",
    cars_view_details: "Lihat Detail",
    cars_badge_family: "MPV Keluarga",
    cars_badge_van: "Van Wisata",
    cars_badge_premium: "VIP Luxury",

    // Section 2: Tourism Activities
    label_activities: "AKTIVITAS WISATA",
    activities_title: "Waktunya Berpetualang.",
    activities_title_1: "Waktunya",
    activities_title_accent: "Berpetualang.",
    activities_subtitle:
      "Nikmati serunya arung jeram sungai Bali, jalur ATV hutan, dan permainan air di Tanjung Benoa sesuai rencana liburan Anda.",
    activities_tab_rafting: "Rafting & Flying Fox",
    activities_tab_atv: "ATV Adventure",
    activities_tab_watersport: "Water Sports",
    badge_rafting: "Rafting",
    badge_flying_fox: "Flying Fox",
    activities_per_person: "orang",
    activities_book_now: "Pesan Sekarang",
    watersport_title: "Water Sports: Tanjung Benoa",
    watersport_note: "Paket sudah termasuk pelampung, peralatan, dan pemandu",
    watersport_filter_all: "Semua Paket",
    watersport_rides_unit: "Permainan",
    package_prefix: "Paket",
    activity_rafting_title: "BMW River Rafting",
    activity_flying_fox_title: "Flying Fox Zipline",
    activity_atv_single_15_title: "ATV Single: 1,5 Jam",
    activity_atv_single_1_title: "ATV Single: 1 Jam",
    activity_atv_tandem_15_title: "ATV Tandem: 1,5 Jam",
    activity_atv_tandem_1_title: "ATV Tandem: 1 Jam",
    inc_private_boat: "Private Boat",
    inc_2_hours: "Perjalanan 2 Jam",
    inc_meal_drink: "Makan & Minum",
    inc_towel: "Handuk",
    inc_safety_gear: "Perlengkapan Keamanan",
    inc_instructor: "Instruktur Berpengalaman",
    inc_single_bike: "1 Motor 1 Orang",
    inc_tandem_bike: "1 Motor 2 Orang",
    inc_boots: "Sepatu Boot",
    tier_min_2: "Min. 2 orang",
    tier_group_3_6: "Grup 3–6 orang",
    tier_per_person: "Per orang",
    tier_tandem_group_raw: "Grup 2–6 orang",
    activities_cta_explore: "Lihat Aktivitas",

    // Section 3: Why Choose SYABAB
    label_about_syabab: "KENAPA MEMILIH SYABAB",
    why_choose_title: "Liburan Bali Lebih Praktis.",
    why_choose_desc:
      "Pilihan kendaraan untuk berbagai ukuran rombongan dengan harga sudah termasuk supir dan BBM. Hubungi kami langsung untuk mengatur rencana perjalanan Anda.",
    about_split_text:
      "Pilihan kendaraan untuk berbagai ukuran rombongan dengan harga sudah termasuk supir dan BBM. Hubungi kami langsung untuk mengatur rencana perjalanan Anda.",
    bento_card1_title: "Liburan Bali Lebih Praktis.",
    bento_card1_desc:
      "Pilihan kendaraan untuk berbagai ukuran rombongan dengan harga sudah termasuk supir dan BBM. Hubungi kami langsung untuk mengatur rencana perjalanan Anda.",
    bento_card1_check1: "Harga sewa mobil sudah termasuk supir privat dan BBM",
    bento_card1_check2: "Pemakaian 8–10 jam per hari dengan aturan overtime jelas",
    bento_card1_check3: "Kendaraan bersih ber-AC untuk 5 hingga 15 penumpang",
    bento_card1_cta: "Chat via WhatsApp",
    bento_card2_badge: "Layanan Harian",
    bento_card2_title: "Transportasi Privat & Aktivitas Wisata Bali",
    bento_card3_title: "7 Pilihan Mobil & 12+ Paket Aktivitas",
    bento_card3_sub: "Dari MPV keluarga hingga van wisata dan water sports Tanjung Benoa",
    bento_stat_adventure: "Rafting, ATV & Water Sports",
    bento_stat_family: "MPV Keluarga (Avanza, Innova)",
    bento_stat_luxury: "Van & VIP (Hiace, Alphard)",

    // Stat Row
    stat_val_1: "8–10 Jam",
    stat_label_1: "Durasi Sewa Harian",
    stat_val_2: "15 Kursi",
    stat_label_2: "Kapasitas Grup Maksimal",
    stat_val_3: "7 Model",
    stat_label_3: "Pilihan Mobil Terawat",
    stat_val_4: "100%",
    stat_label_4: "Termasuk Supir & BBM",

    // Featured Highlights / Popular Tours
    label_your_journey: "LAYANAN UNGGULAN",
    section_popular_tours_1: "Pilihan Populer",
    section_popular_tours_accent: "Sewa Mobil",
    section_popular_tours_2: "& Aktivitas Bali",
    carousel_view_more: "Lihat Semua Mobil",
    carousel_from_sar: "Mulai",
    carousel_explore_btn: "Lihat",

    // Tour Routes by Region
    tours_title_1: "Rute Tour Bali",
    tours_title_accent: "per Wilayah.",
    tours_subtitle:
      "Jelajahi rekomendasi destinasi di lima wilayah Bali untuk perjalanan harian 8–10 jam bersama supir pribadi Anda.",
    tours_stops_label: "Rekomendasi Tempat",
    tours_itinerary_heading: "Daftar Destinasi di Wilayah Ini",
    tours_daily_limit_label: "Maks. 5 tempat / hari",
    tours_daily_limit_note:
      "Untuk 1 hari tour (8–10 jam), maksimal sekitar 5 tempat yang dapat dikunjungi karena waktu yang terbatas tidak memungkinkan mengunjungi semuanya.",
    tours_car_note: "Bisa digabung dengan pilihan mobil harian (8–10 jam, termasuk supir & BBM)",
    tours_view_cars: "Lihat Mobil",
    tours_view_price: "Cek Harga",
    tours_cta_wa: "Tanya Rute Ini via WhatsApp",

    // Testimonials / Customer Stories
    label_testimonials: "MOMEN TAMU",
    section_testi_1: "Momen Nyata Bersama",
    section_testi_accent: "Tamu Kami.",
    section_testi_sub:
      "Dokumentasi perjalanan keluarga dan wisatawan yang menjelajahi Bali dengan nyaman bersama tim SYABAB Bali.",
    story_badge: "Momen Tamu",
    story_view_photo: "Lihat Foto",
    story_close: "Tutup",

    // Editorial Promo
    promo_badge: "TOUR HARIAN PRIVAT",
    promo_title: "Susun Jadwal Liburan Bali Bersama Kami",
    promo_title_1: "Susun Jadwal",
    promo_title_accent: "Liburan Bali.",
    promo_text_1:
      "Baik menjelajahi danau dan pegunungan Bedugul di utara maupun pantai Nusa Dua dan Kuta di selatan, supir pribadi kami siap mengantar perjalanan Anda.",
    promo_text_2:
      "Gabungkan sewa mobil harian dengan paket rafting, ATV, atau water sports dengan harga transparan. Kirim tanggal dan jumlah peserta Anda untuk konfirmasi.",
    promo_cta: "Konsultasi via WhatsApp",

    // About Us
    about_title: "Tentang SYABAB Bali",
    about_title_1: "Tentang",
    about_title_accent: "SYABAB Bali.",
    about_description_1:
      "SYABAB Bali Tour & Travel menyediakan layanan sewa mobil privat dengan supir serta koordinasi aktivitas wisata di Bali. Kami bekerja sama langsung dengan operator lokal untuk rafting, ATV, dan water sports.",
    about_description_2:
      "Setiap harga sewa kendaraan sudah termasuk supir pribadi, BBM, dan durasi pemakaian harian yang transparan. Hubungi kami langsung di WhatsApp untuk menyusun rencana liburan Anda sebelum tiba di Bali.",
    about_map_placeholder:
      "Perumahan Pondok Citra Residence, Jl. Gn. Sari / Jl. Pulau Galang, Pemogan - Denpasar Selatan, Bali",
    about_map_cta: "Buka di Google Maps",

    // Contact
    contact_title: "Hubungi Kami Langsung di WhatsApp",
    contact_title_1: "Hubungi Kami Langsung",
    contact_title_accent: "di WhatsApp.",
    contact_subtitle:
      "Kirimkan tanggal perjalanan, jumlah penumpang, dan mobil atau aktivitas yang diinginkan. Tim kami akan segera mengonfirmasi ketersediaan dan harga.",
    contact_phone_label: "Nomor WhatsApp:",
    contact_wa_cta: "Mulai Chat WhatsApp Sekarang",

    // Footer
    footer_quick_links: "Navigasi Cepat",
    footer_services: "Layanan Kami",
    footer_rights: "Hak cipta dilindungi. SYABAB Bali Tour & Travel.",
  },
};
