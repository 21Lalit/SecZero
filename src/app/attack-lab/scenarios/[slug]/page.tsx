import { ScenarioPage } from "@/features/education/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <ScenarioPage slug={(await params).slug} />;
}
import { scenarios } from "@/features/education/data";
export const dynamicParams = false;
export function generateStaticParams() {
  return scenarios.map((s) => ({ slug: s.slug }));
}
