"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { count, toggle } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#fff8edcc] backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(120,53,15,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-4 md:py-5">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-brand to-gold text-white text-lg shadow-md shadow-amber-200 group-hover:rotate-6 transition-transform">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <path d="M3 11h18l-1.5 9h-15z" />
              <path d="M7 11V6a5 5 0 0 1 10 0v5" />
            </svg>
          </span>
          <span className="font-display text-2xl font-bold tracking-tight">
            Bites<span className="text-brand">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-ink-soft font-medium">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/menu">Menu</NavLink>
          <NavLink href="/#popular">Popular</NavLink>
          <NavLink href="/#services">About</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Open cart"
            className="relative grid place-items-center w-11 h-11 rounded-full bg-white shadow hover:shadow-md transition hover:-translate-y-0.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 text-ink"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-brand text-white text-[11px] font-bold grid place-items-center shadow animate-(--animate-pop)">
                {count}
              </span>
            )}
          </button>

          <Link
            href="/menu"
            className="hidden sm:inline-flex bg-brand hover:bg-brand-strong text-white px-5 py-2.5 rounded-full font-medium shadow-lg shadow-amber-200/60 hover:shadow-amber-300/70 transition hover:-translate-y-0.5"
          >
            Order Now
          </Link>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="md:hidden grid place-items-center w-11 h-11 rounded-full bg-white shadow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-[#fff8edee] backdrop-blur-md animate-(--animate-fade-in)">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3 text-ink">
            <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/menu" onClick={() => setMobileOpen(false)}>Menu</Link>
            <Link href="/#popular" onClick={() => setMobileOpen(false)}>Popular</Link>
            <Link href="/#services" onClick={() => setMobileOpen(false)}>About</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative hover:text-brand transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-brand after:transition-all after:duration-300 hover:after:w-full"
    >
      {children}
    </Link>
  );
}
