import { FeaturePage } from "@/components/layout/feature-page";
import { ErrorState } from "@/components/ui/primitives";
export default function Page() {
  return (
    <FeaturePage title="Error state example" eyebrow="Design review">
      <ErrorState />
    </FeaturePage>
  );
}
