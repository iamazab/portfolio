"use client";

import { useEffect, useState } from "react";

export function Copy({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <div data-needs-js className="copy-address">
      <button type="button" className="button outline" onClick={copy}>
        Copy email
      </button>
      <span role="status">
        {status === "copied"
          ? "Email copied"
          : status === "manual"
            ? "Select the address to copy it."
            : ""}
      </span>
    </div>
  );
}
