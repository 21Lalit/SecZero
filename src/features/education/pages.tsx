import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FeaturePage,
  Directory,
  Facts,
} from "@/components/layout/feature-page";
import { LinkButton } from "@/components/ui/primitives";
import { scenarios, groups, controls } from "./data";
import {
  controlPath,
  scenarioPath,
  resultPath,
  previewPath,
  runPage,
} from "@/config/review-routes";
import { ScenarioList, Tour } from "./interactions";
export function SecurityHome() {
  return (
    <FeaturePage
      title="Inside the storefront."
      eyebrow="Security Center"
      intro="Trace the planned controls behind a customer order, from sign-in to the final total."
    >
      <div className="banner stack">
        <p className="eyebrow">Guided tour · 3 stops</p>
        <h2>Who can open an order?</h2>
        <p>
          Follow one fictional purchase across the browser, server and database.
        </p>
        <LinkButton href="/security-center/tour">Preview the tour</LinkButton>
      </div>
      <h2>Control catalogue</h2>
      <Directory
        label="Controls"
        items={controls.map((c) => ({
          href: controlPath(c.slug),
          title: c.title,
          detail: c.feature,
        }))}
      />
    </FeaturePage>
  );
}
export function Control({ slug }: { slug: string }) {
  const c = controls.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <FeaturePage
      title={c.title}
      eyebrow="Control reference · planned and unverified"
      parent={["/security-center", "Security Center"]}
      intro={c.plain}
    >
      <Facts
        items={[
          ["Feature", c.feature],
          ["Data or action", c.action],
          ["Risk", c.risk],
          ["Intended control", c.control],
          ["Implementation layer", c.layer],
          ["Safe review", c.verify],
          ["Remediation", c.fix],
        ]}
      />
      <h2>Continue learning</h2>
      <p>{c.reading}</p>
      <nav>
        <Link href={scenarioPath(c.scenario)}>Related scenario</Link>
        <Link href="/security-center/tour">Preview guided tour</Link>
        <Link href="/security-center">All control references</Link>
      </nav>
    </FeaturePage>
  );
}
export function TourPage() {
  return (
    <FeaturePage
      title="An order, step by step."
      eyebrow="Guided tour preview"
      parent={["/security-center", "Security Center"]}
      intro="Explore the intended decisions. Progress lasts only while this page is open."
    >
      <Tour />
    </FeaturePage>
  );
}
export function AttackHome({ category }: { category?: string }) {
  if (category && !Object.hasOwn(groups, category)) notFound();
  return (
    <FeaturePage
      title={category ? groups[category] : "Attack Lab."}
      eyebrow="Synthetic case library"
      parent={category ? ["/attack-lab", "Attack Lab"] : undefined}
      intro="Explore fictional case records, their consequences and the controls designed to address them."
    >
      <h2>{category ? "Cases in this category" : "Seven areas of study"}</h2>
      {!category && (
        <Directory
          label="Case categories"
          items={Object.entries(groups).map(([s, title]) => ({
            title,
            href: "/attack-lab/" + s,
            detail: scenarios.filter((v) => v.group === s).length + " cases",
          }))}
        />
      )}
      <ScenarioList
        rows={
          category ? scenarios.filter((s) => s.group === category) : scenarios
        }
      />
      <Link href="/lab/impact">Impact Explorer</Link>
    </FeaturePage>
  );
}
export function ScenarioPage({ slug }: { slug: string }) {
  const s = scenarios.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <FeaturePage
      title={s.title}
      eyebrow={s.id + " · " + s.level}
      parent={["/attack-lab/" + s.group, groups[s.group]]}
      intro={s.weakness}
    >
      <p className="note">
        SYNTHETIC PREVIEW · Read-only case study. All identities and outcomes
        are authored examples. Any future vulnerable exercise belongs in a
        separately authorized local environment.
      </p>
      <Facts
        items={[
          ["Affected feature", s.feature],
          ["Starting conditions", s.precondition],
          ["Security property", s.cia],
          ["Illustrative outcome", s.observed],
          ["Detection", s.detect],
          ["Remediation", s.fix],
          ["Expected retest", s.protected],
        ]}
      />
      <nav>
        <LinkButton href={resultPath(slug)}>View sample result</LinkButton>
        <Link href={controlPath(s.control)}>Planned control</Link>
        <Link href={previewPath(s.back)}>Return to feature</Link>
      </nav>
    </FeaturePage>
  );
}
export function ImpactHome() {
  return (
    <FeaturePage
      title="Impact Explorer."
      eyebrow="Fictional case records"
      parent={["/attack-lab", "Attack Lab"]}
      intro="Compare the evidence in each authored example with its possible consequences."
    >
      <Directory
        label="Impact cases"
        items={scenarios.map((s) => ({
          href: runPage("impact", s.slug),
          title: s.title,
          detail: s.id + " · " + s.cia,
        }))}
      />
    </FeaturePage>
  );
}
const views: Record<string, string> = {
  results: "Scenario result",
  impact: "Impact analysis",
  report: "Incident report",
  remediation: "Remediation",
  retest: "Retest preview — not executed",
};
export function RunView({ view, slug }: { view: string; slug: string }) {
  const s = scenarios.find((x) => x.slug === slug);
  if (!s || !Object.hasOwn(views, view)) notFound();
  const evidence = [
    ["Record provenance", "SIMULATED · authored fixture"],
    ["Run", "demo-" + slug],
    ["Request ID", "DEMO-" + s.id],
    ["Illustrative time", "14 Oct 2026 · 09:00 UTC"],
    ["Sample request", "GET /examples/" + slug],
    ["Actor", "Demo reviewer"],
    ["Cookie", "[REDACTED]"],
    ...s.evidence,
  ];
  return (
    <FeaturePage
      eyebrow="SIMULATED SECURITY INCIDENT"
      title={views[view]}
      parent={["/lab/impact", "Impact Explorer"]}
      intro={s.title + " · demo-" + slug}
    >
      <div className="workbench">
        <Directory
          label="Case record navigation"
          items={Object.entries(views).map(([k, title]) => ({
            title,
            href: k === "results" ? resultPath(slug) : runPage(k, slug),
          }))}
        />
        <article className="stack">
          {view === "results" || view === "report" ? (
            <>
              <h2>
                {view === "report"
                  ? "Incident narrative"
                  : "Illustrated outcome"}
              </h2>
              <p>{s.observed}</p>
              <h3>Redacted evidence</h3>
              <Facts items={evidence} />
              {view === "report" && (
                <>
                  <h3>Possible consequence</h3>
                  <p>{s.hypothetical}</p>
                  <h3>Response</h3>
                  <p>{s.fix}</p>
                </>
              )}
            </>
          ) : view === "impact" ? (
            <>
              <h2>What the record depicts</h2>
              <p>{s.observed}</p>
              <h3>Hypothetical impact</h3>
              <p>{s.hypothetical}</p>
              <Facts
                items={[
                  ["Affected feature", s.feature],
                  ["Security property", s.cia],
                  ["Root cause", s.weakness],
                  [
                    "Missing control",
                    controls.find((c) => c.slug === s.control)!.control,
                  ],
                ]}
              />
            </>
          ) : view === "remediation" ? (
            <>
              <h2>Recommended change</h2>
              <p>{s.fix}</p>
              <h3>Review signal</h3>
              <p>{s.detect}</p>
            </>
          ) : (
            <>
              <h2>Expected secure outcome</h2>
              <p>{s.protected}</p>
              <p>
                No retest has run. Review of an implemented control belongs to
                Phase 8.
              </p>
            </>
          )}
          <nav>
            <Link href={controlPath(s.control)}>Control reference</Link>
            <Link href={scenarioPath(slug)}>Scenario detail</Link>
            <Link href={previewPath(s.back)}>Return to feature</Link>
          </nav>
        </article>
      </div>
    </FeaturePage>
  );
}
