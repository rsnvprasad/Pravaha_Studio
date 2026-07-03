import Link from "next/link";

const navItems = [
  { label: "Journey", href: "/journey" },
  { label: "Experience", href: "/experience" },
  { label: "Lab", href: "/lab" },
  { label: "Library", href: "/library" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#ded7ca]/70 bg-[#f8f5ef]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-wide text-[#1f2933]">
          Pravaha Studio
        </Link>

        <div className="hidden items-center gap-6 text-sm text-[#52616b] sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition hover:text-[#315b72]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}