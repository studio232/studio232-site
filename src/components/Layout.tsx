import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";

export const EMAIL = "abhi@studio232.co";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#products", label: "Products" },
  { href: "/#studio", label: "Studio" },
  { href: "/#contact", label: "Contact" },
];

export const Layout = ({ title, children }: { title: string; children: ReactNode }) => {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div
      className="min-h-screen bg-white text-neutral-950 antialiased"
      style={{ fontFamily: "Satoshi, system-ui, -apple-system, sans-serif" }}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link to="/" className="text-base font-bold tracking-tight">
          Two Three Two
        </Link>
        <nav aria-label="Main" className="flex gap-5 text-sm text-neutral-600 md:gap-8">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-neutral-950">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} TwoThreeTwo LLC. All rights reserved.</p>
          <p>New York · Toronto · Dubai</p>
          <div className="flex gap-6">
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-neutral-950">
              {EMAIL}
            </a>
            <Link to="/privacy" className="transition-colors hover:text-neutral-950">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
