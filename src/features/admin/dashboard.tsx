"use client";
import { useState } from "react";
import Link from "next/link";
import {
  FeaturePage,
  Directory,
  Facts,
} from "@/components/layout/feature-page";
import {
  Button,
  Select,
  Input,
  Skeleton,
  EmptyState,
  ErrorState,
} from "@/components/ui/primitives";
import { Dialog } from "@/components/ui/dialog";
import { sections } from "./data";
import { products, categories, money, stockLabel } from "../catalogue/data";
import { sampleOrder, orderTotal } from "../account/data";
import { scenarios } from "../education/data";
import { permissions } from "../privacy/data";
import { resultPath } from "@/config/review-routes";
type Row = {
  id: string;
  name: string;
  status: string;
  detail: string;
  caseSlug?: string;
};
type DashboardFixture = { provenance: "SIMULATED"; rows: Row[] };
function dataset(view: string): DashboardFixture {
  let rows: Row[];
  switch (view) {
    case "overview":
      rows = [
        {
          id: "STORE",
          name: "Catalogue stock",
          status: "Store",
          detail:
            products.length +
            " products across " +
            categories.length +
            " collections.",
        },
        {
          id: sampleOrder.id,
          name: "Sample order",
          status: "Fulfilment",
          detail: sampleOrder.status + " · " + money(orderTotal),
        },
        {
          id: "CASES",
          name: "Security case library",
          status: "Education",
          detail: scenarios.length + " authored cases available for review.",
          caseSlug: "idor",
        },
        {
          id: "PRIVACY",
          name: "Privacy lessons",
          status: "Education",
          detail: permissions.length + " contextual permission lessons.",
        },
      ];
      break;
    case "products":
    case "inventory":
      rows = products.map((p) => ({
        id: p.id,
        name: p.name,
        status: stockLabel(p.stock),
        detail:
          view === "inventory"
            ? p.stock + " units · " + p.finish
            : money(p.pricePaise) + " · " + p.kind,
      }));
      break;
    case "categories":
      rows = categories.map((c) => ({
        id: c.slug,
        name: c.label,
        status: "Published example",
        detail:
          products.filter((p) => p.category === c.slug).length +
          " product fixtures",
      }));
      break;
    case "orders":
      rows = [
        {
          id: sampleOrder.id,
          name: "Studio order",
          status: sampleOrder.status,
          detail: money(orderTotal) + " · one line item",
        },
      ];
      break;
    case "users":
      rows = [
        {
          id: "DEMO-A",
          name: "Demo Customer A",
          status: "Customer",
          detail: "Ownership example only",
        },
        {
          id: "DEMO-R",
          name: "Demo reviewer",
          status: "Reviewer",
          detail: "Role changes require authorized server enforcement",
        },
      ];
      break;
    case "privacy-analytics":
      rows = permissions.map((p, i) => ({
        id: p.slug,
        name: p.service,
        status: i % 2 ? "Denied example" : "Stopped example",
        detail:
          "Authored " +
          p.title.toLowerCase() +
          " state, zero actual observations",
      }));
      break;
    case "audit-log":
      rows = [
        {
          id: "AUD-01",
          name: "Sample product reviewed",
          status: "Review",
          detail: "Fictional reviewer · catalogue",
        },
        {
          id: "AUD-02",
          name: "Sample scenario revised",
          status: "Editorial",
          detail: "Fictional editor · case library",
        },
        {
          id: "AUD-03",
          name: "Remediation note reviewed",
          status: "Review",
          detail: "Fictional reviewer · remediation",
        },
      ];
      break;
    default:
      rows = scenarios.map((s, i) => ({
        id: s.id,
        name: s.title,
        status:
          view === "remediation"
            ? i % 2
              ? "Review proposed"
              : "Fix proposed"
            : view === "scenarios"
              ? s.level
              : view === "analytics"
                ? s.group
                : i % 3
                  ? "Review"
                  : "Priority",
        detail:
          view === "remediation"
            ? s.fix
            : view === "scenarios"
              ? s.feature
              : s.detect,
        caseSlug: s.slug,
      }));
  }
  return { provenance: "SIMULATED", rows };
}
export function Dashboard({ view }: { view: string }) {
  const [q, setQ] = useState(""),
    [filter, setFilter] = useState(""),
    [sort, changeSort] = useState("id"),
    [index, setIndex] = useState(0),
    [state, setState] = useState("populated");
  const data = dataset(view),
    rows = data.rows
      .filter(
        (r) =>
          (!filter || r.status === filter) &&
          (r.name + " " + r.id).toLowerCase().includes(q.trim().toLowerCase()),
      )
      .sort((a, b) =>
        sort === "name"
          ? a.name.localeCompare(b.name)
          : a.id.localeCompare(b.id),
      );
  const groups = Array.from(new Set(data.rows.map((r) => r.status)));
  const page = Math.min(index, Math.max(0, Math.ceil(rows.length / 4) - 1));
  return (
    <FeaturePage
      title={sections[view][0]}
      eyebrow="Synthetic admin preview · read only"
      intro={sections[view][1] + " All counts come from fictional records."}
    >
      <div className="workbench">
        <Directory
          label="Admin preview"
          items={Object.entries(sections).map(([s, [title]]) => ({
            href: "/preview/admin" + (s === "overview" ? "" : "/" + s),
            title,
          }))}
        />
        <div className="stack">
          <div className="metrics">
            <div>
              <strong>{data.rows.length}</strong>
              <span>Total fixture records</span>
            </div>
            <div>
              <strong>{rows.length}</strong>
              <span>Matching records</span>
            </div>
          </div>
          <h2>{sections[view][2]}</h2>
          <div className="filters">
            <Input
              id="filter-records"
              label="Search records"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setIndex(0);
              }}
            />
            <Select
              id="status-filter"
              label="Status"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setIndex(0);
              }}
            >
              <option value="">All statuses</option>
              {groups.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </Select>
            <Select
              id="order-records"
              label="Sort records"
              value={sort}
              onChange={(e) => {
                changeSort(e.target.value);
                setIndex(0);
              }}
            >
              <option value="id">Reference</option>
              <option value="name">Name</option>
            </Select>
            <Select
              id="record-state"
              label="View state"
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              {["populated", "empty", "loading", "error"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </Select>
          </div>
          {state === "loading" ? (
            <Skeleton />
          ) : state === "error" ? (
            <ErrorState retry={() => setState("populated")} />
          ) : state === "empty" || !rows.length ? (
            <EmptyState title="No matching records">
              Clear the filter or choose the populated view.
            </EmptyState>
          ) : (
            <>
              <div
                className="table-scroll"
                role="region"
                aria-label="Sample records"
                tabIndex={0}
              >
                <table>
                  <caption>
                    {data.provenance} · {sections[view][2]}
                  </caption>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Record</th>
                      <th>Status</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(page * 4, page * 4 + 4).map((r) => (
                      <tr key={r.id}>
                        <td>{r.id}</td>
                        <td>{r.name}</td>
                        <td>{r.status}</td>
                        <td>
                          <Dialog title={r.name} trigger={"Inspect " + r.id}>
                            <Facts
                              items={[
                                ["Source", "SIMULATED"],
                                ["Reference", r.id],
                                ["Status", r.status],
                                ["Detail", r.detail],
                              ]}
                            />
                            {r.caseSlug && (
                              <Link href={resultPath(r.caseSlug)}>
                                Open sample case record
                              </Link>
                            )}
                          </Dialog>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="actions">
                <Button
                  variant="secondary"
                  disabled={!page}
                  onClick={() => setIndex(page - 1)}
                >
                  Previous
                </Button>
                <span role="status">
                  Page {page + 1} of {Math.ceil(rows.length / 4)}
                </span>
                <Button
                  variant="secondary"
                  disabled={(page + 1) * 4 >= rows.length}
                  onClick={() => setIndex(page + 1)}
                >
                  Next
                </Button>
              </div>
            </>
          )}
          <details open>
            <summary>Distribution of matching fixture records</summary>
            <div className="chart">
              {groups.map((g) => {
                const n = rows.filter((r) => r.status === g).length;
                return (
                  <div key={g}>
                    <span>
                      {g} · {n}
                    </span>
                    <meter
                      aria-label={g}
                      min={0}
                      max={Math.max(rows.length, 1)}
                      value={n}
                    />
                  </div>
                );
              })}
            </div>
          </details>
          <p>
            Live administration and audit writes require future role checks and
            server records.
          </p>
        </div>
      </div>
    </FeaturePage>
  );
}
