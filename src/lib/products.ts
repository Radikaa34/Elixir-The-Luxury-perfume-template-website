import type { ImageKey } from "./images";

export type Product = {
  id: "noir" | "rouge" | "amber" | "oud" | "iris" | "pluie";
  name: string;
  family: string;
  description: string;
  notes: string[];
  bottle: ImageKey;
  scene: ImageKey;
  glow: string;
};

export const products: Product[] = [
  {
    id: "noir", name: "NOIR", family: "Dark Woods",
    description: "Dark, mysterious and bold. A captivating fragrance for those who leave an impression without saying a word.",
    notes: ["Black pepper", "Cedarwood", "Musk"],
    bottle: "bottleNoir", scene: "noir", glow: "rgba(150,112,100,0.38)",
  },
  {
    id: "rouge", name: "ROUGE", family: "Intense Floral",
    description: "Passionate, floral and intense. An elegant composition that captures confidence and irresistible charm.",
    notes: ["Rose", "Jasmine", "Amber"],
    bottle: "bottleRouge", scene: "rouge", glow: "rgba(160,28,56,0.55)",
  },
  {
    id: "amber", name: "AMBER", family: "Warm Oriental",
    description: "Warm, sophisticated and timeless. A comforting yet powerful fragrance that stays with you.",
    notes: ["Vanilla", "Sandalwood", "Bergamot"],
    bottle: "bottleAmber", scene: "amber", glow: "rgba(190,116,30,0.45)",
  },
  {
    id: "oud", name: "OUD", family: "Rare Resins",
    description: "Deep, smoky and regal. Precious woods and warm spice for evenings that deserve to be remembered.",
    notes: ["Oud wood", "Saffron", "Leather"],
    bottle: "bottleOud", scene: "oud", glow: "rgba(150,62,18,0.5)",
  },
  {
    id: "iris", name: "IRIS", family: "Powdery Floral",
    description: "Soft, poised and quietly magnetic. A velvet veil of petals with an elegance that never raises its voice.",
    notes: ["Iris", "Violet leaf", "White musk"],
    bottle: "bottleIris", scene: "iris", glow: "rgba(112,84,180,0.45)",
  },
  {
    id: "pluie", name: "PLUIE", family: "Fresh Aquatic",
    description: "Cool, luminous and clear. The stillness after rainfall, bright with green citrus and clean air.",
    notes: ["Neroli", "Green tea", "Sea salt"],
    bottle: "bottlePluie", scene: "pluie", glow: "rgba(48,130,142,0.45)",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "essence", label: "Our Essence" },
  { id: "collection", label: "Collection" },
  { id: "fragrance", label: "Fragrance" },
  { id: "story", label: "Our Story" },
];
