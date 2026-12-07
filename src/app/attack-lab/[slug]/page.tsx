import { AttackHome } from "@/features/education/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <AttackHome category={(await params).slug} />;
}
import { groups } from "@/features/education/data";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(groups).map((slug) => ({ slug }));
}
