export type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: number;
  emoji: string;
  accent: string;
  specs: string[];
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    category: "Footwear",
    tagline: "A lighter stride, wherever the day takes you.",
    description: "Responsive cushioning and a breathable knit upper make this everyday runner ready for early miles and long weekends alike.",
    price: 129,
    emoji: "👟",
    accent: "#d9e9df",
    specs: ["Breathable recycled knit", "Responsive foam midsole", "Everyday road grip"],
  },
  {
    id: "trail-pack",
    name: "Trail Pack 30",
    category: "Bags",
    tagline: "Room for the route ahead.",
    description: "A weather-ready day pack with considered storage for hikes, commutes, and all the small detours in between.",
    price: 89,
    emoji: "🎒",
    accent: "#e9dfcf",
    specs: ["30 litre capacity", "Water-resistant shell", "Padded laptop sleeve"],
  },
  {
    id: "tide-bottle",
    name: "Tide Bottle",
    category: "Drinkware",
    tagline: "Cold water. Long afternoons.",
    description: "Double-wall insulation keeps your drink cold from the first morning meeting to the last stop on the way home.",
    price: 34,
    emoji: "🧴",
    accent: "#d9e4ec",
    specs: ["750 ml capacity", "Double-wall stainless steel", "Leak-resistant cap"],
  },
  {
    id: "harbor-headphones",
    name: "Harbor Headphones",
    category: "Audio",
    tagline: "Find your own frequency.",
    description: "Comfortable over-ear headphones with balanced sound and an easy fit for focused work or a slower commute.",
    price: 149,
    emoji: "🎧",
    accent: "#e6dce9",
    specs: ["Up to thirty hours of play", "Soft memory foam cushions", "Bluetooth multipoint"],
  },
  {
    id: "canvas-weekender",
    name: "Canvas Weekender",
    category: "Bags",
    tagline: "Pack light. Stay a little longer.",
    description: "A durable canvas carryall with space for a change of plans and pockets that keep the essentials close.",
    price: 112,
    emoji: "👜",
    accent: "#eee2cf",
    specs: ["Heavyweight cotton canvas", "Padded shoulder strap", "Separate shoe pocket"],
  },
  {
    id: "coast-lamp",
    name: "Coast Table Lamp",
    category: "Home",
    tagline: "A softer glow after sunset.",
    description: "A compact table lamp with a warm, diffused glow that makes a desk or bedside feel a little more like home.",
    price: 78,
    emoji: "💡",
    accent: "#f0e8cd",
    specs: ["Warm dimmable LED", "Touch-control base", "Recycled aluminum body"],
  },
  {
    id: "drift-sunglasses",
    name: "Drift Sunglasses",
    category: "Accessories",
    tagline: "Made for bright, open days.",
    description: "Lightweight frames with full UV protection, designed for all-day comfort under an open sky.",
    price: 64,
    emoji: "🕶️",
    accent: "#e2e4d5",
    specs: ["100% UVA and UVB protection", "Polarized lenses", "Recycled frame material"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
