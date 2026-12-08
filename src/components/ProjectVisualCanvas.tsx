"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import type { PortfolioProject } from "@/data/portfolio";

export function ProjectVisualCanvas({
  theme,
  coverImage,
}: {
  theme: PortfolioProject["accentTheme"];
  coverImage?: string;
}) {
  if (coverImage) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-[#141720]"
      >
        <img
          src={coverImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (theme === "dark-laptop") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#232732] via-[#1B1F2A] to-[#11141C]"
      >
        <div className="absolute left-1/2 top-7 w-[88%] -translate-x-1/2 -rotate-[7deg] rounded-2xl border border-white/15 bg-[#0F172A] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/30" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <span className="rounded bg-white/10 px-2.5 py-0.5 text-[9px] text-white/75">
              portal-akademik.app
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-12 gap-2">
            <div className="col-span-4 space-y-1.5 rounded-lg bg-white/5 p-2">
              <div className="h-2 w-12 rounded bg-[#4D7AEE]" />
              <div className="h-1.5 w-full rounded bg-white/15" />
              <div className="h-1.5 w-3/4 rounded bg-white/10" />
              <div className="mt-3 h-10 rounded bg-[#0041E8]/45 p-1.5">
                <div className="h-1.5 w-10 rounded bg-white/75" />
              </div>
            </div>
            <div className="col-span-8 space-y-2 rounded-lg bg-white p-2.5 text-[#202020]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold">Jadwal &amp; Tugas</span>
                <span className="rounded-full bg-[#EEF3FF] px-2 py-0.5 text-[8px] font-bold text-[#0041E8]">
                  Aktif
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rounded bg-[#F4F7FC] p-1.5">
                  <div className="text-[8px] font-semibold text-[#516371]">
                    Basis Data
                  </div>
                  <div className="mt-1 h-1.5 w-12 rounded bg-[#0041E8]" />
                </div>
                <div className="rounded bg-[#F4F7FC] p-1.5">
                  <div className="text-[8px] font-semibold text-[#516371]">
                    Web Dev
                  </div>
                  <div className="mt-1 h-1.5 w-10 rounded bg-[#202020]" />
                </div>
              </div>
              <div className="h-10 rounded bg-[#0F172A] p-2">
                <div className="h-1.5 w-4/5 rounded-full bg-[#0041E8]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "light-tablet") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#CBD5E1] via-[#B8C4D4] to-[#94A3B8]"
      >
        <div className="absolute -right-5 top-4 w-[84%] -rotate-[6deg] rounded-2xl border-[5px] border-[#1E293B] bg-white p-3.5 shadow-[0_18px_40px_rgba(15,23,42,0.28)] transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between text-[9px] text-[#516371]">
            <span className="font-bold text-[#202020]">Edukasi Studio</span>
            <span className="rounded-full bg-[#202020] px-2 py-0.5 text-[8px] text-white">
              Artikel
            </span>
          </div>
          <p className="mt-2.5 text-center text-[13px] font-bold leading-snug text-[#202020]">
            Ruang baca digital yang bersih &amp; terstruktur
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="h-12 rounded-md bg-[#EEF3FF]" />
            <div className="h-12 rounded-md bg-[#E2E8F0]" />
            <div className="h-12 rounded-md bg-[#DBE7FF]" />
          </div>
        </div>
      </div>
    );
  }

  if (theme === "blue-analytics") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#0F2460] via-[#0A1A48] to-[#081230]"
      >
        <div className="absolute left-1/2 top-5 w-[86%] -translate-x-1/2 rounded-xl border border-white/15 bg-white p-3.5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#202020]">
              Ringkasan Arus Kas
            </span>
            <span className="rounded-full bg-[#EEF3FF] px-2 py-0.5 text-[8px] font-bold text-[#0041E8]">
              Bulanan
            </span>
          </div>
          <div className="mt-3 flex h-16 items-end gap-2">
            {[45, 70, 52, 88, 64, 96, 78].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${
                  i === 5 ? "bg-[#0041E8]" : "bg-[#DBE7FF]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (theme === "clean-commerce") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8]"
      >
        <div className="absolute left-1/2 top-5 w-[86%] -translate-x-1/2 rounded-xl border border-white/60 bg-white p-3.5 shadow-xl transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-bold text-[#202020]">Etalase Lokal</span>
            <span className="rounded bg-[#0041E8] px-2 py-0.5 font-semibold text-white">
              Katalog
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((card) => (
              <div
                key={card}
                className="rounded-lg border border-[#E5ECF6] p-1.5"
              >
                <div className="h-10 rounded bg-[#F1F5F9]" />
                <div className="mt-1.5 h-1.5 w-10 rounded bg-[#202020]" />
                <div className="mt-1 h-1.5 w-7 rounded bg-[#0041E8]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (theme === "mobile-fintech") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#162654] via-[#101C3F] to-[#0A132C]"
      >
        <div className="absolute inset-x-0 top-4 flex justify-center gap-3 transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="h-44 w-28 -rotate-6 rounded-[20px] border-2 border-white/25 bg-white p-2.5 shadow-2xl">
            <div className="mx-auto h-1.5 w-8 rounded-full bg-[#E2E8F0]" />
            <div className="mt-2.5 h-12 rounded-xl bg-[#0041E8] p-2">
              <div className="h-1.5 w-10 rounded bg-white/70" />
              <div className="mt-2 h-2.5 w-14 rounded bg-white" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-2 w-full rounded bg-[#EEF2F7]" />
              <div className="h-2 w-3/4 rounded bg-[#E2E8F0]" />
            </div>
          </div>
          <div className="mt-4 h-44 w-28 rotate-6 rounded-[20px] border-2 border-white/20 bg-[#F8FAFC] p-2.5 shadow-2xl">
            <div className="h-2 w-12 rounded bg-[#202020]" />
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <div className="h-10 rounded-lg bg-[#EEF3FF]" />
              <div className="h-10 rounded-lg bg-[#E2E8F0]" />
            </div>
            <div className="mt-2.5 h-6 rounded-full bg-[#0041E8]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#1A1D24] via-[#12151C] to-[#0B0D12]"
    >
      <div className="absolute left-1/2 top-5 w-[84%] -translate-x-1/2 rotate-[4deg] rounded-xl border border-white/15 bg-[#1E2433] p-3.5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between text-[10px] text-white/80">
          <span className="font-semibold">Sprint Timeline</span>
          <span className="rounded-full bg-[#0041E8] px-2 py-0.5 text-[9px] font-bold text-white">
            System
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-5 w-3/5 rounded-full bg-[#0041E8] px-2.5 text-[9px] leading-5 text-white">
            100% Design System
          </div>
          <div className="ml-8 h-5 w-3/5 rounded-full bg-white px-2.5 text-[9px] font-semibold leading-5 text-[#202020]">
            80% Frontend API
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenContact: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function ProjectDetailModal({
  project,
  onClose,
  onOpenContact,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="max-h-[90dvh] w-full max-w-[700px] overflow-y-auto rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#0041E8]">
                  <span>#{project.indexCode}</span>
                  <span>&middot;</span>
                  <span>{project.category}</span>
                  <span>&middot;</span>
                  <span>{project.year}</span>
                  {project.isPlaceholder && (
                    <span className="rounded bg-[#EEF3FF] px-2 py-0.5 text-[11px] text-[#0041E8]">
                      Contoh Studi Kasus
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="mt-1.5 text-[24px] sm:text-[28px] font-bold text-[#202020]"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-[14px] text-[#516371]">
                  Peran: {project.role}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DCE4EE] text-[#202020] transition-colors hover:border-[#0041E8] hover:text-[#0041E8]"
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

            <div className="relative mt-5 h-[200px] sm:h-[220px] w-full overflow-hidden rounded-2xl border border-[#E8EDF5]">
              <ProjectVisualCanvas
                theme={project.accentTheme}
                coverImage={project.coverImage}
              />
            </div>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#383838]">
              {project.fullDesc}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4">
                <h4 className="text-[14px] font-bold text-[#202020]">
                  Tantangan
                </h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#516371]">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4">
                <h4 className="text-[14px] font-bold text-[#202020]">
                  Pendekatan &amp; Solusi
                </h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#516371]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-[13px] font-bold text-[#516371]">
                Hasil &amp; Deliverable
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-[14px] text-[#2D2D2D]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0041E8]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-[13px] font-bold text-[#516371]">
                Teknologi &amp; Tools
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="rounded-lg border-[#DCE4EE] bg-white px-3 py-1 text-[13px] font-medium text-[#202020]"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F7] pt-5">
              <div className="flex items-center gap-2">
                {onPrev && (
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={onPrev}
                    disabled={!hasPrev}
                  >
                    Sebelumnya
                  </Button>
                )}
                {onNext && (
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={onNext}
                    disabled={!hasNext}
                  >
                    Berikutnya
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "subtle", size: "default" })}
                  >
                    <span>Lihat Live</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "subtle", size: "default" })}
                  >
                    Repositori
                  </a>
                )}
                <Button
                  size="default"
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                >
                  Diskusikan Proyek Ini
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
