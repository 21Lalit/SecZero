"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primary, utility } from "@/config/navigation";
import { Dialog } from "@/components/ui/dialog";

export function Header() {
  const path = usePathname();
  const links = primary.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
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
          <nav aria-label="Store utilities">
            {utility.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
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
