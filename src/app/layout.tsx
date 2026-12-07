import { CartProvider } from "@/features/cart/state";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "SecZero", template: "%s · SecZero" },
  description:
    "An original electronics storefront and security education project. Local foundation preview.",
};
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FFFFFF",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
