"use client";
import { useState } from "react";
import Link from "next/link";
import { Button, Select } from "@/components/ui/primitives";
import { Facts } from "@/components/layout/feature-page";
import { Dialog } from "@/components/ui/dialog";
import { previewPath } from "@/config/review-routes";
import type { PermissionPreview } from "./data";
type PermissionState =
  "Not requested" | "Granted" | "Denied" | "Unsupported" | "Unknown";
export function Experiment({ item }: { item: PermissionPreview }) {
  const [started, start] = useState(false),
    [permission, permit] = useState<PermissionState>("Not requested"),
    [active, useResource] = useState(false),
    [receipt, retain] = useState("None"),
    [revealed, reveal] = useState(false),
    [copy, setCopy] = useState(false),
    [note, setNote] = useState("");
  function reset() {
    start(false);
    permit("Not requested");
    useResource(false);
    retain("None");
    reveal(false);
    setCopy(false);
    setNote("");
  }
  return (
    <>
      <p className="note">
        SYNTHETIC PREVIEW · All states, timestamps and receipts are fictional.
        This page uses no device.
      </p>
      <div className="panels">
        <section className="card stack">
          <h2>{item.service}</h2>
          <p>{item.purpose}</p>
          {!started ? (
            <Button onClick={() => start(true)}>
              Continue to permission preview
            </Button>
          ) : (
            <>
              <Select
                id="permission-state"
                label="Permission state preview"
                value={permission}
                onChange={(e) => {
                  permit(e.target.value as PermissionState);
                  useResource(false);
                }}
              >
                {[
                  "Not requested",
                  "Granted",
                  "Denied",
                  "Unsupported",
                  "Unknown",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </Select>
              {permission === "Granted" ? (
                <div className="actions">
                  <Button disabled={active} onClick={() => useResource(true)}>
                    {item.slug === "clipboard"
                      ? "Preview explicit clipboard read"
                      : "Start sample use"}
                  </Button>
                  <Button
                    variant="secondary"
                    disabled={!active}
                    onClick={() => useResource(false)}
                  >
                    Stop sample use
                  </Button>
                </div>
              ) : (
                <p>
                  {permission === "Denied"
                    ? "The request was declined. Continue with the manual alternative."
                    : permission === "Unsupported"
                      ? "This example browser lacks the requested capability. Use the alternative."
                      : "Select a sample permission state to explore the next step."}
                </p>
              )}
              <Button variant="quiet" onClick={reset}>
                Cancel and reset
              </Button>
            </>
          )}
          {item.slug === "clipboard" && (
            <>
              <Button variant="secondary" onClick={() => setCopy(true)}>
                Preview copying sample reference
              </Button>
              {copy && (
                <p role="status">
                  Copy example · SZ-1042. Your clipboard is unchanged.
                </p>
              )}
            </>
          )}
          <Link href={previewPath(item.destination)}>{item.alternative}</Link>
        </section>
        <section className="card stack">
          <h2>Data lifecycle</h2>
          <Facts
            items={[
              ["Browser permission", permission],
              ["Resource use", active ? "Active sample" : "Stopped / inactive"],
              [
                "Transmission",
                receipt === "None"
                  ? "No sample receipt"
                  : "Illustrative receipt · DEMO-R01",
              ],
              [
                "Retention",
                receipt === "Retained"
                  ? "Sample retained for 24 hours"
                  : receipt === "Deleted"
                    ? "Deletion preview"
                    : "Nothing retained",
              ],
            ]}
          />
          <p>
            Stopping sample use leaves the permission decision and any earlier
            receipt visible.
          </p>
        </section>
      </div>
      {item.slug === "camera" && started && (
        <div className="banner stack">
          <p className="eyebrow">Educational reveal · 02:00 illustrated</p>
          <h2>Permission can outlast a preview.</h2>
          <p>
            This is an illustrated two-minute checkpoint. No camera or timer is
            running.
          </p>
          <Button onClick={() => reveal(true)}>Show two-minute reveal</Button>
          {revealed && (
            <>
              <p>
                A browser may remember permission after the resource stops.
                Inspect the permission and active-use rows separately.
              </p>
              <div className="actions">
                <Button variant="secondary" onClick={() => useResource(false)}>
                  Stop camera example
                </Button>
                <Button
                  disabled={permission !== "Granted"}
                  onClick={() => useResource(true)}
                >
                  Continue camera example
                </Button>
              </div>
            </>
          )}
        </div>
      )}
      {started && (
        <section className="stack">
          <h2>{item.sample}</h2>
          {active && receipt !== "Retained" && (
            <Dialog
              title="Submit a fictional sample?"
              trigger="Review sample submission"
              confirm={{
                label: "Confirm sample receipt preview",
                run: () => {
                  retain("Retained");
                  setNote("Fictional receipt displayed. No transfer occurred.");
                },
              }}
            >
              This illustrates a separate submission choice. Nothing leaves this
              browser.
            </Dialog>
          )}
          {receipt === "Retained" && (
            <Button
              onClick={() => {
                retain("Deleted");
                setNote("Deletion shown for the fictional record.");
              }}
            >
              Delete Now · preview
            </Button>
          )}
          <p role="status">{note}</p>
        </section>
      )}
      <details>
        <summary>Browser settings and revocation</summary>
        <p>
          Use your browser’s site-permission settings to review or revoke an
          actual grant. Screen selection is browser-controlled. This preview
          cannot read existing notifications or change browser permissions.
        </p>
      </details>
    </>
  );
}
