import { Breadcrumbs, Container, PageIntro } from "@/components/ui/primitives";
import { Reference } from "@/components/ui/reference";
export const metadata = { title: "Design reference" };
export default function StyleGuide() {
  return (
    <Container>
      <Breadcrumbs current="Design reference" />
      <PageIntro
        eyebrow="Non-sensitive design reference"
        title="Component studio"
      >
        Inspect the shared controls, typography and feedback states used
        throughout SecZero.
      </PageIntro>
      <Reference />
    </Container>
  );
}
