"use client";
import { useState } from "react";
import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  IconButton,
  Input,
  LinkButton,
  Select,
  SimulationNotice,
  Skeleton,
  Status,
} from "./primitives";
import { Dialog } from "./dialog";
export function Reference() {
  const [kind, setKind] = useState("empty");
  return (
    <div className="panels">
      <Card>
        <h2>Actions</h2>
        <div className="actions">
          <Button onClick={() => setKind("empty")}>Show empty example</Button>
          <LinkButton href="/security-center" variant="secondary">
            Security Center
          </LinkButton>
          <Button variant="quiet" onClick={() => setKind("error")}>
            Show error example
          </Button>
          <Button disabled>Unavailable</Button>
          <Button loading>Loading</Button>
          <IconButton
            label="Show loading example"
            onClick={() => setKind("loading")}
          >
            ↻
          </IconButton>
        </div>
        <Dialog
          title="Reset preview?"
          trigger="Open confirmation"
          confirm={{ label: "Reset preview", run: () => setKind("empty") }}
        >
          <p>Return the state selector to the empty example.</p>
        </Dialog>
      </Card>
      <Card>
        <h2>Fields and states</h2>
        <Input id="sample" label="Sample product" readOnly value="Halo One" />
        <Input
          id="missing"
          label="Missing sample selection"
          value=""
          readOnly
          error="A sample selection is required in this example."
        />
        <Select
          id="view"
          label="Preview state"
          value={kind}
          onChange={(e) => setKind(e.target.value)}
        >
          {["empty", "error", "loading", "unavailable"].map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </Select>
      </Card>
      <Card>
        <h2>Evidence labels</h2>
        <p>
          Label specimens for future events. These examples carry no recorded
          observations.
        </p>
        <div className="actions">
          {(["unknown", "client", "server", "simulated"] as const).map((k) => (
            <Status kind={k} key={k} />
          ))}
        </div>
        <SimulationNotice />
      </Card>
      <div aria-live="polite">
        {kind === "empty" ? (
          <EmptyState title="No items yet">
            This example has no records.
          </EmptyState>
        ) : kind === "error" ? (
          <ErrorState />
        ) : kind === "loading" ? (
          <Skeleton />
        ) : (
          <EmptyState title="Service unavailable">
            The selected preview has no connected data source.
          </EmptyState>
        )}
      </div>
    </div>
  );
}
