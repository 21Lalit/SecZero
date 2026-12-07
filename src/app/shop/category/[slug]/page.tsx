import { Collection } from "@/features/catalogue/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <Collection slug={(await params).slug} />;
}
import { categories } from "@/features/catalogue/data";
export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
