"use client";
export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="btn btn-dark !min-h-11 shrink-0 whitespace-nowrap !rounded-full !px-5 !text-sm"
    >
      Download PDF
    </button>
  );
}
