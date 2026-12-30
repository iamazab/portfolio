"use client";

export default function PrintButton() {
  return (
    <button
      data-needs-js
      type="button"
      onClick={() => window.print()}
      className="btn !min-h-11 !px-5 !text-[14px]"
    >
      Save as PDF
    </button>
  );
}
