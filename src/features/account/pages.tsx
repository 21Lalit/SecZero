"use client";
import { Preferences } from "../privacy/preferences";
import { useState } from "react";
import Link from "next/link";
import {
  FeaturePage,
  Facts,
  Directory,
} from "@/components/layout/feature-page";
import { Button, Input, LinkButton, Select } from "@/components/ui/primitives";
import { Dialog } from "@/components/ui/dialog";
import { fixtureDate, orderTotal, sampleOrder, sampleAddress } from "./data";
import { money, productById } from "../catalogue/data";
export const accountLinks = [
  ["", "Overview"],
  ["profile", "Profile"],
  ["photo", "Profile photo"],
  ["addresses", "Addresses"],
  ["orders", "Order history"],
  ["privacy", "Privacy settings"],
];
export function Auth({ signup = false }: { signup?: boolean }) {
  const [shown, show] = useState(false),
    [filled, fill] = useState(false),
    [feedback, setFeedback] = useState(""),
    [state, setState] = useState("default");
  return (
    <FeaturePage
      eyebrow="Account access · frontend preview"
      title={signup ? "Create an account." : "Sign in."}
      intro="Real account access arrives in Phase 4. Use the supplied fictional credentials to inspect the form."
    >
      <form
        className="card stack narrow"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setFeedback(
            filled
              ? "Account service unavailable. No session was created."
              : "Choose the sample credentials first.",
          );
        }}
      >
        <Input
          id="demo-login"
          label="Sample email"
          type="text"
          readOnly
          value={filled ? "customer@example.invalid" : ""}
          error={
            feedback && !filled ? "Select the supplied example." : undefined
          }
        />
        <Input
          id="demo-secret"
          label="Sample password"
          type={shown ? "text" : "password"}
          readOnly
          value={filled ? "demo-only" : ""}
        />
        <div className="actions">
          <Button variant="quiet" onClick={() => show(!shown)}>
            {shown ? "Hide" : "Show"} sample password
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              fill(true);
              setFeedback("");
            }}
          >
            Use sample credentials
          </Button>
        </div>
        <Select
          id="auth-state"
          label="Form state preview"
          value={state}
          onChange={(e) => setState(e.target.value)}
        >
          {["default", "loading", "invalid credentials", "expired session"].map(
            (v) => (
              <option key={v}>{v}</option>
            ),
          )}
        </Select>
        <Button type="submit" loading={state === "loading"}>
          {signup ? "Preview registration" : "Preview sign-in"}
        </Button>
        <p role="status">
          {state === "default"
            ? feedback
            : state === "loading"
              ? "Loading example · change the preview state to exit."
              : state === "expired session"
                ? "Session expired in this example."
                : "The supplied credentials could not be accepted."}
        </p>
      </form>
      <nav>
        <Link href={signup ? "/auth/sign-in" : "/auth/sign-up"}>
          {signup ? "Sign in preview" : "Registration preview"}
        </Link>
        <Link href="/preview/account">Explore synthetic account</Link>
        <Link href="/security-center/controls/authentication">
          Session controls
        </Link>
      </nav>
    </FeaturePage>
  );
}
function Photo() {
  const [photo, setPhoto] = useState("none"),
    [step, setStep] = useState("idle");
  return (
    <div className="card stack">
      <div className="avatar" aria-label="Abstract sample avatar">
        {photo === "saved" ? "◉" : "◇"}
      </div>
      <h2>Profile photograph</h2>
      <p>
        Use an illustration to rehearse the choice. No camera or file access.
      </p>
      {step === "idle" ? (
        <div className="actions">
          {["Take photo", "Upload photo"].map((n) => (
            <Button key={n} variant="secondary" onClick={() => setStep(n)}>
              {n} preview
            </Button>
          ))}
          <Button variant="quiet" onClick={() => setStep("skipped")}>
            Skip
          </Button>
          {photo === "saved" && (
            <Dialog
              title="Delete sample photo?"
              trigger="Delete photo"
              confirm={{ label: "Delete sample", run: () => setPhoto("none") }}
            >
              Remove the illustrated photo from this page.
            </Dialog>
          )}
        </div>
      ) : (
        <>
          <p>
            {step === "skipped"
              ? "Photo skipped."
              : step === "denied"
                ? "Permission denied in this example. Choose the file illustration or skip."
                : step === "review"
                  ? "Review the sample illustration before confirming."
                  : step + " · fictional illustration selected."}
          </p>
          <div className="actions">
            {step === "review" ? (
              <Button
                onClick={() => {
                  setPhoto("saved");
                  setStep("idle");
                }}
              >
                Confirm sample upload
              </Button>
            ) : (
              !["skipped", "denied"].includes(step) && (
                <Button onClick={() => setStep("review")}>Review sample</Button>
              )
            )}
            {step === "Take photo" && (
              <Button variant="quiet" onClick={() => setStep("denied")}>
                Preview denial
              </Button>
            )}
            <Button variant="secondary" onClick={() => setStep("idle")}>
              Cancel / return
            </Button>
          </div>
        </>
      )}
      <p role="status">
        {photo === "saved"
          ? "Sample photo selected in memory."
          : "No photo selected."}
      </p>
      <Link href="/privacy-lab/camera">Camera permission lesson</Link>
    </div>
  );
}
export function AccountPreview({ view }: { view: string }) {
  const [entry, setEntry] = useState(true),
    [draft, setDraft] = useState(""),
    [addressLabel, setAddressLabel] = useState(sampleAddress.label),
    [message, setMessage] = useState(""),
    [name, setName] = useState("Studio guest");
  const title =
    accountLinks.find(([s]) => s === view)?.[1] ||
    (view === "sign-out" ? "Sign out" : "Order " + sampleOrder.id);
  return (
    <FeaturePage
      title={title}
      eyebrow="Synthetic account preview"
      intro="Demo Customer A · public fixture. This page grants no customer access."
    >
      <div className="workbench">
        <Directory
          label="Account preview navigation"
          items={accountLinks.map(([s, title]) => ({
            title,
            href: "/preview/account" + (s ? "/" + s : ""),
          }))}
        />
        <div className="stack">
          {view === "photo" ? (
            <Photo />
          ) : view === "profile" ? (
            <>
              <h2>Profile suggestion</h2>
              <p>Sample email · customer@example.invalid</p>
              <Input
                id="profile"
                label="Fictional display name only"
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Button
                onClick={() =>
                  setMessage(
                    name.trim()
                      ? "Local profile preview updated."
                      : "Choose a fictional name.",
                  )
                }
              >
                Preview profile
              </Button>
              <Link href="/preview/account/photo">
                Choose or skip a profile photo
              </Link>
            </>
          ) : view === "addresses" ? (
            <>
              <h2>Delivery labels</h2>
              {entry ? (
                <>
                  <p>
                    {addressLabel} · {sampleAddress.city}
                  </p>
                  <Dialog
                    title="Remove the sample address?"
                    trigger="Remove address"
                    confirm={{
                      label: "Confirm removal",
                      run: () => setEntry(false),
                    }}
                  >
                    Only this screen will change.
                  </Dialog>
                </>
              ) : (
                <p>No saved address examples.</p>
              )}
              <Input
                id="address-label"
                label="Fictional address label"
                value={draft}
                maxLength={40}
                onChange={(e) => setDraft(e.target.value)}
              />
              <Button
                onClick={() => {
                  if (draft.trim()) {
                    setEntry(true);
                    setAddressLabel(draft.trim());
                    setMessage("Sample label selected.");
                  } else setMessage("Enter a fictional label.");
                }}
              >
                Preview address
              </Button>
            </>
          ) : view === "orders" ? (
            <>
              <h2>Sample purchases</h2>
              <Button variant="secondary" onClick={() => setEntry(!entry)}>
                {entry ? "Preview empty history" : "Show example order"}
              </Button>
              {entry ? (
                <Link href={"/preview/account/orders/" + sampleOrder.id}>
                  {sampleOrder.id} · {fixtureDate(sampleOrder.date)} ·{" "}
                  {sampleOrder.status} · {money(orderTotal)}
                </Link>
              ) : (
                <p>No sample orders.</p>
              )}
              <Link href="/privacy-lab/notifications">
                Preview order alerts
              </Link>
            </>
          ) : view.startsWith("orders/") ? (
            <>
              <Facts
                items={[
                  ["Reference", sampleOrder.id],
                  ["Placed", fixtureDate(sampleOrder.date)],
                  ["Product", productById(sampleOrder.lines[0].id)!.name],
                  ["Total", money(orderTotal)],
                  ["Status", sampleOrder.status],
                  [
                    "Delivery",
                    sampleAddress.label + " · " + sampleAddress.city,
                  ],
                  ["Quantity", String(sampleOrder.lines[0].quantity)],
                ]}
              />
              <Link href="/attack-lab/scenarios/idor">
                Explore order ownership
              </Link>
              <Link href="/privacy-lab/clipboard">
                Copy or paste reference preview
              </Link>
            </>
          ) : view === "privacy" ? (
            <>
              <h2>Permission and retention choices</h2>
              <Preferences />
              <Directory
                label="Settings"
                items={[
                  { title: "Cookie preferences", href: "/cookies" },
                  {
                    title: "Permission examples",
                    href: "/privacy-lab/permissions",
                  },
                  {
                    title: "Privacy checklist",
                    href: "/privacy-lab/checklist",
                  },
                ]}
              />
            </>
          ) : view === "sign-out" ? (
            <>
              <h2>End the sample view?</h2>
              <p>There is no signed-in session.</p>
              <Link href="/">Leave preview</Link>
              <Link href="/preview/account">Cancel</Link>
            </>
          ) : (
            <>
              <h2>Studio guest</h2>
              <p>
                Your sample profile has a delivery label and one order. Add a
                photo or explore how access to an order will be checked.
              </p>
              <LinkButton href="/preview/account/profile">
                Review profile
              </LinkButton>
              <Link href="/preview/auth/sign-out">Sign-out preview</Link>
              <Link href="/preview/account/privacy">
                Review privacy settings
              </Link>
            </>
          )}
          <p role="status">{message}</p>
        </div>
      </div>
    </FeaturePage>
  );
}
