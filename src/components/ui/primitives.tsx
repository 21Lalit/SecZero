import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  ComponentProps,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

type Variant = "primary" | "secondary" | "quiet";
export function Button({
  variant = "primary",
  loading,
  children,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      className={`action ${variant}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {children}
      {loading && " …"}
    </button>
  );
}
export function LinkButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <Link href={href} className={`action ${variant}`}>
      {children}
    </Link>
  );
}
export function IconButton({
  label,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button type="button" {...props} aria-label={label} className="icon-button">
      {children}
    </button>
  );
}
export function Container({ children }: { children: ReactNode }) {
  return <div className="container-inner">{children}</div>;
}
export function Section({ children, ...props }: ComponentProps<"section">) {
  return (
    <section className="section" {...props}>
      {children}
    </section>
  );
}
export function Card({ children }: { children: ReactNode }) {
  return <article className="card stack">{children}</article>;
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="intro stack">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}
export function Label({ id, children }: { id: string; children: ReactNode }) {
  return <label htmlFor={id}>{children}</label>;
}
export function FieldError({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <p id={id} className="field-error">
      {children}
    </p>
  );
}
export function Input({
  id,
  label,
  error,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
}) {
  return (
    <div className="field">
      <Label id={id}>{label}</Label>
      <input
        {...props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? id + "-error" : props["aria-describedby"]}
      />
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </div>
  );
}
export function Select({
  id,
  label,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { id: string; label: string }) {
  return (
    <div className="field">
      <Label id={id}>{label}</Label>
      <select id={id} {...props}>
        {children}
      </select>
    </div>
  );
}
const indicators = {
  unknown: ["?", "Unverified"],
  client: ["◉", "Client-observed"],
  server: ["✓", "Server-confirmed"],
  simulated: ["◇", "Simulated"],
} as const;
export function Status({ kind }: { kind: keyof typeof indicators }) {
  const [symbol, label] = indicators[kind];
  return (
    <span className="status">
      <span aria-hidden="true">{symbol}</span> {label}
    </span>
  );
}
export function SimulationNotice() {
  return (
    <p className="note">
      <Status kind="simulated" /> Illustrative sample. No live event was
      recorded.
    </p>
  );
}
export function Skeleton() {
  return (
    <div role="status" className="card stack">
      <span>Loading this page…</span>
      <div className="skeleton" aria-hidden="true" />
    </div>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <h2>{title}</h2>
      <p>{children}</p>
    </Card>
  );
}
export function ErrorState({ retry }: { retry?: () => void }) {
  return (
    <Card>
      <h2>Page unavailable</h2>
      <p>We couldn’t load this view. You can return to the store.</p>
      <div className="actions">
        {retry && <Button onClick={retry}>Try again</Button>}
        <LinkButton href="/" variant="secondary">
          Return home
        </LinkButton>
      </div>
    </Card>
  );
}
export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
