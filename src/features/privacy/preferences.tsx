"use client";
import { useState } from "react";
import { Button } from "@/components/ui/primitives";
let selection: { functional: boolean; analytics: boolean } | null = null;
export function Preferences() {
  const [saved, save] = useState(selection),
    [functional, setF] = useState(selection?.functional ?? false),
    [analytics, setA] = useState(selection?.analytics ?? false);
  function choose(f: boolean, a: boolean) {
    selection = { functional: f, analytics: a };
    save(selection);
    setF(f);
    setA(a);
  }
  return (
    <section className="card stack">
      <h2>Customize preferences</h2>
      <p>
        These choices apply to this tab’s preview only. No tracking scripts or
        cookies are enabled.
      </p>
      <label>
        <input type="checkbox" checked disabled /> Necessary store functions
      </label>
      <label>
        <input
          type="checkbox"
          checked={functional}
          onChange={(e) => setF(e.target.checked)}
        />{" "}
        Optional preferences
      </label>
      <label>
        <input
          type="checkbox"
          checked={analytics}
          onChange={(e) => setA(e.target.checked)}
        />{" "}
        Optional measurement
      </label>
      <div className="actions">
        <Button onClick={() => choose(functional, analytics)}>
          Save choices
        </Button>
        <Button variant="secondary" onClick={() => choose(true, true)}>
          Accept all
        </Button>
        <Button variant="secondary" onClick={() => choose(false, false)}>
          Reject optional
        </Button>
      </div>
      <p role="status">
        {saved
          ? "Current choice · " +
            ([
              saved.functional && "preferences",
              saved.analytics && "measurement",
            ]
              .filter(Boolean)
              .join(" and ") || "necessary only")
          : "No choice yet"}
      </p>
    </section>
  );
}
