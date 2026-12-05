import { FoundationShell } from "@/components/layout/foundation-shell";
export const metadata = { title: "Your bag" };
export default function Page() {
  return (
    <FoundationShell
      title="Your bag"
      description="The bag layout is reserved for selected products and order estimates."
      phase="Shopping is forthcoming"
      access="Cart and order persistence are planned for Phase 4."
    />
  );
}
