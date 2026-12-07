export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  alt: string;
  pricePaise: number;
  stock: number;
  kind: string;
  description: string;
  finish: string;
  specifications: string[];
  introduced: string;
  relatedIds: string[];
};
export type Category = {
  slug: string;
  label: string;
  description: string;
  image: string;
};
export const categories: Category[] = [
  {
    slug: "audio",
    label: "Audio",
    description: "Headphones and speakers for a personal listening space.",
    image: "halo",
  },
  {
    slug: "wearables",
    label: "Wearables",
    description: "Quietly capable companions for your wrist.",
    image: "orbit",
  },
  {
    slug: "computing",
    label: "Computing",
    description: "Compact tools for a more considered desk.",
    image: "slate",
  },
  {
    slug: "mobile-accessories",
    label: "Mobile & Accessories",
    description: "Useful connections for the devices you carry.",
    image: "arc",
  },
];
export const products: Product[] = [
  {
    id: "halo-one",
    slug: "halo-one",
    name: "Halo One",
    category: "audio",
    image: "halo",
    alt: "Indigo mist over-ear headphones · Halo One",
    pricePaise: 849000,
    stock: 12,
    kind: "Over-ear headphones",
    description:
      "Soft-touch ear cushions and a folding headband for the daily listening ritual.",
    finish: "Indigo mist",
    specifications: ["40 mm drivers", "28 h playback"],
    introduced: "2026-10-01",
    relatedIds: ["pebble-speaker", "orbit-watch"],
  },
  {
    id: "orbit-watch",
    slug: "orbit-watch",
    name: "Orbit Watch",
    category: "wearables",
    image: "orbit",
    alt: "Sage everyday smartwatch · Orbit Watch",
    pricePaise: 599000,
    stock: 5,
    kind: "Everyday smartwatch",
    description:
      "A brushed case and a soft strap with a glanceable everyday dial.",
    finish: "Sage",
    specifications: ["42 mm case", "5-day battery"],
    introduced: "2026-10-02",
    relatedIds: ["halo-one", "slate-keys"],
  },
  {
    id: "slate-keys",
    slug: "slate-keys",
    name: "Slate Keys",
    category: "computing",
    image: "slate",
    alt: "Chalk wireless keyboard · Slate Keys",
    pricePaise: 499000,
    stock: 8,
    kind: "Wireless keyboard",
    description:
      "A compact, low-profile board that leaves more room on your desk.",
    finish: "Chalk",
    specifications: ["75% layout", "USB-C charging"],
    introduced: "2026-10-03",
    relatedIds: ["halo-one", "orbit-watch"],
  },
  {
    id: "arc-dock",
    slug: "arc-dock",
    name: "Arc Dock",
    category: "mobile-accessories",
    image: "arc",
    alt: "Sandstone desktop usb-c hub · Arc Dock",
    pricePaise: 299000,
    stock: 4,
    kind: "Desktop USB-C hub",
    description:
      "Bring the ports you use most into reach in a compact metal enclosure.",
    finish: "Sandstone",
    specifications: ["4 ports", "Braided cable"],
    introduced: "2026-10-04",
    relatedIds: ["loop-stand", "halo-one"],
  },
  {
    id: "pebble-speaker",
    slug: "pebble-speaker",
    name: "Pebble Speaker",
    category: "audio",
    image: "pebble",
    alt: "Clay portable speaker · Pebble Speaker",
    pricePaise: 349000,
    stock: 7,
    kind: "Portable speaker",
    description:
      "A rounded desktop speaker with a woven jacket and tactile controls.",
    finish: "Clay",
    specifications: ["12 h playback", "USB-C charging"],
    introduced: "2026-10-05",
    relatedIds: ["halo-one", "orbit-watch"],
  },
  {
    id: "loop-stand",
    slug: "loop-stand",
    name: "Loop Stand",
    category: "mobile-accessories",
    image: "loop",
    alt: "Silver foldable phone stand · Loop Stand",
    pricePaise: 149000,
    stock: 0,
    kind: "Foldable phone stand",
    description:
      "A single folded form keeps a phone upright beside your keyboard.",
    finish: "Silver",
    specifications: ["2 angles", "Fold-flat base"],
    introduced: "2026-10-06",
    relatedIds: ["arc-dock", "halo-one"],
  },
];
export const productById = (id: string) => products.find((p) => p.id === id);
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
export const money = (paise: number) => currency.format(paise / 100);
export const stockLabel = (stock: number) =>
  stock === 0 ? "Sold out" : stock <= 4 ? "Low stock" : "In stock";
export function totals(lines: { pricePaise: number; quantity: number }[]) {
  const subtotal = lines.reduce(
    (sum, item) => sum + item.pricePaise * item.quantity,
    0,
  );
  const delivery = subtotal > 0 && subtotal < 500000 ? 9900 : 0;
  const tax = Math.round((subtotal * 5) / 100);
  return { subtotal, delivery, tax, total: subtotal + delivery + tax };
}
