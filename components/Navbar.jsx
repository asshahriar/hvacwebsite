"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/data";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-[5%] ${
        scrolled
          ? "bg-navy/97 shadow-[0_2px_24px_rgba(0,0,0,0.25)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#F97316] rounded-lg flex items-center justify-center text-lg font-bold text-white">
            ❄
          </div>
          <span
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            className="text-2xl font-black text-white tracking-wide"
          >
            ArcticFlow
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-white/85 text-sm font-medium hover:text-[#F97316] transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="tel:+18005551234"
              className="bg-[#F97316] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#EA580C] hover:scale-105 transition-all duration-200"
            >
              📞 Free Quote
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy/98 backdrop-blur-md border-t border-white/10">
          <div className="flex flex-col gap-0 py-4 px-[5%]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 py-3 border-b border-white/5 text-base font-medium hover:text-[#F97316] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="tel:+18005551234"
              className="mt-4 bg-[#F97316] text-white text-center py-3 rounded-lg font-bold text-base"
              onClick={() => setMobileOpen(false)}
            >
              📞 Call Now — Free Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
