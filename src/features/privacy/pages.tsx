import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FeaturePage,
  Facts,
  Directory,
} from "@/components/layout/feature-page";
import { permissions, inspectors } from "./data";
import { Experiment } from "./experiment";
import { Preferences } from "./preferences";
export function PrivacyHome() {
  return (
    <FeaturePage
      eyebrow="Privacy & Exposure Lab"
      title="What you allowed. What remains."
      intro="Follow a service from its first permission request to a fictional receipt."
    >
      <h2>Choose a service</h2>
      <Directory
        label="Permission lessons"
        items={permissions.map((p) => ({
          href: "/privacy-lab/" + p.slug,
          title: p.title,
          detail: p.service,
        }))}
      />
      <h2>Inspect the lifecycle</h2>
      <Directory
        label="Privacy inspectors"
        items={Object.entries(inspectors).map(([s, title]) => ({
          href: "/privacy-lab/" + s,
          title,
        }))}
      />
    </FeaturePage>
  );
}
export function PrivacyDetail({ slug }: { slug: string }) {
  const p = permissions.find((x) => x.slug === slug);
  if (!p && !Object.hasOwn(inspectors, slug)) notFound();
  return (
    <FeaturePage
      eyebrow="Synthetic privacy preview"
      title={p?.title || inspectors[slug]}
      parent={["/privacy-lab", "Privacy Lab"]}
    >
      {p ? (
        <Experiment item={p} key={slug} />
      ) : slug === "cookies" ? (
        <>
          <h2>Safe cookie metadata</h2>
          <Facts
            items={[
              ["Sample cookie", "Session example"],
              ["Value", "[REDACTED]"],
              ["Configured SameSite", "Lax · design example"],
              ["Observed HttpOnly / expiry", "Unknown"],
              ["Purpose", "Necessary session handling"],
            ]}
          />
          <Link href="/cookies">Customize cookie preferences</Link>
        </>
      ) : slug === "permissions" ? (
        <>
          <p>
            Fictional initial state for each service. The browser’s actual
            settings are unknown.
          </p>
          <Directory
            label="Permission states"
            items={permissions.map((x) => ({
              title: x.title,
              detail: "Not requested · inactive · no receipt",
              href: "/privacy-lab/" + x.slug,
            }))}
          />
        </>
      ) : slug === "server-exposure" ? (
        <>
          <h2>Redacted request example</h2>
          <Facts
            items={[
              ["Provenance", "SIMULATED"],
              ["Request", "POST /example/snapshot · fictional metadata"],
              ["Cookie", "[REDACTED]"],
              ["Authorization", "Sample owner confirmation"],
              ["Receipt", "DEMO-R01 · hypothetical"],
              ["Expiry", "24 hours after the fictional receipt"],
              ["Removal", "Deletion example available in camera lesson"],
            ]}
          />
          <Link href="/privacy-lab/camera">Explore the sample receipt</Link>
        </>
      ) : slug === "timeline" ? (
        <>
          <h2>Digital footprint · illustrated sequence</h2>
          <Facts
            items={[
              [
                "09:00 · client-observed example",
                "Permission state shown in sample browser.",
              ],
              [
                "09:01 · user-confirmed example",
                "A sample submission was approved.",
              ],
              [
                "09:02 · server-confirmed example",
                "Authored receipt depicts what a server might later confirm.",
              ],
              [
                "09:03 · simulated",
                "Deletion illustrated. All times and records here are fictional.",
              ],
            ]}
          />
          <Link href="/privacy-lab/server-exposure">Inspect sample fields</Link>
        </>
      ) : (
        <>
          <h2>Review your choices</h2>
          {[
            "Review remembered browser grants",
            "Stop active resources",
            "Inspect prior receipts and expiry",
            "Review stored data deletion",
            "Review optional cookie categories",
          ].map((v) => (
            <label key={v}>
              <input type="checkbox" /> {v}
            </label>
          ))}
          <Link href="/cookies">Review preferences</Link>
        </>
      )}
    </FeaturePage>
  );
}
export function Cookies() {
  return (
    <FeaturePage title="Cookie preferences." eyebrow="Draft preference center">
      <Preferences />
      <Link href="/privacy-lab/cookies">Inspect sample metadata</Link>
    </FeaturePage>
  );
}
