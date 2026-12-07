import Link from "next/link";
import { Art } from "./art";
import { money, stockLabel, type Product } from "@/features/catalogue/data";
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="product">
      <Link className="product-link" href={"/products/" + p.slug}>
        <div className="product-stage">
          <Art image={p.image} alt={p.alt} />
        </div>
        <span className="sub">{p.kind}</span>
        <h3>{p.name}</h3>
      </Link>
      <p>
        {money(p.pricePaise)} · {stockLabel(p.stock)}
      </p>
    </article>
  );
}
