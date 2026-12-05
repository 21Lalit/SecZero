import {
  Breadcrumbs,
  Container,
  EmptyState,
  LinkButton,
  PageIntro,
  Section,
} from "@/components/ui/primitives";
export function FoundationShell({
  title,
  description,
  phase,
  access,
}: {
  title: string;
  description: string;
  phase: string;
  access?: string;
}) {
  return (
    <Container>
      <Breadcrumbs current={title} />
      <PageIntro eyebrow="Foundation preview" title={title}>
        {description}
      </PageIntro>
      <Section>
        <EmptyState title={phase}>
          {access || "This route is ready for its future interface."}
        </EmptyState>
        <div className="actions">
          <LinkButton href="/" variant="secondary">
            Back to store
          </LinkButton>
        </div>
      </Section>
    </Container>
  );
}
