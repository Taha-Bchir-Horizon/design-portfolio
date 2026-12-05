"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
];

function SlotNavLink({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className="group relative inline-block h-[24px] overflow-hidden text-[15px] font-normal leading-[24px]"
    >
      <span
        className={`block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6 ${
          active ? "text-[var(--accent)]" : "text-[var(--fg)]"
        }`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className="block text-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6"
      >
        {label}
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = lastY.current;
    if (latest > 100 && latest > prev + 4) {
      setCollapsed(true);
    } else if (latest < prev - 4 || latest <= 80) {
      setCollapsed(false);
    }
    lastY.current = latest;
  });

  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex flex-col items-center px-4">
      {/* Desktop Floating Pill */}
      <motion.div
        layout
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto hidden h-[56px] items-center rounded-[28px] border border-[var(--nav-border)] bg-[var(--nav-bg)] px-[10px] backdrop-blur-[5px] md:flex"
      >
        {/* Avatar */}
        <Link
          href="/"
          aria-label="Portavia Home"
          className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.portraitImage}
            alt={siteConfig.fullName}
            className="h-full w-full object-cover object-top"
          />
        </Link>

        <AnimatePresence mode="wait" initial={false}>
          {collapsed ? (
            <motion.button
              key="collapsed"
              type="button"
              onClick={() => setCollapsed(false)}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-center gap-2.5 overflow-hidden whitespace-nowrap pl-3 pr-2.5 text-sm text-[var(--fg)]"
            >
              <span className="transition-colors group-hover:text-[var(--accent)]">
                {siteConfig.availabilityText}
              </span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status)]" />
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-9 pl-8"
            >
              <nav className="flex items-center gap-6" aria-label="Primary">
                {navLinks.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                  return (
                    <SlotNavLink
                      key={item.href}
                      label={item.label}
                      href={item.href}
                      active={active}
                    />
                  );
                })}
              </nav>

              <Link
                href="/#contact"
                className="inline-flex h-[40px] items-center justify-center rounded-[99px] bg-[var(--fg)] px-[28px] text-[15px] font-normal text-[var(--fg-inverted)] transition-colors hover:bg-[var(--accent)] hover:text-[#303030]"
              >
                Contact
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Compact Pill */}
      <div className="pointer-events-auto flex h-[56px] w-full max-w-[300px] items-center justify-between rounded-[28px] border border-[var(--nav-border)] bg-[var(--nav-bg)] px-[10px] backdrop-blur-[5px] md:hidden">
        <Link
          href="/"
          className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.portraitImage}
            alt={siteConfig.fullName}
            className="h-full w-full object-cover object-top"
          />
        </Link>

        <div className="flex items-center gap-2 text-xs text-[var(--fg)]">
          <span>{siteConfig.availabilityText}</span>
          <span className="h-2 w-2 rounded-full bg-[var(--status)]" />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle mobile menu"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--fg-inverted)]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto w-full max-w-[300px] rounded-[20px] border border-[var(--nav-border)] bg-[var(--nav-bg)] p-4 backdrop-blur-[8px] md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2 text-base font-medium transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--accent)]"
                        : "text-[var(--fg)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-[42px] items-center justify-center rounded-[99px] bg-[var(--accent)] text-sm font-semibold text-[var(--fg-inverted)]"
              >
                Contact
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
