"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { WORKFLOW_DAYS } from "@/data/portfolio";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function WorkflowTimelineSection() {
  const { content } = usePortfolioContent();
  const timelinePhases = content.timelinePhases;
  const [selectedId, setSelectedId] = useState<string>(
    timelinePhases[0]?.id ?? ""
  );

  const selectedPhase =
    timelinePhases.find((phase) => phase.id === selectedId) ??
    timelinePhases[0];

  if (!selectedPhase) {
    return null;
  }

  return (
    <section
      id="keahlian"
      aria-labelledby="workflow-heading"
      className="bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Text Block */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <p className="text-[15px] font-medium text-[#516371]">
              Cara Kerja Saya
            </p>
            <h2
              id="workflow-heading"
              className="mt-2.5 text-[clamp(1.85rem,1.4rem+1.6vw,2.5rem)] font-bold leading-[1.25] tracking-[-0.02em] text-[#202020]"
            >
              Proses Cepat &amp; Terstruktur
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#516371]">
              Setiap proyek saya kerjakan bertahap dari sistem desain, wireframe
              interaktif, hingga kode Next.js siap produksi. Klik tahapan pada
              timeline untuk melihat detail outputnya.
            </p>

            {/* Animated Interactive Phase Summary Card */}
            <div className="mt-6 min-h-[210px] rounded-2xl border border-[#E8EDF5] bg-[#FAFBFD] p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPhase.id}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[16px] font-bold text-[#202020]">
                      {selectedPhase.label}
                    </h3>
                    <span
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                        selectedPhase.status === "done"
                          ? "bg-[#EEF3FF] text-[#0041E8]"
                          : "bg-[#F1F5F9] text-[#334155]"
                      }`}
                    >
                      {selectedPhase.progress}% &middot;{" "}
                      {selectedPhase.status === "done"
                        ? "Tahap Awal"
                        : "Iterasi"}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#516371]">
                    {selectedPhase.summary}
                  </p>
                  <ul className="mt-3.5 space-y-2 text-[13.5px] text-[#2D2D2D]">
                    {selectedPhase.deliverables.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ x: -8, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.22 }}
                        className="flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0041E8]"
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Gantt Timeline Widget */}
          <motion.div
            initial={{ y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] border border-[#EEF2F7] bg-white p-5 sm:p-7 shadow-[0_18px_48px_rgba(15,23,42,0.05)]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-[22px] sm:text-[24px] font-semibold text-[#202020]">
                  Timeline
                </h3>
                <div className="flex items-center gap-5 text-[13px] text-[#202020]">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[#0041E8]"
                    />
                    Selesai
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]"
                    />
                    Berjalan
                  </span>
                </div>
              </div>

              <div className="relative mt-6 overflow-x-auto pb-2">
                <div className="min-w-[460px]">
                  <div className="grid grid-cols-12 text-center text-[11px] font-medium text-[#64748B]">
                    {WORKFLOW_DAYS.map((day, index) => (
                      <div
                        key={day}
                        className={
                          index === 5 ? "font-bold text-[#0041E8]" : undefined
                        }
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="relative mt-4 space-y-5 py-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 grid grid-cols-12"
                    >
                      {WORKFLOW_DAYS.map((day, idx) => (
                        <div
                          key={day}
                          className={`border-r border-[#F1F5F9] last:border-r-0 ${
                            idx === 5 ? "border-r-[#0041E8]/35" : ""
                          }`}
                        />
                      ))}
                    </div>

                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: 0.2, ease: EASE_EDITORIAL }}
                      className="pointer-events-none absolute top-0 bottom-0 left-[50%] flex origin-top -translate-x-1/2 flex-col items-center"
                    >
                      <span className="h-2.5 w-2.5 rounded-full border-2 border-[#0041E8] bg-white" />
                      <span className="w-[1.5px] flex-1 bg-[#0041E8]/40" />
                    </motion.div>

                    {/* Staggered Animated Gantt Bars */}
                    {timelinePhases.map((phase, idx) => {
                      const isSelected = selectedId === phase.id;
                      const isPrimaryDone = phase.status === "done";
                      const leftPercent = ((phase.startCol - 1) / 12) * 100;
                      const widthPercent = (phase.spanCols / 12) * 100;

                      return (
                        <div
                          key={phase.id}
                          className="relative z-10 h-[50px] w-full"
                        >
                          <motion.button
                            type="button"
                            onClick={() => setSelectedId(phase.id)}
                            aria-pressed={isSelected}
                            initial={{ x: -32, opacity: 0, scale: 0.96 }}
                            whileInView={{ x: 0, opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              type: "spring",
                              stiffness: 220,
                              damping: 22,
                              delay: 0.12 + idx * 0.12,
                            }}
                            whileHover={{ y: -2, scale: 1.015 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                              left: `${leftPercent}%`,
                              width: `${widthPercent}%`,
                            }}
                            className={`absolute top-0 flex h-[48px] cursor-pointer items-center justify-between rounded-full px-4 text-left transition-colors ${
                              isPrimaryDone
                                ? "bg-[#0041E8] text-white shadow-[0_12px_26px_rgba(0,65,232,0.28)] hover:bg-[#0035BF]"
                                : "border border-[#E5ECF6] bg-white text-[#202020] shadow-[0_10px_28px_rgba(15,23,42,0.08)] hover:border-[#0041E8]"
                            } ${
                              isSelected
                                ? "ring-2 ring-[#0041E8] ring-offset-2"
                                : ""
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              <span
                                className={`text-[12px] font-bold ${
                                  isPrimaryDone
                                    ? "text-white/95"
                                    : "text-[#0041E8]"
                                }`}
                              >
                                {phase.progress}%
                              </span>
                              <span className="truncate text-[13px] font-semibold">
                                {phase.label}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`ml-2 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                                isPrimaryDone
                                  ? "bg-white/20 text-white"
                                  : "bg-[#EEF3FF] text-[#0041E8]"
                              }`}
                            >
                              {phase.badgeText}
                            </span>
                          </motion.button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
