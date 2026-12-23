import type { ProductItem } from "@/data/home-data";
import { getProductDetailExtra } from "@/data/product-details";

export type PetConcern =
  | "nutrisi-harian"
  | "kulit-bulu"
  | "pencernaan-indoor"
  | "gigi-telinga"
  | "snack-mainan";

export interface PetProfile {
  id: string;
  name: string;
  species: "kucing" | "anjing";
  breed: string;
  lifeStage: "junior" | "adult" | "senior";
  weightKg: number;
  concerns: PetConcern[];
}

export const PET_CONCERN_OPTIONS: {
  id: PetConcern;
  label: string;
  shortLabel: string;
  desc: string;
}[] = [
  {
    id: "nutrisi-harian",
    label: "Nutrisi Harian & Nafsu Makan",
    shortLabel: "Nutrisi Harian",
    desc: "Pakan lengkap seimbang agar anabul lahap & aktif",
  },
  {
    id: "kulit-bulu",
    label: "Bulu Rontok, Jamur & Kulit Sensitif",
    shortLabel: "Kulit & Bulu",
    desc: "Omega-3/6, sampo medis, & tisu hypoallergenic",
  },
  {
    id: "pencernaan-indoor",
    label: "Pencernaan Sensitif, Indoor & Hairball",
    shortLabel: "Pencernaan & Indoor",
    desc: "Formula mudah cerna, grain-free, & kurangi bau pup",
  },
  {
    id: "gigi-telinga",
    label: "Karang Gigi, Bau Mulut & Telinga",
    shortLabel: "Gigi & Telinga",
    desc: "Pasta gigi enzimatik, dental stick, & ear cleanser",
  },
  {
    id: "snack-mainan",
    label: "Camilan Latihan & Mainan Aktif",
    shortLabel: "Snack & Mainan",
    desc: "Treats daging asli & mainan anti-bosan",
  },
];

export function scoreProductForPet(
  product: ProductItem,
  pet: PetProfile
): { matched: boolean; score: number; reasons: string[] } {
  // Hard species filter
  if (product.petType !== "semua" && product.petType !== pet.species) {
    return { matched: false, score: 0, reasons: [] };
  }

  let score = product.petType === pet.species ? 58 : 44;
  const reasons: string[] = [];

  if (product.petType === pet.species) {
    reasons.push(
      pet.species === "kucing" ? "Diformulasikan khusus Kucing" : "Diformulasikan khusus Anjing"
    );
  } else {
    reasons.push("Aman digunakan untuk Anjing & Kucing");
  }

  const textBlob = `${product.name} ${product.description} ${product.highlights.join(" ")}`.toLowerCase();

  // Life stage matching
  if (pet.lifeStage === "junior") {
    if (
      textBlob.includes("kitten") ||
      textBlob.includes("puppy") ||
      textBlob.includes("anak")
    ) {
      score += 24;
      reasons.push("Cocok untuk fase pertumbuhan Junior");
    } else if (textBlob.includes("dewasa") || textBlob.includes("adult")) {
      score -= 18;
    }
  } else {
    if (
      textBlob.includes("adult") ||
      textBlob.includes("dewasa") ||
      product.category === "Kesehatan" ||
      product.category === "Grooming"
    ) {
      score += 14;
      reasons.push("Sesuai kebutuhan usia Dewasa/Senior");
    } else if (textBlob.includes("kitten") || textBlob.includes("puppy")) {
      score -= 16;
    }
  }

  // Concern matching
  for (const concern of pet.concerns) {
    if (
      concern === "nutrisi-harian" &&
      (product.category === "Makanan Kering" || product.category === "Makanan Basah")
    ) {
      score += 18;
      reasons.push("Nutrisi pokok harian lengkap");
    }
    if (
      concern === "kulit-bulu" &&
      (product.category === "Grooming" ||
        textBlob.includes("bulu") ||
        textBlob.includes("jamur") ||
        textBlob.includes("omega") ||
        textBlob.includes("kulit"))
    ) {
      score += 22;
      reasons.push("Mendukung kesehatan kulit & kilau bulu");
    }
    if (
      concern === "pencernaan-indoor" &&
      (textBlob.includes("indoor") ||
        textBlob.includes("grain-free") ||
        textBlob.includes("hairball") ||
        textBlob.includes("pencernaan") ||
        textBlob.includes("yucca"))
    ) {
      score += 22;
      reasons.push("Ramah pencernaan & kontrol bau/hairball");
    }
    if (
      concern === "gigi-telinga" &&
      (textBlob.includes("gigi") ||
        textBlob.includes("dental") ||
        textBlob.includes("telinga") ||
        textBlob.includes("oral") ||
        product.category === "Kesehatan")
    ) {
      score += 25;
      reasons.push("Perawatan klinis gigi & telinga");
    }
    if (
      concern === "snack-mainan" &&
      (product.category === "Snack & Treats" || product.category === "Mainan")
    ) {
      score += 25;
      reasons.push("Ideal untuk reward & stimulasi aktif");
    }
  }

  const capped = Math.min(99, Math.max(0, score));
  return {
    matched: capped >= 68,
    score: capped,
    reasons: reasons.slice(0, 3),
  };
}

export function getUnitCostPerKg(product: ProductItem, variantIdx = 0): {
  numeric: number | null;
  display: string;
} {
  const detail = getProductDetailExtra(product);
  const v = product.variants[variantIdx] ?? product.variants[0];
  const m = detail.variantMeasures[variantIdx] ?? detail.variantMeasures[0];

  if (m.unit === "gr" && m.amount >= 100) {
    const perKg = Math.round((v.price / m.amount) * 1000);
    return {
      numeric: perKg,
      display: `Rp ${perKg.toLocaleString("id-ID")} / kg`,
    };
  }
  if (m.unit === "ml" && m.amount > 0) {
    const per100ml = Math.round((v.price / m.amount) * 100);
    return {
      numeric: per100ml,
      display: `Rp ${per100ml.toLocaleString("id-ID")} / 100ml`,
    };
  }
  if (m.unit === "lbr" && m.amount > 0) {
    const perSheet = Math.round(v.price / m.amount);
    return {
      numeric: perSheet,
      display: `Rp ${perSheet.toLocaleString("id-ID")} / lbr`,
    };
  }
  return {
    numeric: v.price,
    display: `Rp ${v.price.toLocaleString("id-ID")} / unit`,
  };
}
