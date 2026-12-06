import Image from "next/image";
export type ProductPreview = {
  name: string;
  image: string;
  alt: string;
  description: string;
  pricePaise: number;
};
export const collection: ProductPreview[] = [
  {
    name: "Orbit Watch",
    image: "orbit",
    alt: "Sage strap around a brushed silver watch dial",
    description: "Everyday smartwatch",
    pricePaise: 599000,
  },
  {
    name: "Slate Keys",
    image: "slate",
    alt: "Compact chalk keyboard with indigo escape key",
    description: "Wireless keyboard",
    pricePaise: 499000,
  },
  {
    name: "Arc Dock",
    image: "arc",
    alt: "Sandstone USB-C hub with braided cable",
    description: "Desktop USB-C hub",
    pricePaise: 299000,
  },
];
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
export function ProductCard({ product }: { product: ProductPreview }) {
  return (
    <article className="product">
      <div className="product-stage">
        <Image
          src={`/images/${product.image}.svg`}
          width={480}
          height={360}
          unoptimized
          alt={product.alt}
        />
      </div>
      <p className="sub">{product.description}</p>
      <h3>{product.name}</h3>
      <p>{inr.format(product.pricePaise / 100)}</p>
    </article>
  );
}
