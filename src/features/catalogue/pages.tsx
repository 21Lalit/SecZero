import { Suspense } from "react";
import { notFound } from "next/navigation";
import { FeaturePage } from "@/components/layout/feature-page";
import { Skeleton } from "@/components/ui/primitives";
import { ProductCard } from "@/components/ecommerce/product-card";
import { categories, productById } from "./data";
import { Browse } from "./browse";
import { ProductDetails } from "./product";
export function Collection({ slug }: { slug?: string }) {
  const cat = categories.find((c) => c.slug === slug);
  if (slug && !cat) notFound();
  return (
    <FeaturePage
      title={cat?.label || "Shop the collection."}
      eyebrow="SecZero store"
      parent={cat ? ["/shop", "Shop"] : undefined}
      intro={
        cat?.description ||
        "Six considered pieces for listening, working and everyday carry."
      }
    >
      <Suspense fallback={<Skeleton />}>
        <Browse category={slug} />
      </Suspense>
    </FeaturePage>
  );
}
export function ProductView({ slug }: { slug: string }) {
  const p = productById(slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.category)!;
  return (
    <FeaturePage
      title={p.name}
      eyebrow={p.kind}
      parent={["/shop/category/" + cat.slug, cat.label]}
      intro={p.description}
    >
      <ProductDetails key={slug} p={p} />
      <h2>Pairs with</h2>
      <div className="product-grid">
        {p.relatedIds.map((id) => (
          <ProductCard key={id} product={productById(id)!} />
        ))}
      </div>
    </FeaturePage>
  );
}
