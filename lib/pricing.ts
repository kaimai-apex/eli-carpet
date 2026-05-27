import type { OfferedService } from "./business";

export const BASE_PRICING = {
  carpet: { perRoom: 45, min: 99 },
  upholstery: { perItem: 65, min: 89 },
  "area-rug": { perSqFt: 3.5, min: 75 },
  "antique-rug": { perSqFt: 5.0, min: 125 },
  "stain-removal": { perRoom: 55, min: 79 },
} as const;

export const ADDONS = {
  pet: 25,
  scotchguard: 0.15,
  deodorizer: 15,
  stairs: 35,
} as const;

export type AddonKey = keyof typeof ADDONS;

export interface EstimateInput {
  service: OfferedService;
  bedrooms: number;
  sqFt?: number;
  items?: number;
  addons: AddonKey[];
}

export interface EstimateResult {
  low: number;
  high: number;
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const { service, bedrooms, sqFt, items, addons } = input;
  let base = 0;

  switch (service) {
    case "carpet": {
      const pricing = BASE_PRICING.carpet;
      base = Math.max(pricing.min, bedrooms * pricing.perRoom);
      break;
    }
    case "upholstery": {
      const pricing = BASE_PRICING.upholstery;
      const count = items ?? Math.max(1, Math.ceil(bedrooms / 2));
      base = Math.max(pricing.min, count * pricing.perItem);
      break;
    }
    case "area-rug": {
      const pricing = BASE_PRICING["area-rug"];
      const feet = sqFt ?? bedrooms * 80;
      base = Math.max(pricing.min, feet * pricing.perSqFt);
      break;
    }
    case "antique-rug": {
      const pricing = BASE_PRICING["antique-rug"];
      const feet = sqFt ?? bedrooms * 60;
      base = Math.max(pricing.min, feet * pricing.perSqFt);
      break;
    }
    case "stain-removal": {
      const pricing = BASE_PRICING["stain-removal"];
      base = Math.max(pricing.min, bedrooms * pricing.perRoom);
      break;
    }
  }

  let addonTotal = 0;
  for (const addon of addons) {
    if (addon === "scotchguard") {
      addonTotal += base * ADDONS.scotchguard;
    } else {
      addonTotal += ADDONS[addon];
    }
  }

  const total = base + addonTotal;
  const low = Math.round(total * 0.9);
  const high = Math.round(total * 1.1);

  return { low, high };
}

export const SERVICE_LABELS: Record<OfferedService, string> = {
  carpet: "Carpet Cleaning",
  upholstery: "Upholstery Cleaning",
  "area-rug": "Area Rug Cleaning",
  "antique-rug": "Antique Rug Cleaning",
  "stain-removal": "Stain Removal",
};

export const ADDON_LABELS: Record<AddonKey, string> = {
  pet: "Pet Treatment (+$25)",
  scotchguard: "Scotchgard Protection (+15%)",
  deodorizer: "Deodorizer (+$15)",
  stairs: "Stairs (+$35)",
};
