import { Breadcrumbs, Container } from "@/components/ui/primitives";
export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container>
      <Breadcrumbs current="Security Center" />
      {children}
    </Container>
  );
}
