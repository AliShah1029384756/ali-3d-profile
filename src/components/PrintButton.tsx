"use client";

export default function PrintButton() {
  return (
    <button className="cv-print-button" type="button" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
