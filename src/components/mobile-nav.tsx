"use client";

import { useState } from "react";
import Link from "next/link";

type NavItem = { href: string; label: string };

/** Compact disclosure menu for small screens. */
export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-10 items-center rounded-[6px] px-3 text-sm font-medium text-ink"
      >
        {open ? "Stäng" : "Meny"}
      </button>
      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-line bg-surface"
        >
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-[6px] px-2 py-3 text-sm text-ink hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
