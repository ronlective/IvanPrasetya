"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function PrinciplesQuoteSection() {
  const { content } = usePortfolioContent();
  const principles = content.principles;
  const [activeIndex, setActiveIndex] = useState(0);

  if (principles.length === 0) {
    return null;
  }

  const safeIndex = activeIndex < principles.length ? activeIndex : 0;
  const current = principles[safeIndex];

  return (
    <section
      aria-labelledby="principles-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[900px] px-5 sm:px-6 text-center">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        >
          <p className="text-[15px] font-medium text-[#516371]">
            Prinsip Kerja
          </p>
          <h2
            id="principles-heading"
            className="mt-2 text-[clamp(1.85rem,1.4rem+1.6vw,2.5rem)] font-bold leading-[1.25] tracking-[-0.02em] text-[#202020]"
          >
            Filosofi Desain &amp; Kode
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.7] text-[#516371]">
            Tiga prinsip yang selalu saya terapkan saat menerjemahkan desain
            menjadi aplikasi web.
          </p>
        </motion.div>

        {/* Principle Switcher Tabs with Shared-Layout Sliding Pill */}
        <div
          role="tablist"
          aria-label="Pilih prinsip kerja"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {principles.map((item, idx) => {
            const selected = idx === safeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`relative min-h-[44px] cursor-pointer rounded-full px-5 text-[14px] font-medium transition-colors ${
                  selected
                    ? "font-semibold text-[#0041E8]"
                    : "border border-[#E5EBF3] bg-white text-[#516371] hover:border-[#0041E8] hover:text-[#202020]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="principle-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#EEF3FF] ring-1 ring-[#0041E8]/30"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Quote Stage */}
        <div className="relative mx-auto mt-10 min-h-[220px] max-w-[820px] pt-6 sm:pt-4">
          <svg
            aria-hidden="true"
            width="59"
            height="48"
            viewBox="0 0 59 48"
            fill="none"
            className="pointer-events-none absolute left-0 top-0 h-9 w-11 sm:h-12 sm:w-[59px] text-[#E9E9E9]"
          >
            <path
              d="M24.2 0.8L18.4 20.6H26.4V47.2H0.6V23.4L10.8 0.8H24.2ZM56.8 0.8L51 20.6H59V47.2H33.2V23.4L43.4 0.8H56.8Z"
              fill="currentColor"
            />
          </svg>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="relative z-10"
            >
              <blockquote className="px-2 sm:px-10 font-[family-name:var(--font-jakarta)] text-[clamp(1.25rem,0.95rem+1.35vw,2rem)] font-normal leading-[1.52] text-[#202020]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8">
                <p className="text-[18px] sm:text-[20px] font-bold text-[#020B1F]">
                  {current.author}
                </p>
                <p className="mt-1 text-[14px] text-[#516371]">{current.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
