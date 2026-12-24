export interface ProductVariant {
  label: string;
  price: number;
  originalPrice?: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  petType: "anjing" | "kucing" | "semua";
  lifeStage?: "junior" | "adult" | "semua";
  category: string;
  badgeType: "SALE" | "DEAL" | "BARU";
  discountPercent: number;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryLabel: "Kirim Instan 2 Jam" | "Sampai Besok";
  description: string;
  highlights: string[];
  variants: ProductVariant[];
  section: "hot-deals" | "new-arrivals" | "bestsellers";
}

export interface MonthlyPickItem {
  id: string;
  label: string;
  type: "badge" | "photo";
  badgeText?: string;
  badgeBg?: "blue" | "orange" | "orange-dark";
  image?: string;
  filterTag: string;
}

export interface ExpertArticle {
  id: string;
  tag: string;
  tagColor: "blue" | "orange";
  title: string;
  author: string;
  readTime: string;
  image: string;
  summary: string;
  tips: string[];
}

export const JABODETABEK_AREAS = [
  "Jakarta Selatan",
  "Jakarta Pusat",
  "Jakarta Barat",
  "Jakarta Utara",
  "Jakarta Timur",
  "Tangerang Selatan",
  "Kota Tangerang",
  "Depok",
  "Bekasi",
  "Bogor",
] as const;

export const NAV_ITEMS = [
  { label: "BERANDA", mobileLabel: "Beranda", href: "/" },
  { label: "ANJING", mobileLabel: "Anjing", href: "/anjing" },
  { label: "KUCING", mobileLabel: "Kucing", href: "/kucing" },
  { label: "KESEHATAN & VITAMIN", mobileLabel: "Kesehatan", href: "/kesehatan" },
  { label: "PROMO SPESIAL", mobileLabel: "Promo", href: "/promo" },
  { label: "PRODUK BARU", mobileLabel: "Terbaru", href: "/produk-baru" },
  { label: "BRAND RESMI", mobileLabel: "Brand", href: "/brand" },
] as const;

export const HERO_SLIDES = [
  {
    id: "paw-fest-1212",
    type: "pawfest" as const,
    stickerTop: "Hemat s/d",
    stickerBig: "25%",
    stickerBottom: "produk terlaris",
    headlineTop: "12.12",
    headlineBottom: "paw fest",
    footnote: "*Produk pilihan & stok terbatas",
    ctaLabel: "belanja sekarang",
    ctaHref: "/promo",
    bgImage: "/images/hero-1212-pawfest.png",
  },
  {
    id: "instant-delivery",
    type: "campaign" as const,
    badge: "PENGIRIMAN EKSPRES JABODETABEK",
    title: "Kehabisan Pakan atau Pasir? Sampai dalam 2 Jam!",
    subtitle:
      "Pesan sebelum pukul 19.00 WIB dengan GoSend / GrabExpress Instant. Gratis ongkir otomatis untuk transaksi mulai Rp 250.000.",
    ctaLabel: "cek produk instan",
    ctaHref: "/produk-baru",
    accentImage: "/images/banner-puppy.jpg",
    theme: "blue" as const,
  },
  {
    id: "home-grooming-vet",
    type: "campaign" as const,
    badge: "LAYANAN PANGGILAN KE RUMAH",
    title: "Home Grooming Bebas Stres & Konsultasi Dokter Hewan",
    subtitle:
      "Tim groomer tersertifikasi dan dokter hewan Pawland siap datang ke rumah Anda dengan peralatan steril berstandar klinik.",
    ctaLabel: "jadwalkan sekarang",
    ctaHref: "/layanan",
    accentImage: "/images/expert-home-grooming.jpg",
    theme: "navy" as const,
  },
];

export const MONTHLY_PICKS: MonthlyPickItem[] = [
  {
    id: "pick-20off",
    label: "Order Pertama 20% Off",
    type: "badge",
    badgeText: "20%",
    badgeBg: "blue",
    filterTag: "SALE",
  },
  {
    id: "pick-bestseller",
    label: "Terlaris",
    type: "photo",
    image: "/images/prod-kitten-kibble.jpg",
    filterTag: "bestsellers",
  },
  {
    id: "pick-dryfood",
    label: "Dry Food",
    type: "photo",
    image: "/images/prod-dog-kibble-gold.jpg",
    filterTag: "Makanan Kering",
  },
  {
    id: "pick-wetfood",
    label: "Wet Food",
    type: "photo",
    image: "/images/prod-lifecat-cans.svg",
    filterTag: "Makanan Basah",
  },
  {
    id: "pick-treats",
    label: "Snack & Treats",
    type: "photo",
    image: "/images/prod-jerhigh.svg",
    filterTag: "Snack & Treats",
  },
  {
    id: "pick-clearance",
    label: "Cuci Gudang",
    type: "badge",
    badgeText: "50%",
    badgeBg: "orange",
    filterTag: "DEAL",
  },
  {
    id: "pick-litter",
    label: "Pasir Kucing",
    type: "photo",
    image: "/images/prod-cat-litter.svg",
    filterTag: "Pasir & Higienis",
  },
  {
    id: "pick-toys",
    label: "Mainan Seru",
    type: "photo",
    image: "/images/prod-kong-toy.svg",
    filterTag: "Mainan",
  },
  {
    id: "pick-vitamins",
    label: "Vitamin & Obat",
    type: "photo",
    image: "/images/prod-ear-cleanser.jpg",
    filterTag: "Kesehatan",
  },
  {
    id: "pick-bundling",
    label: "Paket Bundling",
    type: "badge",
    badgeText: "HEMAT",
    badgeBg: "blue",
    filterTag: "SALE",
  },
  {
    id: "pick-grooming",
    label: "Grooming",
    type: "photo",
    image: "/images/expert-home-grooming.jpg",
    filterTag: "Grooming",
  },
  {
    id: "pick-under25",
    label: "Di Bawah Rp 25rb",
    type: "badge",
    badgeText: "25rb",
    badgeBg: "orange-dark",
    filterTag: "under-25000",
  },
];

export const PRODUCTS: ProductItem[] = [
  // === SECTION 08: Brand Populer, Harga Terbaik ===
  {
    id: "rc-kitten",
    slug: "royal-canin-kitten-makanan-kering-anak-kucing",
    name: "Royal Canin Kitten Makanan Kering Anak Kucing",
    brand: "ROYAL CANIN",
    petType: "kucing",
    category: "Makanan Kering",
    badgeType: "SALE",
    discountPercent: 21,
    image: "/images/prod-kitten-kibble.jpg",
    rating: 5.0,
    reviewCount: 188,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Nutrisi seimbang khusus anak kucing usia 4–12 bulan untuk mendukung sistem imun alami, pencernaan sehat (L.I.P & prebiotik), serta pertumbuhan tulang optimal.",
    highlights: ["Usia 4–12 Bulan", "Dukungan Imun & Pencernaan", "100% Segel Resmi Royal Canin"],
    section: "hot-deals",
    variants: [
      { label: "2 KG", price: 285_000, originalPrice: 360_000 },
      { label: "10 KG", price: 1_266_000, originalPrice: 1_603_500 },
    ],
  },
  {
    id: "whiskas-pouch-tuna",
    slug: "whiskas-pouch-wet-food-tuna-salmon-80gr",
    name: "Whiskas Pouch Wet Food Tuna & Salmon 80gr",
    brand: "whiskas",
    petType: "kucing",
    category: "Makanan Basah",
    badgeType: "SALE",
    discountPercent: 20,
    image: "/images/prod-wet-pouch.jpg",
    rating: 4.9,
    reviewCount: 342,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Potongan ikan tuna & salmon segar dalam saus lezat kaya Omega 3 & 6, Zinc, dan Taurin untuk kesehatan mata serta kilau bulu kucing dewasa.",
    highlights: ["Kaya Omega 3 & Taurin", "Tekstur Lembut Mudah Dicerna", "Kemasan Praktis Sekali Saji"],
    section: "hot-deals",
    variants: [
      { label: "4 POUCH", price: 32_000, originalPrice: 40_000 },
      { label: "12 PCS", price: 92_000, originalPrice: 118_000 },
    ],
  },
  {
    id: "rc-maxi-adult",
    slug: "royal-canin-maxi-adult-makanan-anjing-dewasa",
    name: "Royal Canin Maxi Adult Makanan Anjing Dewasa",
    brand: "ROYAL CANIN",
    petType: "anjing",
    category: "Makanan Kering",
    badgeType: "SALE",
    discountPercent: 21,
    image: "/images/prod-dog-kibble-gold.jpg",
    rating: 4.9,
    reviewCount: 141,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Formula khusus anjing ras besar (26–44 kg) usia 15 bulan ke atas. Menjaga kesehatan tulang & sendi serta daya cerna tinggi.",
    highlights: ["Glukosamin Pelindung Sendi", "Omega-3 EPA & DHA Kulit Sehat", "Kibble Khusus Rahang Besar"],
    section: "hot-deals",
    variants: [
      { label: "4 KG", price: 348_000, originalPrice: 440_000 },
      { label: "10 KG", price: 726_000, originalPrice: 919_500 },
    ],
  },
  {
    id: "proplan-puppy-large",
    slug: "pro-plan-puppy-large-breed-formula-ayam",
    name: "Pro Plan Puppy Large Breed Formula Ayam",
    brand: "PRO PLAN",
    petType: "anjing",
    category: "Makanan Kering",
    badgeType: "DEAL",
    discountPercent: 17,
    image: "/images/prod-puppy-pro.jpg",
    rating: 4.8,
    reviewCount: 198,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Diperkaya Kolostrum alami terbukti meningkatkan daya tahan tubuh anak anjing ras besar dan DHA untuk perkembangan otak & penglihatan.",
    highlights: ["Mengandung Kolostrum Alami", "Daging Ayam Asli Bahan #1", "Tanpa Pewarna Buatan"],
    section: "hot-deals",
    variants: [
      { label: "2.5 KG", price: 330_000, originalPrice: 398_000 },
      { label: "7 KG", price: 845_000, originalPrice: 1_020_000 },
    ],
  },
  {
    id: "bolt-cat-tuna",
    slug: "bolt-cat-dry-food-kibble-tuna-donat",
    name: "Bolt Cat Dry Food Kibble Tuna Donat",
    brand: "BOLT",
    petType: "kucing",
    category: "Makanan Kering",
    badgeType: "SALE",
    discountPercent: 13,
    image: "/images/prod-bolt-tuna.svg",
    rating: 4.9,
    reviewCount: 512,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Pakan harian favorit kucing dengan bentuk kibble donat renyah, mengurangi risiko FLUTD (saluran kemih) dan membuat bulu halus berkilau.",
    highlights: ["Kibble Bentuk Donat Favorit", "pH Urin Terkontrol (FLUTD Care)", "Bebas Babi (Pork-Free)"],
    section: "hot-deals",
    variants: [
      { label: "800 GR", price: 17_500, originalPrice: 20_000 },
      { label: "8 KG", price: 162_000, originalPrice: 186_000 },
    ],
  },
  {
    id: "jerhigh-chicken-strip",
    slug: "jerhigh-strip-rasa-ayam-camilan-lembut-anjing",
    name: "JerHigh Strip Rasa Ayam Camilan Lembut Anjing",
    brand: "JERHIGH",
    petType: "anjing",
    category: "Snack & Treats",
    badgeType: "DEAL",
    discountPercent: 25,
    image: "/images/prod-jerhigh.svg",
    rating: 4.8,
    reviewCount: 230,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Camilan lembut dari 100% dada ayam asli berkualitas human-grade, dipanggang perlahan dengan Vitamin E untuk energi dan latihan harian.",
    highlights: ["100% Dada Ayam Asli", "Tekstur Empuk Mudah Dipotong", "Kemasan Ziplock Higienis"],
    section: "hot-deals",
    variants: [
      { label: "70 GR", price: 36_000, originalPrice: 48_000 },
      { label: "150 GR", price: 69_000, originalPrice: 89_000 },
    ],
  },

  // === SECTION 10: Produk Terbaru ===
  {
    id: "chester-cat-800",
    slug: "chester-cat-food-tuna-salmon-800gr",
    name: "Chester Cat Food Tuna & Salmon 800gr",
    brand: "Chester",
    petType: "kucing",
    category: "Makanan Kering",
    badgeType: "BARU",
    discountPercent: 13,
    image: "/images/prod-chester.png",
    rating: 4.8,
    reviewCount: 128,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Nutrisi lengkap harga ekonomis dengan ekstrak Yucca untuk mengurangi bau kotoran kucing serta vitamin esensial harian.",
    highlights: ["Ekstrak Yucca Anti-Bau", "Protein Ikan Tuna Pilihan", "Freshpack Higienis 800gr"],
    section: "new-arrivals",
    variants: [
      { label: "800 GR", price: 16_500, originalPrice: 19_000 },
      { label: "5 PACK", price: 79_000, originalPrice: 95_000 },
    ],
  },
  {
    id: "lifecat-kaleng-400",
    slug: "life-cat-kaleng-makanan-basah-all-varian",
    name: "Life Cat Kaleng Makanan Basah All Varian",
    brand: "LIFE CAT",
    petType: "kucing",
    category: "Makanan Basah",
    badgeType: "BARU",
    discountPercent: 16,
    image: "/images/prod-lifecat-cans.svg",
    rating: 4.9,
    reviewCount: 295,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Makanan basah grain-free dari potongan ikan utuh (Tuna, Salmon, Chicken) kaya hidrasi untuk anak kucing maupun kucing dewasa.",
    highlights: ["100% Grain-Free Tanpa Pengawet", "Tinggi Air Cegah Dehidrasi", "Aroma Segar Disukai Kucing"],
    section: "new-arrivals",
    variants: [
      { label: "400 GR", price: 13_500, originalPrice: 16_000 },
      { label: "6 KALENG", price: 78_000, originalPrice: 96_000 },
    ],
  },
  {
    id: "virbac-epiotic",
    slug: "virbac-epi-otic-pembersih-telinga-anabul",
    name: "Virbac Epi-Otic Pembersih Telinga Anabul",
    brand: "Virbac",
    petType: "semua",
    category: "Kesehatan",
    badgeType: "BARU",
    discountPercent: 12,
    image: "/images/prod-ear-cleanser.jpg",
    rating: 4.9,
    reviewCount: 164,
    deliveryLabel: "Sampai Besok",
    description:
      "Cairan pembersih telinga pH netral rekomendasi dokter hewan dengan teknologi glycotechnology yang mengangkat kotoran & mencegah jamur telinga.",
    highlights: ["Formula Non-Iritasi Alkohol 0%", "Aman untuk Anjing & Kucing", "Anti-Bau & Anti-Bakteri"],
    section: "new-arrivals",
    variants: [{ label: "125 ML", price: 162_000, originalPrice: 185_000 }],
  },
  {
    id: "ceva-logic-dental",
    slug: "ceva-logic-oral-hygiene-gel-pasta-gigi-enzimatik",
    name: "Ceva Logic Oral Hygiene Gel Pasta Gigi Enzimatik",
    brand: "Ceva",
    petType: "semua",
    category: "Kesehatan",
    badgeType: "BARU",
    discountPercent: 0,
    image: "/images/prod-dental-gel.jpg",
    rating: 4.8,
    reviewCount: 92,
    deliveryLabel: "Sampai Besok",
    description:
      "Gel pembersih gigi multi-enzim rasa malt lezat yang menghambat plak dan karang gigi anabul bahkan tanpa perlu dibilas.",
    highlights: ["Termasuk Sikat Jari Lembut", "Aman Tertelan Tanpa Bilas", "Cegah Bau Mulut & Karang Gigi"],
    section: "new-arrivals",
    variants: [{ label: "70 GR", price: 145_000 }],
  },
  {
    id: "malaseb-shampoo",
    slug: "malaseb-medicated-anti-fungal-shampoo",
    name: "Malaseb Medicated Anti-Fungal Shampoo",
    brand: "Malaseb",
    petType: "semua",
    category: "Grooming",
    badgeType: "DEAL",
    discountPercent: 18,
    image: "/images/prod-medicated-shampoo.jpg",
    rating: 4.9,
    reviewCount: 274,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Sampo terapi medis standar klinik hewan untuk mengatasi ringworm, jamur, ketombe, dan dermatitis bakteri pada anjing & kucing.",
    highlights: ["Standar Terapi Dokter Hewan", "Atasi Jamur & Gatal Kulit", "Bebas Pewangi Menyengat"],
    section: "new-arrivals",
    variants: [{ label: "250 ML", price: 189_000, originalPrice: 230_000 }],
  },
  {
    id: "pawland-fresh-wipes",
    slug: "pawland-fresh-wipes-ekstrak-chamomile",
    name: "Pawland Fresh Wipes Ekstrak Chamomile",
    brand: "Pawland Care",
    petType: "semua",
    category: "Grooming",
    badgeType: "SALE",
    discountPercent: 22,
    image: "/images/prod-pet-wipes.jpg",
    rating: 4.9,
    reviewCount: 418,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Tisu basah tebal ekstra lembut dengan ekstrak Chamomile & Aloe Vera organik, aman dijilat untuk membersihkan telapak kaki, wajah, dan bulu.",
    highlights: ["Hypoallergenic & Alcohol-Free", "Tutup Flip-Top Anti Kering", "Aman untuk Area Mata & Paw"],
    section: "new-arrivals",
    variants: [
      { label: "100 LBR", price: 35_000, originalPrice: 45_000 },
      { label: "3 PACK", price: 96_000, originalPrice: 135_000 },
    ],
  },

  // === SECTION 14: Terlaris Anjing & Kucing ===
  {
    id: "rc-indoor-27",
    slug: "royal-canin-indoor-27-pakan-kucing-dewasa",
    name: "Royal Canin Indoor 27 Pakan Kucing Dewasa",
    brand: "ROYAL CANIN",
    petType: "kucing",
    category: "Makanan Kering",
    badgeType: "SALE",
    discountPercent: 20,
    image: "/images/prod-rc-indoor.svg",
    rating: 5.0,
    reviewCount: 426,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Dirancang khusus untuk kucing rumahan usia 1–7 tahun: mengurangi bau feses hingga 60%, mengontrol hairball, dan menjaga berat badan ideal.",
    highlights: ["Kurangi Bau Kotoran Signifikan", "Serat Alami Anti-Hairball", "Kalori Terukur Kucing Indoor"],
    section: "bestsellers",
    variants: [
      { label: "2 KG", price: 240_000, originalPrice: 300_000 },
      { label: "4 KG", price: 459_000, originalPrice: 575_000 },
    ],
  },
  {
    id: "whiskas-ocean-fish",
    slug: "whiskas-ocean-fish-dry-food-kucing-dewasa",
    name: "Whiskas Ocean Fish Dry Food Kucing Dewasa",
    brand: "whiskas",
    petType: "kucing",
    category: "Makanan Kering",
    badgeType: "SALE",
    discountPercent: 21,
    image: "/images/prod-bolt-tuna.svg",
    rating: 4.9,
    reviewCount: 389,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Kibble renyah di luar dengan isian krim lembut rasa ikan laut segar di dalam, lengkap dengan 41 nutrisi penting harian kucing aktif.",
    highlights: ["Pockets Renyah Isi Krim Ikan", "41 Nutrisi Esensial Lengkap", "Vitamin A & Taurin Penglihatan"],
    section: "bestsellers",
    variants: [
      { label: "1.2 KG", price: 64_700, originalPrice: 82_000 },
      { label: "3 KG", price: 154_000, originalPrice: 195_000 },
    ],
  },
  {
    id: "totw-high-prairie",
    slug: "taste-of-the-wild-high-prairie-grain-free-dog",
    name: "Taste of The Wild High Prairie Grain-Free Dog",
    brand: "Taste of the Wild",
    petType: "anjing",
    category: "Makanan Kering",
    badgeType: "DEAL",
    discountPercent: 20,
    image: "/images/prod-grainfree-dog.svg",
    rating: 5.0,
    reviewCount: 174,
    deliveryLabel: "Sampai Besok",
    description:
      "Resep grain-free premium dengan daging bison & rusa panggang asli, probiotik K9 Strain, serta antioksidan buah beri alami.",
    highlights: ["100% Grain-Free Roasted Bison", "Probiotik Aktif K9 Strain", "Cocok Anjing Pencernaan Sensitif"],
    section: "bestsellers",
    variants: [
      { label: "2 KG", price: 278_500, originalPrice: 348_000 },
      { label: "12 KG", price: 1_340_000, originalPrice: 1_675_000 },
    ],
  },
  {
    id: "pedigree-beef-veggies",
    slug: "pedigree-daging-sapi-sayuran-karung-hemat",
    name: "Pedigree Daging Sapi & Sayuran Karung Hemat",
    brand: "PEDIGREE",
    petType: "anjing",
    category: "Makanan Kering",
    badgeType: "SALE",
    discountPercent: 22,
    image: "/images/prod-pedigree-beef.svg",
    rating: 4.8,
    reviewCount: 512,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "5 tanda kesehatan baik dalam 6 minggu: kulit sehat, tulang kuat, pencernaan lancar, gigi bersih, dan otot padat berenergi.",
    highlights: ["Serat Sayuran & Protein Sapi", "Kemasan Hemat Ekonomis", "Teruji Waltham Petcare Institute"],
    section: "bestsellers",
    variants: [
      { label: "3 KG", price: 138_000, originalPrice: 176_000 },
      { label: "10 KG", price: 410_000, originalPrice: 525_000 },
    ],
  },
  {
    id: "dentastix-medium",
    slug: "dentastix-anjing-ras-sedang-pembersih-gigi",
    name: "Dentastix Anjing Ras Sedang Pembersih Gigi",
    brand: "PEDIGREE",
    petType: "anjing",
    category: "Snack & Treats",
    badgeType: "DEAL",
    discountPercent: 12,
    image: "/images/prod-dentastix.svg",
    rating: 4.9,
    reviewCount: 820,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Bentuk X unik dan tekstur abrasif lembut terbukti klinis mengurangi pembentukan karang gigi hingga 80% jika diberikan rutin setiap hari.",
    highlights: ["Kurangi Karang Gigi s/d 80%", "Rendah Lemak Tanpa Gula Tambahan", "Nafas Anjing Lebih Segar"],
    section: "bestsellers",
    variants: [
      { label: "ISI 7", price: 32_500, originalPrice: 37_000 },
      { label: "ISI 28", price: 77_500, originalPrice: 88_000 },
    ],
  },
  {
    id: "kong-classic-red",
    slug: "kong-classic-mainan-gigit-karet-alami-anjing",
    name: "KONG Classic Mainan Gigit Karet Alami Anjing",
    brand: "KONG",
    petType: "anjing",
    category: "Mainan",
    badgeType: "DEAL",
    discountPercent: 10,
    image: "/images/prod-kong-toy.svg",
    rating: 5.0,
    reviewCount: 419,
    deliveryLabel: "Kirim Instan 2 Jam",
    description:
      "Mainan pantul ikonik berbahan karet merah alami ultra-tahan gigitan, bisa diisi selai kacang atau snack untuk stimulasi mental anjing.",
    highlights: ["Karet Alami Made in USA", "Bisa Diisi Treat / Snack", "Direkomendasikan Pelatih Anjing"],
    section: "bestsellers",
    variants: [
      { label: "S", price: 189_000, originalPrice: 210_000 },
      { label: "M/L", price: 234_000, originalPrice: 260_000 },
    ],
  },
];

export const VALUE_TIERS = [
  {
    id: "under-25k",
    maxPrice: 25_000,
    topLabel: "Semua Di Bawah",
    priceLabel: "Rp 25rb",
    subtitle: "Snack, pouch, & mainan mini",
  },
  {
    id: "under-50k",
    maxPrice: 50_000,
    topLabel: "Semua Di Bawah",
    priceLabel: "Rp 50rb",
    subtitle: "Tisu basah, kaleng, & pasir",
  },
  {
    id: "under-100k",
    maxPrice: 100_000,
    topLabel: "Semua Di Bawah",
    priceLabel: "Rp 100rb",
    subtitle: "Pakan harian & sisir grooming",
  },
  {
    id: "under-150k",
    maxPrice: 150_000,
    topLabel: "Semua Di Bawah",
    priceLabel: "Rp 150rb",
    subtitle: "Shampoo medis & starter kit",
  },
];

export const OFFICIAL_BRANDS = [
  { name: "ROYAL CANIN", accent: "blue" as const, tagline: "Feline & Canine Health" },
  { name: "whiskas", accent: "orange" as const, tagline: "Nutrisi Kucing Lengkap" },
  { name: "PRO PLAN", accent: "blue" as const, tagline: "Super Premium Vet Diet" },
  { name: "PEDIGREE", accent: "blue" as const, tagline: "Nutrisi Anjing Aktif" },
  { name: "INABA CIAO", accent: "orange" as const, tagline: "Liquid Treats #1 Jepang" },
  { name: "KONG", accent: "blue" as const, tagline: "Durable Enrichment Toys" },
  { name: "LIFE CAT", accent: "orange" as const, tagline: "Grain-Free Wet Food" },
  { name: "BOLT", accent: "blue" as const, tagline: "Kibble Favorit Ekonomis" },
  { name: "JERHIGH", accent: "blue" as const, tagline: "100% Real Chicken Treats" },
  { name: "Virbac", accent: "orange" as const, tagline: "Veterinary Dermatology" },
  { name: "Malaseb", accent: "blue" as const, tagline: "Medicated Coat Care" },
  { name: "Taste of the Wild", accent: "blue" as const, tagline: "Grain-Free Roasted Meat" },
];

export const FEATURED_CATEGORIES = [
  { title: "Tisu & Lap", image: "/images/prod-pet-wipes.jpg", filter: "Grooming" },
  { title: "Sampo Obat", image: "/images/prod-medicated-shampoo.jpg", filter: "Grooming" },
  { title: "Pasir & Bak", image: "/images/prod-cat-litter.svg", filter: "Pasir & Higienis" },
  { title: "Perawatan Gigi", image: "/images/prod-dental-gel.jpg", filter: "Kesehatan" },
  { title: "Snack & Treats", image: "/images/prod-jerhigh.svg", filter: "Snack & Treats" },
  { title: "Vitamin & Imun", image: "/images/prod-ear-cleanser.jpg", filter: "Kesehatan" },
];

export const EXPERT_ARTICLES: ExpertArticle[] = [
  {
    id: "art-cat-coat",
    tag: "Perawatan Kucing",
    tagColor: "blue",
    title: "Aturan Menyisir Bulu Panjang Tanpa Membuat Kucing Kesakitan",
    author: "Groomer Sinta, CPG",
    readTime: "3 mnt baca",
    image: "/images/expert-cat-grooming.jpg",
    summary:
      "Bulu kucing Persia dan Ragdoll mudah menggumpal di balik telinga serta ketiak jika salah memilih jenis sisir harian.",
    tips: [
      "Mulai dari ujung luar bulu secara bertahap menuju pangkal kulit (metode line brushing).",
      "Gunakan detangling spray berbahan chamomile sebelum mengurai kusut ringan.",
      "Sisir 5–10 menit setiap sore untuk mengurangi muntah hairball hingga 70%.",
    ],
  },
  {
    id: "art-home-grooming",
    tag: "Grooming Rumah",
    tagColor: "orange",
    title: "Persiapan Mandi Bebas Trauma untuk Anabul di Rumah",
    author: "Lead Groomer Reza",
    readTime: "4 mnt baca",
    image: "/images/expert-home-grooming.jpg",
    summary:
      "Suhu air dan tekanan hair dryer adalah kunci utama agar anjing serta kucing merasa rileks selama sesi mandi.",
    tips: [
      "Gunakan air hangat suam-suam kuku (37°C–38°C) dan alas karet anti-slip di bak mandi.",
      "Lindungi lubang telinga dari cipratan air dan bersihkan memakai ear cleanser pH netral.",
      "Keringkan hingga ke lapisan undercoat agar kulit lembap tidak memicu jamur.",
    ],
  },
  {
    id: "art-dental",
    tag: "Kesehatan Gigi",
    tagColor: "blue",
    title: "Pencegahan Karang Gigi: Kapan Harus Scaling & Pasta Gigi yang Aman?",
    author: "drh. Nadia Putri",
    readTime: "5 mnt baca",
    image: "/images/expert-dental-care.jpg",
    summary:
      "80% anjing & kucing di atas usia 3 tahun mengalami plak gusi. Jangan pernah gunakan pasta gigi manusia yang mengandung fluoride/xylitol!",
    tips: [
      "Gunakan gel gigi enzimatik khusus hewan yang aman tertelan tanpa perlu dibilas.",
      "Kombinasikan sikat jari 3x seminggu dengan dental chew berbentuk X.",
      "Periksakan gusi ke dokter hewan setiap 6 bulan untuk deteksi dini gingivitis.",
    ],
  },
  {
    id: "art-nail-clip",
    tag: "Tips Potong Kuku",
    tagColor: "orange",
    title: "Mengenali Titik 'Quick' Pembuluh Darah Kuku Agar Tidak Berdarah",
    author: "Groomer Kevin Setiawan",
    readTime: "3 mnt baca",
    image: "/images/expert-nail-clip.svg",
    summary:
      "Memotong kuku terlalu dalam mengenai area merah muda (quick) bisa membuat anabul kapok disentuh kakinya.",
    tips: [
      "Tekan lembut bantalan telapak (paw pad) di bawah cahaya terang untuk melihat batas merah muda.",
      "Potong hanya 2 mm ujung kuku putih yang melengkung tajam dengan gunting khusus berpelindung.",
      "Berikan camilan favorit segera setelah 1 kaki selesai sebagai asosiasi positif.",
    ],
  },
];
