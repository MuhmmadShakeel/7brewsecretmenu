"use client";

export function PrintButton() {
  return <button className="copy-order" type="button" onClick={() => window.print()}>Print this sheet</button>;
}
