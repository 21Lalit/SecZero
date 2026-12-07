import { notFound } from "next/navigation";
import { protectedRoutes } from "@/config/review-routes";
import { Checkout } from "@/features/cart/pages";
import { AccountPreview } from "@/features/account/pages";
import { Dashboard } from "@/features/admin/dashboard";
import { RunView } from "@/features/education/pages";
export default async function Preview({
  params,
}: {
  params: Promise<{ segments: string[] }>;
}) {
  const { segments } = await params;
  const path = "/" + segments.join("/");
  if (!protectedRoutes.has(path)) notFound();
  const [family, view, id] = segments;
  switch (family) {
    case "checkout":
      return <Checkout confirmation={view === "confirmation"} />;
    case "account":
      return <AccountPreview key={path} view={segments.slice(1).join("/")} />;
    case "auth":
      return <AccountPreview view="sign-out" />;
    case "admin":
      return <Dashboard key={path} view={view || "overview"} />;
    case "lab":
      return (
        <RunView view={view} slug={view === "results" ? id.slice(5) : id} />
      );
    default:
      notFound();
  }
}
export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from(protectedRoutes, (path) => ({
    segments: path.slice(1).split("/"),
  }));
}
