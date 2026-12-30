"use client";

import { useState } from "react";
import { cases } from "@/lib/data";
import { PlusIcon } from "./icons";

export function WorkIndex() {
  const [open, setOpen] = useState<string | null>(cases[0]?.id ?? null);

  return (
    <div>
      {cases.map((c) => {
        const isOpen = open === c.id;
        return (
          <article key={c.id} className="work-row" data-open={isOpen ? "true" : "false"} data-reveal>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : c.id)}
                aria-expanded={isOpen}
                aria-controls={`case-${c.id}`}
                className="work-head group"
              >
                <span className="mono work-index text-[var(--ink-3)]">{c.id}</span>
                <span className="min-w-0">
                  <span className="work-title block">{c.title}</span>
                  <span className="mono mt-1.5 block text-[var(--ink-3)] md:hidden">
                    {c.org} · {c.period}
                  </span>
                </span>
                <span className="hidden text-[14px] leading-snug text-[var(--ink-2)] md:block">
                  <span className="block">{c.org}</span>
                  <span className="mono mt-1 block text-[var(--ink-3)]">{c.period}</span>
                </span>
                <span className="work-toggle">
                  <PlusIcon />
                </span>
              </button>
            </h3>

            <div className="work-body" id={`case-${c.id}`} aria-hidden={!isOpen}>
              <div>
                <div className="work-inner">
                  <div className="grid gap-8 md:grid-cols-[1fr_190px] md:gap-12">
                    <div>
                      <p className="pretty text-[17px] leading-relaxed text-[var(--ink)] sm:text-[19px]">{c.headline}</p>
                      <p className="pretty mt-4 leading-relaxed text-[var(--ink-2)]">{c.body}</p>
                      <ul className="mt-7 space-y-2.5 border-t border-[var(--rule)] pt-6 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        {c.points.map((p) => (
                          <li key={p} className="point">
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <aside className="flex flex-col gap-5 md:border-l md:border-[var(--rule)] md:pl-6">
                      <div>
                        <p className="mono text-[var(--ink-3)]">Result</p>
                        <p className="display mt-2 text-[1.6rem] text-[var(--accent)]">{c.metric}</p>
                      </div>
                      <div>
                        <p className="mono text-[var(--ink-3)]">Stack</p>
                        <ul className="mt-2.5 flex flex-wrap gap-1.5">
                          {c.stack.map((s) => (
                            <li key={s} className="chip">
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </aside>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
