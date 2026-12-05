import { PageIntro, Section, LinkButton } from "@/components/ui/primitives";
export const metadata = { title: "Security Center" };
export default function Education() {
  return (
    <>
      <PageIntro eyebrow="Security Center" title="Inside the storefront.">
        Follow the design of the controls behind a customer order, from sign-in
        to ownership checks.
      </PageIntro>
      <Section>
        <div className="banner stack">
          <p className="eyebrow">Planned learning route</p>
          <h2>Who can open an order?</h2>
          <p>
            A future lesson will follow how the server checks that an order
            belongs to the signed-in customer. Implementation and control
            verification belong to later phases.
          </p>
          <LinkButton href="/style-guide" variant="secondary">
            Explore the design reference
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
