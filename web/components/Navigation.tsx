"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Journey", href: "/journey" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/lab" },
  { label: "Library", href: "/library" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#ded7ca]/70 bg-[#f8f5ef]/85 backdrop-blur-md">
      <nav className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="text-sm font-bold tracking-wide text-[#1f2933] transition hover:text-[#315b72]"
          >
            Pravaha Studio
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="rounded-full border border-[#ded7ca] px-3 py-2 text-sm font-semibold text-[#315b72] sm:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <span className="flex items-center gap-2">
              <span className="text-lg leading-none">
                {isOpen ? "×" : "☰"}
              </span>
              <span>{isOpen ? "Close" : "Menu"}</span>
            </span>
          </button>

          <div className="hidden items-center gap-7 text-sm sm:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`transition ${
                    isActive
                      ? "font-semibold text-[#315b72]"
                      : "text-[#52616b] hover:text-[#315b72]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        {isOpen && (
          <div className="mt-4 space-y-2 border-t border-[#ded7ca]/70 pt-4 sm:hidden">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm transition ${
                    isActive
                      ? "bg-white font-semibold text-[#315b72] shadow-sm"
                      : "text-[#52616b] hover:bg-white hover:text-[#315b72]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}