import { FeaturePage, Directory } from "@/components/layout/feature-page";
export default function Gallery() {
  return (
    <FeaturePage
      title="Preview directory."
      eyebrow="Design review"
      intro="Public fixture views for reviewing the storefront and its future protected experiences."
    >
      <Directory
        label="Design previews"
        items={[
          ["/shop", "Shop"],
          ["/style-guide", "Component reference"],
          ["/preview/account", "Synthetic account"],
          ["/preview/admin", "Synthetic administration"],
          ["/lab/impact", "Impact Explorer"],
          ["/security-center", "Security Center"],
          ["/privacy-lab", "Privacy Lab"],
          ["/attack-lab", "Scenario library"],
          ["/error", "Error state example"],
        ].map(([href, title]) => ({ href, title }))}
      />
    </FeaturePage>
  );
}
