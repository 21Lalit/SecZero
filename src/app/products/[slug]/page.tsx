import { ProductView } from "@/features/catalogue/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <ProductView slug={(await params).slug} />;
}
import { products } from "@/features/catalogue/data";
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
