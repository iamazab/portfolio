"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-solid !min-h-10 !px-5 !text-[14px]">
      Save as PDF
    </button>
  );
}
