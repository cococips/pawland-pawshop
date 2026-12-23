import type { ProductItem } from "@/data/home-data";

export interface NutrientMetric {
  label: string;
  value: string;
  percent: number; // 0-100 visual bar width
}

export interface ProductReview {
  id: string;
  author: string;
  petBadge: string;
  rating: number;
  dateLabel: string;
  variantBought: string;
  comment: string;
  helpfulCount: number;
}

export interface ProductDetailExtra {
  sku: string;
  origin: string;
  expiryGuarantee: string;
  storageTip: string;
  /** Numeric size in grams (for food/treats) or milliliters/sheets (for care), aligned by index to product.variants */
  variantMeasures: { amount: number; unit: "gr" | "ml" | "lbr" | "pcs" }[];
  calculatorMode: "food" | "care" | "toy";
  /** Recommended daily grams per kg of body weight (for food) or ml/sheets per session (for care) */
  usageFactor: number;
  ingredients: string[];
  nutritionMetrics: NutrientMetric[];
  reviews: ProductReview[];
}

function parseVariantMeasure(label: string): {
  amount: number;
  unit: "gr" | "ml" | "lbr" | "pcs";
} {
  const upper = label.toUpperCase();
  const numMatch = upper.match(/[\d.]+/);
  const num = numMatch ? parseFloat(numMatch[0]) : 1;

  if (upper.includes("KG")) return { amount: Math.round(num * 1000), unit: "gr" };
  if (upper.includes("GR")) return { amount: Math.round(num), unit: "gr" };
  if (upper.includes("ML")) return { amount: Math.round(num), unit: "ml" };
  if (upper.includes("LBR")) return { amount: Math.round(num), unit: "lbr" };
  if (upper.includes("POUCH")) return { amount: Math.round(num * 80), unit: "gr" };
  if (upper.includes("KALENG")) return { amount: Math.round(num * 400), unit: "gr" };
  if (upper.includes("PACK")) return { amount: Math.round(num * 800), unit: "gr" };
  return { amount: Math.max(1, Math.round(num)), unit: "pcs" };
}

export function getProductDetailExtra(product: ProductItem): ProductDetailExtra {
  const variantMeasures = product.variants.map((v) => parseVariantMeasure(v.label));
  const isCare =
    product.category === "Kesehatan" || product.category === "Grooming";
  const isToy = product.category === "Mainan";
  const isWet = product.category === "Makanan Basah";
  const isSnack = product.category === "Snack & Treats";

  const calculatorMode: "food" | "care" | "toy" = isToy
    ? "toy"
    : isCare
    ? "care"
    : "food";

  const usageFactor = isToy
    ? 1
    : isCare
    ? product.id === "pawland-fresh-wipes"
      ? 3
      : 10
    : isWet
    ? 38
    : isSnack
    ? 6
    : product.petType === "anjing"
    ? 18
    : 14;

  const nutritionMetrics: NutrientMetric[] = isCare
    ? [
        { label: "Kelembutan pH Kulit", value: "pH 6.8 Seimbang", percent: 94 },
        { label: "Efektivitas Anti-Bakteri", value: "99.2% Klinis", percent: 96 },
        { label: "Keamanan Kulit Sensitif", value: "Hypoallergenic", percent: 98 },
        { label: "Bebas Alkohol & Paraben", value: "0% Iritan", percent: 100 },
      ]
    : isToy
    ? [
        { label: "Ketahanan Gigitan", value: "Heavy Chewer", percent: 95 },
        { label: "Keamanan Material", value: "100% Natural Rubber", percent: 100 },
        { label: "Stimulasi Mental", value: "Treat-Dispenser", percent: 92 },
        { label: "Mudah Dicuci", value: "Dishwasher Safe", percent: 90 },
      ]
    : isWet
    ? [
        { label: "Protein Kasar (Min.)", value: "11.5%", percent: 78 },
        { label: "Lemak Kasar (Min.)", value: "3.2%", percent: 45 },
        { label: "Serat Kasar (Maks.)", value: "1.0%", percent: 24 },
        { label: "Kadar Air Hidrasi", value: "82.0%", percent: 90 },
        { label: "Taurin & Omega 3", value: "0.25%", percent: 88 },
      ]
    : [
        { label: "Protein Kasar (Min.)", value: "34.0%", percent: 88 },
        { label: "Lemak Kasar (Min.)", value: "16.5%", percent: 68 },
        { label: "Serat Kasar (Maks.)", value: "4.2%", percent: 36 },
        { label: "Kadar Air (Maks.)", value: "10.0%", percent: 28 },
        { label: "Omega 3 & 6 + Zinc", value: "3.1%", percent: 84 },
      ];

  const ingredients: string[] = isCare
    ? [
        "Purified Aqua (Pharmaceutical Grade)",
        "Ekstrak Chamomile & Aloe Vera Organik",
        "Mild Veterinary Surfactant (Non-SLS)",
        "Glycotechnology Anti-Adhesion Complex",
        "Vitamin E & Pro-Vitamin B5 Pelindung Kulit",
      ]
    : isToy
    ? [
        "100% Karet Merah Alami (Food-Grade Natural Rubber)",
        "Bebas BPA, Phthalates, dan Pewarna Beracun",
        "Dirancang dengan rongga dalam untuk isi selai/snack",
      ]
    : product.petType === "anjing"
    ? [
        "Daging Ayam / Sapi Pilihan Terdehidrasi",
        "Beras Merah & Serat Gandum Mudah Cerna",
        "Minyak Ikan Salmon (Sumber EPA & DHA Alami)",
        "Prebiotik FOS & MOS Pendukung Pencernaan",
        "Glukosamin, Kondroitin, Vitamin A, D3, E, & Zinc Chelate",
      ]
    : [
        "Protein Ikan Tuna & Salmon Asli Pilihan",
        "Tepung Unggas Berkualitas Tinggi (L.I.P)",
        "Minyak Ikan Kaya Omega-3 & Omega-6",
        "Taurin Esensial untuk Kesehatan Mata & Jantung",
        "Ekstrak Yucca Schidigera, Prebiotik, & Multivitamin Lengkap",
      ];

  const defaultPetBadge =
    product.petType === "anjing"
      ? "Golden Retriever • 2 Tahun"
      : product.petType === "kucing"
      ? "Kucing Persia • 1.5 Tahun"
      : "British Shorthair • 2 Tahun";

  const secondPetBadge =
    product.petType === "anjing"
      ? "Pomeranian • 10 Bulan"
      : product.petType === "kucing"
      ? "Domestik Indoor • 3 Tahun"
      : "Corgi • 1 Tahun";

  const thirdPetBadge =
    product.petType === "anjing"
      ? "Shiba Inu • 4 Tahun"
      : "Scottish Fold • 1 Tahun";

  const reviews: ProductReview[] = [
    {
      id: `${product.id}-rev-1`,
      author: "Dina Rahmawati",
      petBadge: defaultPetBadge,
      rating: 5,
      dateLabel: "3 hari lalu",
      variantBought: product.variants[0].label,
      comment: `Pengiriman instan Pawland cepat banget, belum 2 jam sudah sampai Kemang! Kemasan ${product.brand} segel pabrik masih mulus, expired masih tahun depan, dan anabul langsung lahap tanpa adaptasi lama.`,
      helpfulCount: 18,
    },
    {
      id: `${product.id}-rev-2`,
      author: "Raka Pratama",
      petBadge: secondPetBadge,
      rating: 5,
      dateLabel: "1 minggu lalu",
      variantBought: (product.variants[1] ?? product.variants[0]).label,
      comment:
        isCare
          ? "Direkomendasikan dokter hewan dan beneran cocok untuk kulit sensitif. Tidak ada aroma menyengat, pemakaian 2 minggu hasilnya sudah kelihatan jauh lebih bersih."
          : "Sudah repeat order ke-4 di Pawland. Harga lebih hemat apalagi kalau gabung promo bertingkat & cashback PawClub. Bulu anabul makin lembut dan pup tidak bau menyengat.",
      helpfulCount: 11,
    },
    {
      id: `${product.id}-rev-3`,
      author: "Nadya Kusuma",
      petBadge: thirdPetBadge,
      rating: 4,
      dateLabel: "2 minggu lalu",
      variantBought: product.variants[0].label,
      comment:
        "Kualitas barang 100% ori dan packing bubble wrap rapi banget. Admin juga responsif bantu cek kesesuaian untuk umur anabul saya sebelum checkout.",
      helpfulCount: 7,
    },
  ];

  return {
    sku: `PWL-${product.id.toUpperCase().slice(0, 10)}`,
    origin:
      product.brand === "ROYAL CANIN" || product.brand === "Virbac"
        ? "Prancis / Uni Eropa (Importir Resmi)"
        : product.brand === "KONG" || product.brand === "Taste of the Wild"
        ? "Amerika Serikat (Distributor Resmi)"
        : "Resmi Terdaftar Kementan RI",
    expiryGuarantee: "Minimal 10–16 bulan dari tanggal pengiriman (Batch Segar)",
    storageTip: isCare
      ? "Simpan di suhu ruang sejuk (< 30°C), tutup rapat setelah digunakan, jauhkan dari sinar matahari langsung."
      : isToy
      ? "Bilas dengan air hangat & sabun lembut setelah diisi snack; periksa rutin kondisi karet."
      : "Tutup rapat ziplock atau pindahkan ke wadah kedap udara setelah dibuka agar aroma dan kerenyahan tetap terjaga.",
    variantMeasures,
    calculatorMode,
    usageFactor,
    ingredients,
    nutritionMetrics,
    reviews,
  };
}
