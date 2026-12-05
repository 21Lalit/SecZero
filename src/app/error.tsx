"use client";
import { Container, ErrorState, PageIntro } from "@/components/ui/primitives";
export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container>
      <PageIntro eyebrow="Recovery" title="Something went wrong" />
      <ErrorState retry={reset} />
    </Container>
  );
}
