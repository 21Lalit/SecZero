"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/features/cart/state";
import { useRouter, usePathname } from "next/navigation";
import { primary, utility } from "@/config/navigation";
import { Dialog } from "@/components/ui/dialog";

export function Header() {
  const path = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const links = primary.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={
        path === href || path.startsWith(href + "/") ? "page" : undefined
      }
    >
      {label}
    </Link>
  ));
  return (
    <header>
      <div className="nav-inner">
        <Link href="/" aria-label="SecZero home">
          <Image
            src="/brand/wordmark.svg"
            width={125}
            height={28}
            alt="SecZero"
            unoptimized
          />
        </Link>
        <nav aria-label="Primary" className="desktop-nav">
          {links}
        </nav>
        <div className="tools">
          <Dialog title="Search the catalogue" trigger="Search" compact={false}>
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                const query = String(
                  new FormData(e.currentTarget).get("q") || "",
                ).trim();
                e.currentTarget.closest("dialog")?.close();
                router.push(
                  "/shop" + (query ? "?q=" + encodeURIComponent(query) : ""),
                );
              }}
            >
              <label htmlFor="global-query">Product or collection</label>
              <input id="global-query" name="q" type="search" maxLength={100} />
              <button className="action primary">Search products</button>
            </form>
          </Dialog>
          <nav aria-label="Store utilities">
            {utility.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  path === href || path.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
              >
                {label}
                {href === "/cart" && count > 0 ? " (" + count + ")" : ""}
              </Link>
            ))}
          </nav>
          <Dialog title="Explore SecZero" trigger="Open navigation" compact>
            <nav aria-label="Compact navigation" className="stack">
              {links}
            </nav>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
