import { FeaturePage, Directory } from "@/components/layout/feature-page";
export const metadata = { title: "About" };
export default function About() {
  return (
    <FeaturePage
      eyebrow="About SecZero"
      title="A store built for curiosity."
      intro="Shop. Secure. Explore. A fictional electronics collection gives practical context to lessons about privacy and web security."
    >
      <div className="banner stack">
        <p className="eyebrow">Project portfolio</p>
        <h2>One order. Many decisions.</h2>
        <p>
          A product page leads to a basket, a permission choice or a lesson
          about ownership. The Security Center explains the planned controls and
          the labs use clearly identified sample records.
        </p>
      </div>
      <h2>Creator profile</h2>
      <p>
        Creator introduction, skills, selected projects, qualifications and
        contact details await owner-supplied content.
      </p>
      <Directory
        label="Explore the project"
        items={[
          { title: "Browse the collection", href: "/shop" },
          { title: "Visit the Security Center", href: "/security-center" },
          { title: "Explore privacy choices", href: "/privacy-lab" },
        ]}
      />
    </FeaturePage>
  );
}
