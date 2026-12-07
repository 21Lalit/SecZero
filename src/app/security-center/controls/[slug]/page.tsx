import { Control } from "@/features/education/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <Control slug={(await params).slug} />;
}
import { controls } from "@/features/education/data";
export const dynamicParams = false;
export function generateStaticParams() {
  return controls.map((c) => ({ slug: c.slug }));
}
