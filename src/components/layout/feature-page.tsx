import Link from "next/link";
import type { ReactNode } from "react";
import { Container, PageIntro } from "@/components/ui/primitives";
export function FeaturePage({
  title,
  eyebrow,
  intro,
  parent,
  children,
}: {
  title: string;
  eyebrow: string;
  intro?: string;
  parent?: [string, string];
  children: ReactNode;
}) {
  return (
    <Container>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {parent && (
          <>
            <span>/</span>
            <Link href={parent[0]}>{parent[1]}</Link>
          </>
        )}
        <span>/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <PageIntro title={title} eyebrow={eyebrow}>
        {intro}
      </PageIntro>
      <div className="feature-body">{children}</div>
    </Container>
  );
}
export function Directory({
  items,
  label,
}: {
  items: { href: string; title: string; detail?: string }[];
  label: string;
}) {
  return (
    <nav className="directory" aria-label={label}>
      {items.map((item) => (
        <Link href={item.href} key={item.href}>
          <span>
            <strong>{item.title}</strong>
            {item.detail && <small>{item.detail}</small>}
          </span>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </nav>
  );
}
export function Facts({ items }: { items: string[][] }) {
  return (
    <dl className="facts">
      {items.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
