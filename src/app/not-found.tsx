import { Container, LinkButton, PageIntro } from "@/components/ui/primitives";
export default function NotFoundState() {
  return (
    <Container>
      <PageIntro eyebrow="404" title="Page not found">
        This address does not lead to a SecZero page.
      </PageIntro>
      <LinkButton href="/">Return home</LinkButton>
    </Container>
  );
}
