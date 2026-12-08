"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const { content } = usePortfolioContent();
  const profile = content.profile;
  const pathname = usePathname();
  const isProjectsPage = pathname === "/projects";
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    {
      id: "home",
      label: "Home",
      href: "/",
      isActive: !isProjectsPage && activeSection === "home",
    },
    {
      id: "tentang",
      label: "Tentang",
      href: isProjectsPage ? "/#tentang" : "#tentang",
      isActive: !isProjectsPage && activeSection === "tentang",
    },
    {
      id: "keahlian",
      label: "Cara Kerja",
      href: isProjectsPage ? "/#keahlian" : "#keahlian",
      isActive: !isProjectsPage && activeSection === "keahlian",
    },
    {
      id: "proyek",
      label: "Proyek",
      href: "/projects",
      isActive: isProjectsPage || activeSection === "proyek",
    },
    {
      id: "eksplorasi",
      label: "Eksplorasi",
      href: isProjectsPage ? "/#eksplorasi" : "#eksplorasi",
      isActive: !isProjectsPage && activeSection === "eksplorasi",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      if (isProjectsPage) return;
      const scrollPos = window.scrollY + 200;
      const sectionIds = ["home", "tentang", "keahlian", "proyek", "eksplorasi"];
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isProjectsPage]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-40 w-full bg-white transition-colors duration-200 ${
        scrolled ? "border-b border-[#EEF2F7]" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 lg:h-[96px] max-w-[1140px] items-center justify-between gap-4 px-5 sm:px-6 xl:px-0">
        {/* Left Wordmark matching Figma "Kreasi Digital" -> "Ivan Prasetya" */}
        <Link
          href="/"
          className="font-[family-name:var(--font-lato)] text-[22px] sm:text-[24px] font-black tracking-[-0.02em] text-[#383838] transition-colors hover:text-[#0041E8]"
        >
          {profile.fullName}
        </Link>

        {/* Center Minimalist Figma Navigation */}
        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={item.isActive ? "page" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center text-[15px] lg:text-[16px] transition-colors ${
                    item.isActive
                      ? "font-bold text-[#383838]"
                      : "font-normal text-[#5E6E7E] hover:text-[#383838]"
                  }`}
                >
                  {item.label}
                  {item.isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-2 h-[2px] rounded-full bg-[#383838]"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Outlined Pill Button using shadcn Button + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="hidden sm:inline-block"
          >
            <Button variant="outline" size="lg" onClick={onOpenContact}>
              Let&apos;s Talk
            </Button>
          </motion.div>

          <Button
            variant="subtle"
            size="default"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            className="inline-flex md:hidden px-4 font-semibold"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M5 5l10 10" />
                  <path d="M15 5L5 15" />
                </>
              ) : (
                <>
                  <path d="M3.5 6h13" />
                  <path d="M3.5 10h13" />
                  <path d="M3.5 14h13" />
                </>
              )}
            </svg>
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
          </Button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#EEF2F7] bg-white shadow-[0_16px_32px_rgba(15,23,42,0.08)] md:hidden"
          >
            <div className="px-5 pb-6 pt-3">
              <nav aria-label="Navigasi mobile">
                <ul className="flex flex-col gap-1">
                  {navItems.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ x: -12, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.04 * idx, duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={item.isActive ? "page" : undefined}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-[15px] transition-colors ${
                          item.isActive
                            ? "bg-[#EEF3FF] font-bold text-[#0041E8]"
                            : "font-medium text-[#383838] hover:bg-[#F8F9FB]"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-[#EEF2F7] pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenContact();
                    }}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#0041E8] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#0035BF]"
                  >
                    Let&apos;s Talk
                  </button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
