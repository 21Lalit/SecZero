import Link from "next/link";
import { Container } from "@/components/ui/primitives";
export function Footer() {
  return (
    <footer>
      <Container>
        <div className="footer-inner">
          <div>
            <strong>SecZero</strong>
            <p>Shop. Secure. Explore.</p>
          </div>
          <nav aria-label="Footer">
            <Link href="/security-center">Security Center</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/style-guide">Design reference</Link>
          </nav>
        </div>
        <p className="sub">
          Local foundation preview · fictional products and illustrative INR
          prices.
        </p>
      </Container>
    </footer>
  );
}
