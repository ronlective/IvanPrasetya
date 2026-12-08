"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { type ExplorationItem } from "@/data/portfolio";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function CustomExplorationPreview({
  variant,
}: {
  variant: ExplorationItem["variant"];
}) {
  if (variant === "ui-dashboard") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F4F7FC] p-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-[#202020]">
            Sprint Overview
          </span>
          <span className="rounded-full bg-[#0041E8] px-2.5 py-0.5 text-[10px] font-semibold text-white">
            v2.4
          </span>
        </div>
        <div className="my-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white p-2.5 shadow-sm">
            <div className="h-2 w-8 rounded bg-[#0041E8]" />
            <div className="mt-2 h-1.5 w-12 rounded bg-[#E2E8F0]" />
          </div>
          <div className="rounded-lg bg-white p-2.5 shadow-sm">
            <div className="h-2 w-10 rounded bg-[#202020]" />
            <div className="mt-2 h-1.5 w-10 rounded bg-[#E2E8F0]" />
          </div>
          <div className="rounded-lg bg-white p-2.5 shadow-sm">
            <div className="h-2 w-6 rounded bg-[#0041E8]/60" />
            <div className="mt-2 h-1.5 w-12 rounded bg-[#E2E8F0]" />
          </div>
        </div>
        <div className="rounded-lg bg-white p-3 shadow-sm">
          <div className="h-2 w-3/4 rounded-full bg-[#0041E8]" />
          <div className="mt-2 h-2 w-1/2 rounded-full bg-[#CBD5E1]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center gap-3 bg-[#F4F7FC] p-4">
      <div className="h-full w-28 rounded-2xl border-2 border-[#202020] bg-white p-2.5 shadow-sm">
        <div className="mx-auto h-1.5 w-8 rounded-full bg-[#E2E8F0]" />
        <div className="mt-3 h-10 rounded-lg bg-[#0041E8]" />
        <div className="mt-2 space-y-1.5">
          <div className="h-2 w-full rounded bg-[#E2E8F0]" />
          <div className="h-2 w-2/3 rounded bg-[#CBD5E1]" />
        </div>
      </div>
      <div className="h-full w-28 rounded-2xl border-2 border-[#DCE5F4] bg-white p-2.5 shadow-sm">
        <div className="h-2 w-10 rounded bg-[#202020]" />
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <div className="h-12 rounded bg-[#EEF3FF]" />
          <div className="h-12 rounded bg-[#F1F5F9]" />
        </div>
        <div className="mt-2 h-5 rounded-full bg-[#0041E8]" />
      </div>
    </div>
  );
}

export default function ExplorationSection() {
  const { content } = usePortfolioContent();
  const explorations = content.explorations;
  const [expanded, setExpanded] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<ExplorationItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxItem]);

  const row1 = explorations.filter((item) => item.row === 1);
  const row2 = explorations.filter((item) => item.row === 2);

  return (
    <section
      id="eksplorasi"
      aria-labelledby="exploration-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Top Split Header */}
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-[560px]">
            <p className="text-[15px] font-medium text-[#516371]">
              Eksplorasi Visual
            </p>
            <h2
              id="exploration-heading"
              className="mt-2 text-[clamp(1.85rem,1.4rem+1.6vw,2.5rem)] font-bold leading-[1.25] tracking-[-0.02em] text-[#202020]"
            >
              UI Design Exploration
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.75] text-[#516371]">
              Kumpulan eksperimen tata letak halaman web, komponen desain, dan
              komposisi tipografi dari file Figma yang saya rancang. Klik kartu
              mana saja untuk memperbesar pratinjau.
            </p>
          </div>

          <div className="shrink-0">
            <motion.div
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              <Button
                size="lg"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                {expanded ? "Mode Strip Ringkas" : "Lihat Semua Grid"}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated Exploration Gallery */}
      <AnimatePresence mode="wait">
        {expanded ? (
          <motion.div
            key="expanded-grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="mx-auto mt-10 max-w-[1140px] px-5 sm:px-6 xl:px-0"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {explorations.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLightboxItem(item)}
                  className="group cursor-pointer overflow-hidden rounded-[16px] border border-[#E6ECF5] bg-[#F8FAFC] text-left transition-colors hover:border-[#0041E8] hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F6FA]">
                    {item.variant === "image" && item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CustomExplorationPreview variant={item.variant} />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-[12px] font-semibold text-[#0041E8]">
                      {item.category} &middot; {item.tool}
                    </p>
                    <h3 className="mt-1 text-[16px] font-bold text-[#202020]">
                      {item.title}
                    </h3>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="staggered-rows"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-10 space-y-6"
          >
            {/* Row 1: enters subtly from left */}
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="mx-auto max-w-[1440px] px-5 sm:px-6"
            >
              <div className="no-scrollbar flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-12 lg:overflow-visible">
                {row1.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setLightboxItem(item)}
                    className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[16px] border border-[#E8EDF5] bg-[#F5F7FA] text-left transition-colors hover:border-[#0041E8] hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] ${
                      idx === 0
                        ? "w-[280px] sm:w-[320px] lg:col-span-3 lg:w-auto"
                        : idx === 1
                          ? "w-[320px] sm:w-[380px] lg:col-span-5 lg:w-auto"
                          : "w-[320px] sm:w-[380px] lg:col-span-4 lg:w-auto"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {item.variant === "image" && item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <CustomExplorationPreview variant={item.variant} />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white px-4 py-3">
                      <span className="truncate text-[13.5px] font-semibold text-[#202020]">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-[12px] font-medium text-[#516371]">
                        {item.tool}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Row 2: enters subtly from right */}
            <motion.div
              initial={{ x: 24, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
              className="mx-auto max-w-[1440px] px-5 sm:px-6"
            >
              <div className="no-scrollbar flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-12 lg:overflow-visible">
                {row2.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setLightboxItem(item)}
                    className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[16px] border border-[#E8EDF5] bg-[#F5F7FA] text-left transition-colors hover:border-[#0041E8] hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] ${
                      idx === 0
                        ? "w-[320px] sm:w-[380px] lg:col-span-4 lg:w-auto"
                        : idx === 1
                          ? "w-[320px] sm:w-[380px] lg:col-span-4 lg:w-auto"
                          : "w-[280px] sm:w-[320px] lg:col-span-4 lg:w-auto"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {item.variant === "image" && item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <CustomExplorationPreview variant={item.variant} />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white px-4 py-3">
                      <span className="truncate text-[13.5px] font-semibold text-[#202020]">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-[12px] font-medium text-[#516371]">
                        {item.tool}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxItem(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="max-h-[90dvh] w-full max-w-[820px] overflow-y-auto rounded-[24px] bg-white p-5 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] font-semibold text-[#0041E8]">
                    {lightboxItem.category} &middot; {lightboxItem.tool}
                  </p>
                  <h3
                    id="lightbox-title"
                    className="mt-1 text-[22px] sm:text-[26px] font-bold text-[#202020]"
                  >
                    {lightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Tutup pratinjau"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DCE4EE] text-[#202020] hover:border-[#0041E8] hover:text-[#0041E8]"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M5 5l10 10M15 5L5 15" />
                  </svg>
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#E8EDF5] bg-[#F4F6FA]">
                {lightboxItem.variant === "image" && lightboxItem.image ? (
                  <img
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    className="max-h-[55dvh] w-full object-contain"
                  />
                ) : (
                  <div className="h-[320px] w-full">
                    <CustomExplorationPreview variant={lightboxItem.variant} />
                  </div>
                )}
              </div>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#516371]">
                {lightboxItem.notes}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
