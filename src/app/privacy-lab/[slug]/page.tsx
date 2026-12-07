import { PrivacyDetail } from "@/features/privacy/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <PrivacyDetail slug={(await params).slug} />;
}
import { permissions, inspectors } from "@/features/privacy/data";
export const dynamicParams = false;
export function generateStaticParams() {
  return [...permissions.map((p) => p.slug), ...Object.keys(inspectors)].map(
    (slug) => ({ slug }),
  );
}
