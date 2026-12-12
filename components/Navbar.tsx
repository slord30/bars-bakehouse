"use client";

import { useState } from "react";
import Link from "next/link";
import LogoMark from "@/components/LogoMark";

const NAV_LINKS = [
  { label: "This Week's Drop", href: "/" },
  { label: "The Flavor Vault", href: "/menu" },
  { label: "VIP Drop List", href: "/#vip-list" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-buttercream/95 backdrop-blur-xs border-b border-fudge/15">
      {/* Top Drop Status Strip */}
      <div className="bg-pistachio text-fudge text-[11px] sm:text-xs font-bold uppercase tracking-widest text-center py-2 px-4">
        Conroe &amp; The Woodlands Porch Pickup &bull; Weekly Drops Open Fridays
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="focus:outline-none"
        >
          <LogoMark size="sm" />
        </Link>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-bold uppercase tracking-wider text-fudge hover:text-fudge/70 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/order"
            className="bg-fudge text-buttercream text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-fudge/90 transition-colors shadow-xs"
          >
            Build Drop Box
          </Link>
        </div>

        {/* Mobile Actions: Quick Order Pill + Hamburger Button */}
        <div className="flex items-center gap-2.5 md:hidden">
          <Link
            href="/order"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-fudge text-buttercream text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-full hover:bg-fudge/90 transition-colors"
          >
            Order
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-2 rounded-xl border border-fudge/20 text-fudge hover:bg-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              /* Close (X) Icon */
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              /* Hamburger Icon */
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-buttercream border-t border-fudge/15 px-4 pt-4 pb-6 space-y-4 shadow-lg"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-3 rounded-xl font-rounded font-black text-lg uppercase tracking-tight text-fudge hover:bg-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-fudge/10 space-y-3">
            <Link
              href="/order"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-fudge text-buttercream font-black text-sm uppercase tracking-wider py-3.5 rounded-full hover:bg-fudge/90 transition-colors"
            >
              Build a 4-Pack or 6-Pack Box
            </Link>
            <p className="text-[11px] font-semibold text-center text-fudge/65">
              Porch Pickup in Conroe &amp; The Woodlands Farmers Market
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
