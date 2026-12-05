import { FoundationShell } from "@/components/layout/foundation-shell";
export const metadata = { title: "Privacy" };
export default function Page() {
  return (
    <FoundationShell
      title="Privacy"
      description="SecZero’s local foundation uses fictional products and local artwork."
      phase="Policy draft pending owner review"
      access="This preview provides no sign-in or upload form. Policy text and retention choices require owner review before data collection."
    />
  );
}
