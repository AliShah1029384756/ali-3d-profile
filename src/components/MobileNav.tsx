"use client";

import { useRef } from "react";

const links = [
  ["Identity", "#identity"],
  ["Journey", "#journey"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Focus", "#innovation"],
  ["Contact", "#contact"],
] as const;

export default function MobileNav() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  return (
    <details
      className="mobile-nav"
      ref={menuRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuRef.current?.open) {
          menuRef.current.open = false;
          menuRef.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Site navigation" aria-controls="mobile-navigation">
        <span aria-hidden="true">☰</span>
      </summary>
      <nav id="mobile-navigation" aria-label="Mobile navigation">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => menuRef.current?.removeAttribute("open")}
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
