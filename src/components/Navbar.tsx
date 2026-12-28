"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: "#construction", label: "رحلة البناء" },
  { href: "#overview", label: "عن المشروع" },
  { href: "#features", label: "المزايا" },
  { href: "#gallery", label: "المعرض" },
];

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-[#070b14]/82 backdrop-blur-md border-b border-white/[0.07]"
          : "bg-gradient-to-b from-[#070b14]/70 via-[#070b14]/30 to-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Brand Mark */}
        <a
          href="#hero"
          id="brand-logo"
          className="group flex items-center gap-3 text-[#f6f4ef] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d4b26c]"
          aria-label="أُفق — العودة إلى الأعلى"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#d4b26c]/45 transition-colors duration-300 group-hover:border-[#d4b26c]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#d4b26c]"
            >
              <path
                d="M4 20H20M7 20V8L12 4L17 8V20M12 4V20"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-semibold tracking-wide">أُفق</span>
            <span className="text-[10px] tracking-[0.26em] text-[#d4b26c]/80 uppercase">
              AL-OFUQ
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm text-[#e4e2dc]/85 transition-colors duration-300 hover:text-[#d4b26c] after:absolute after:right-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#d4b26c] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            id="nav-contact-btn"
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex items-center justify-center border border-[#d4b26c]/55 bg-[#070b14]/35 px-5 py-2.5 text-sm font-medium text-[#e7d1a1] transition-all duration-300 hover:border-[#d4b26c] hover:bg-[#d4b26c] hover:text-[#070b14] cursor-pointer"
          >
            تواصل معنا
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-white/15 text-[#f6f4ef] transition-colors hover:border-[#d4b26c] hover:text-[#d4b26c] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-out ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="قائمة الجوال"
          className="flex flex-col gap-1 border-t border-white/[0.07] bg-[#070b14]/95 px-6 py-5 backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="border-b border-white/[0.05] py-3.5 text-base text-[#e4e2dc] transition-colors hover:text-[#d4b26c]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="mt-4 w-full border border-[#d4b26c] bg-[#d4b26c] py-3 text-sm font-semibold text-[#070b14] transition-colors hover:bg-[#e7d1a1] cursor-pointer"
          >
            تواصل معنا
          </button>
        </nav>
      </div>
    </header>
  );
}
