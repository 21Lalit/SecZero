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
            <Link href="/cookies">Cookie preferences</Link>
            <Link href="/about">About</Link>
            <Link href="/gallery">Preview directory</Link>
          </nav>
        </div>
        <p className="sub">
          Demo store · fictional products and illustrative INR prices.
        </p>
      </Container>
    </footer>
  );
}
