"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Packages", href: "/packages" },
    { name: "Food Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-[#fffdf7]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-green-950">
          Cater<span className="text-orange-500">Pro.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-orange-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="text-sm font-semibold text-green-950 hover:text-orange-600"
          >
            Login
          </Link>
          <Link
            href="/packages"
            className="rounded-full bg-green-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-green-900/15 px-3 py-2 text-xl text-green-950 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-green-900/10 bg-[#fffdf7] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700 hover:text-orange-600"
              >
                {link.name}
              </Link>
            ))}

            <div className="flex gap-3 border-t border-green-900/10 pt-4">
              <Link href="/login" className="flex-1 rounded-full border border-green-950 py-2.5 text-center text-sm font-semibold text-green-950">
                Login
              </Link>
              <Link href="/packages" onClick={() => setMenuOpen(false)} className="flex-1 rounded-full bg-green-950 py-2.5 text-center text-sm font-semibold text-white">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}