"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Identity", "#identity"],
  ["Journey", "#journey"],
  ["Expertise", "#skills"],
  ["Work", "#projects"],
  ["Products", "#innovation"],
  ["Teaching", "#mentorship"],
  ["Contact", "#contact"],
] as const;

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div className="mobile-nav" ref={rootRef}>
      <button
        ref={toggleRef}
        className="mobile-nav-toggle"
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={19} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
      </button>
      <nav id="mobile-primary-navigation" className="mobile-nav-panel" aria-label="Mobile navigation" hidden={!open}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => {
                setOpen(false);
                const target = document.querySelector<HTMLElement>(href);
                if (target) {
                  window.setTimeout(() => {
                    target.setAttribute("tabindex", "-1");
                    target.focus({ preventScroll: true });
                    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
                  }, 0);
                }
              }}>
              {label}
            </a>
          ))}
        </nav>
    </div>
  );
}
