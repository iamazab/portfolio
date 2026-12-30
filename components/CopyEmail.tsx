"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { CheckIcon, CopyIcon } from "./icons";

type State = "idle" | "copied" | "failed";

export function CopyEmail({ variant = "ghost" }: { variant?: "ghost" | "solid" }) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const flash = (next: State) => {
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  };

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        flash("copied");
        return;
      }
      throw new Error("no clipboard api");
    } catch {
      // Older browsers and blocked permissions: fall back to a selection copy.
      try {
        const field = document.createElement("textarea");
        field.value = profile.email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(field);
        flash(ok ? "copied" : "failed");
      } catch {
        flash("failed");
      }
    }
  };

  const label = state === "copied" ? "Address copied" : state === "failed" ? "Select the address" : "Copy address";

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`btn ${variant === "solid" ? "btn-solid" : "btn-ghost"} max-w-full`}
    >
      <span className="truncate">{label}</span>
      {state === "copied" ? <CheckIcon className="h-4 w-4 shrink-0" /> : <CopyIcon className="h-4 w-4 shrink-0 opacity-60" />}
    </button>
  );
}
