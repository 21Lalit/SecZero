"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select } from "@/components/ui/primitives";
import { Directory } from "@/components/layout/feature-page";
import { scenarioPath, controlPath } from "@/config/review-routes";
import Link from "next/link";
import type { Scenario } from "./data";
export function ScenarioList({ rows }: { rows: Scenario[] }) {
  const [q, setQ] = useState(""),
    [difficulty, setLevel] = useState("");
  const visible = rows.filter(
    (s) =>
      (!difficulty || s.level === difficulty) &&
      (s.title + " " + s.feature)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <div className="filters">
        <Input
          id="scenario-search"
          label="Search scenarios"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Select
          id="difficulty"
          label="Difficulty"
          value={difficulty}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="">All levels</option>
          {Array.from(new Set(rows.map((s) => s.level))).map((v) => (
            <option key={v}>{v}</option>
          ))}
        </Select>
      </div>
      <p role="status">{visible.length} scenarios</p>
      <Directory
        label="Scenario catalogue"
        items={visible.map((s) => ({
          href: scenarioPath(s.slug),
          title: s.title,
          detail: s.id + " · " + s.level + " · " + s.feature,
        }))}
      />
      {!visible.length && (
        <Button
          variant="secondary"
          onClick={() => {
            setQ("");
            setLevel("");
          }}
        >
          Clear scenario filters
        </Button>
      )}
    </>
  );
}
const steps = [
  [
    "A customer signs in",
    "A session identifies the shopper before they request an order.",
    "authentication",
  ],
  [
    "An order has an owner",
    "The server must compare the shopper with the owner of the requested record.",
    "access-control",
  ],
  [
    "The server calculates the total",
    "Prices, stock and totals need to be checked at the point of purchase.",
    "checkout",
  ],
];
export function Tour() {
  const [i, setI] = useState(0),
    router = useRouter(),
    heading = useRef<HTMLHeadingElement>(null);
  function move(n: number) {
    setI(n);
    heading.current?.focus();
  }
  return (
    <div
      className="banner stack"
      onKeyDown={(e) => {
        if (e.key === "Escape") router.push("/security-center");
      }}
    >
      <p className="eyebrow">
        Tour preview · {i + 1} / {steps.length}
      </p>
      <h2 ref={heading} tabIndex={-1} aria-live="polite">
        {steps[i][0]}
      </h2>
      <p>{steps[i][1]}</p>
      <Link href={controlPath(steps[i][2])}>Read this control</Link>
      <div className="actions">
        <Button variant="secondary" disabled={!i} onClick={() => move(i - 1)}>
          Back
        </Button>
        {i < 2 ? (
          <Button onClick={() => move(i + 1)}>Next</Button>
        ) : (
          <Link className="action primary" href={scenarioPath("idor")}>
            Explore order ownership
          </Link>
        )}
        <Button variant="quiet" onClick={() => router.push("/security-center")}>
          Skip tour
        </Button>
      </div>
    </div>
  );
}
