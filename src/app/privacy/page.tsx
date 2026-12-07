import { FeaturePage, Directory } from "@/components/layout/feature-page";
export default function Page() {
  return (
    <FeaturePage
      eyebrow="Draft privacy explanation"
      title="Your choices at SecZero."
      intro="The local storefront uses fictional catalogue and order data."
    >
      <h2>What this preview keeps</h2>
      <p>
        Bag items, checkout choices and preference examples live in this tab’s
        memory. Reload the page to clear them. The privacy lessons use authored
        examples.
      </p>
      <Directory
        label="Privacy choices"
        items={[
          { title: "Cookie preferences", href: "/cookies" },
          {
            title: "Explore data retention",
            href: "/privacy-lab/server-exposure",
          },
        ]}
      />
    </FeaturePage>
  );
}
