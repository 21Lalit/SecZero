"use client";
import { useId, useRef, type ReactNode } from "react";
import { Button } from "./primitives";

export function Dialog({
  title,
  trigger,
  children,
  compact = false,
  confirm,
}: {
  title: string;
  trigger: string;
  children: ReactNode;
  compact?: boolean;
  confirm?: { label: string; run: () => void };
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const heading = useId();
  return (
    <>
      <button
        ref={opener}
        type="button"
        aria-haspopup="dialog"
        aria-label={trigger}
        className={compact ? "icon-button menu-trigger" : "action secondary"}
        onClick={() => ref.current?.showModal()}
      >
        {compact ? <span aria-hidden="true">☰</span> : trigger}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={heading}
        onClose={() => opener.current?.focus()}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) ref.current?.close();
        }}
      >
        <div className="stack">
          <h2 id={heading}>{title}</h2>
          <Button variant="secondary" onClick={() => ref.current?.close()}>
            {confirm ? "Cancel" : "Close"}
          </Button>
          {children}
          {confirm && (
            <Button
              onClick={() => {
                confirm.run();
                ref.current?.close();
              }}
            >
              {confirm.label}
            </Button>
          )}
        </div>
      </dialog>
    </>
  );
}
