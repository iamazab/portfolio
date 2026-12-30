"use client";

import { useEffect, useRef, useState } from "react";
import type { DemoId } from "../model";
import { Transcript } from "./Transcript";
import { Booking } from "./Booking";

const questions = [
  "How would you find the cause of a slow page?",
  "When would you add an index to a database?",
  "How would you test a payment integration?",
];

function Approval() {
  const [index, setIndex] = useState(0);
  const [approved, setApproved] = useState(false);
  return (
    <div className="deck">
      <div className="paper question" data-approved={approved}>
        <div className="paper-top">
          <svg
            aria-hidden="true"
            width="23"
            height="25"
            viewBox="0 0 24 26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 2h10l6 6v16H4z M14 2v7h6 M8 13h8 M8 18h5" />
          </svg>
          <span>Interview question</span>
          <span role="status" className="state">
            <span key={String(approved)}>
              {approved ? "Approved" : "Draft"}
            </span>
          </span>
        </div>
        <div className="sample-question" aria-live="polite">
          <span key={index}>{questions[index]}</span>
        </div>
        <div className="paper-actions" data-needs-js>
          <button
            onClick={() => {
              setIndex((index + 1) % questions.length);
              setApproved(false);
            }}
          >
            Next draft
          </button>
          <button className="solid" onClick={() => setApproved(!approved)}>
            {approved ? (
              "Undo"
            ) : (
              <>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                >
                  <path
                    d="m2 9 5 5L16 4"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                  />
                </svg>
                Approve
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

const sourceGroups = {
  Ads: ["Google Ads", "Meta Ads", "Reddit Ads"],
  Analytics: ["Google Analytics", "PostHog", "Microsoft Clarity"],
  Tools: ["Search Console", "Tag Manager", "Semrush"],
};
type Group = keyof typeof sourceGroups;

function Sources() {
  const [selected, setSelected] = useState<Group>("Ads");
  return (
    <div className="paper sources-list">
      <div className="paper-top">
        <span>Data sources</span>
        <span className="source-total">9 connected</span>
      </div>
      <div
        className="switcher"
        role="group"
        aria-label="Source category"
        data-needs-js
      >
        {(Object.keys(sourceGroups) as Group[]).map((group) => (
          <button
            key={group}
            aria-pressed={selected === group}
            onClick={() => setSelected(group)}
          >
            {group}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <ul key={selected}>
          {sourceGroups[selected].map((name) => (
            <li key={name}>
              <span className="source-initial" aria-hidden="true">
                {name.charAt(0)}
              </span>
              {name}
              <svg
                viewBox="0 0 20 20"
                width="17"
                height="17"
                aria-hidden="true"
              >
                <path
                  d="m4 10 4 4 8-9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const examples = {
  approval: Approval,
  sources: Sources,
  voice: Transcript,
  booking: Booking,
};

export function Example({ id, title }: { id: DemoId; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.32) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.32 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const Sample = examples[id];
  return (
    <div
      ref={ref}
      role="group"
      aria-label={title + " interactive example with sample data"}
      className={"stage " + id}
      data-seen={seen}
    >
      <Sample seen={seen} />
    </div>
  );
}
