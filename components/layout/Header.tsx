"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#ddd6ca] bg-[#f8f6f1]/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            href="/#top"
            className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6e2c2c]"
            aria-label="Cendrel home"
          >
            Cendrel
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 text-sm md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="mailto:sam@getcendrel.com"
            className="hidden rounded-xl bg-[#222225] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 md:inline-flex"
          >
            Book a Call
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#222225]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <>
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav
            className="flex gap-6 border-t border-[#e5ded2] py-4 text-sm md:hidden"
            aria-label="Mobile primary"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:opacity-70"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:sam@getcendrel.com"
              className="rounded-xl bg-[#222225] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              Book a Call
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
