import type { Division } from "../types/division";

export const divisions: Division[] = [
{
    id: "industrial-solutions",
    slug: "industrial-solutions",
    name: "Industrial Solutions",
    tagline: "Optimized Combustion. Higher Efficiency.",
    shortDescription: "Reduces pollution levels and optimizes combustion for industrial factories using coal-fired furnaces.",
    description:
      "Our Industrial Solutions division is built around Fire-Sol®. Designed for factories and industrial plants using coal for furnaces or production, simply adding a bag of Fire-Sol significantly reduces the pollution levels that normal coal burning generates while optimizing overall combustion efficiency.",
    themeColor: "ind-navy",
    heroImage: "/images/industrial/firesol-furnace.jpg", // Ensure your new factory/exhaust image is saved here
    keywords: ["boiler", "combustion", "fuel", "coal", "furnace", "pollution control", "steam", "industrial", "fire-sol", "emissions"],
  },
  {
    id: "human-consumables",
    slug: "human-consumables",
    name: "Human Consumables",
    tagline: "Pure Ingredients. Better Nutrition.",
    shortDescription: "Natural ingredients, nutrition and wellness products for global food, beverage and nutraceutical markets.",
    description:
      "From export-grade spices and botanical extracts to infant nutrition and premium sweeteners, our Human Consumables division sources and delivers natural, quality-tested ingredients to customers around the world.",
    themeColor: "hc-green",
    heroImage: "/images/hero/hero-consumables.jpg",
    keywords: ["natural", "ingredients", "nutrition", "wellness", "food", "spices", "milk powder", "sweetener", "turmeric"],
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
