import { Container } from "@/components/ui/primitives";
export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Container>{children}</Container>;
}
