"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import ContactModal from "@/components/ContactModal";
import CtaFooterSection from "@/components/CtaFooterSection";
import Navbar from "@/components/Navbar";
import {
  ProjectDetailModal,
  ProjectVisualCanvas,
} from "@/components/ProjectVisualCanvas";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import {
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/portfolio";
import { trackPortfolioEvent } from "@/lib/analytics-client";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const CATEGORIES: ProjectCategory[] = [
  "Semua",
  "Web App",
  "UI/UX Design",
  "Landing Page",
  "Mobile & Systems",
];

export default function ProjectsPage() {
  const { content } = usePortfolioContent();
  const allProjects = content.projects;
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const handleOpenProject = (project: PortfolioProject) => {
    setSelectedProjectId(project.id);
    void trackPortfolioEvent({
      eventType: "project_open",
      path: "/projects",
      targetId: project.id,
      targetLabel: project.title,
    });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Semua: allProjects.length,
      "Web App": 0,
      "UI/UX Design": 0,
      "Landing Page": 0,
      "Mobile & Systems": 0,
    };
    for (const p of allProjects) {
      if (counts[p.category] !== undefined) {
        counts[p.category] += 1;
      }
    }
    return counts;
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allProjects.filter((project) => {
      const matchCategory =
        selectedCategory === "Semua" || project.category === selectedCategory;
      const matchQuery =
        q.length === 0 ||
        project.title.toLowerCase().includes(q) ||
        project.shortDesc.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (sortOrder === "newest") {
        if (b.year !== a.year) return Number(b.year) - Number(a.year);
        return Number(a.indexCode) - Number(b.indexCode);
      }
      if (a.year !== b.year) return Number(a.year) - Number(b.year);
      return Number(b.indexCode) - Number(a.indexCode);
    });
  }, [allProjects, selectedCategory, searchQuery, sortOrder]);

  const selectedIndex = filteredProjects.findIndex(
    (p) => p.id === selectedProjectId
  );
  const selectedProject: PortfolioProject | null =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const resetFilters = () => {
    setSelectedCategory("Semua");
    setSearchQuery("");
    setSortOrder("newest");
  };

  return (
    <>
      <a
        href="#projects-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0041E8] focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Langsung ke daftar proyek
      </a>

      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main
        id="projects-main"
        className="min-h-[70dvh] bg-white pb-12 pt-8 sm:pt-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 xl:px-0">
          {/* Breadcrumb & Header */}
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          >
            <nav aria-label="Breadcrumb" className="text-[14px] text-[#516371]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#0041E8]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#202020]">Semua Proyek</li>
              </ol>
            </nav>

            <div className="mt-5 flex flex-col gap-6 border-b border-[#EEF2F7] pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[680px]">
                <h1 className="text-[clamp(2.1rem,1.5rem+2.5vw,3.5rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#1E293B]">
                  Katalog Proyek{" "}
                  <span className="text-[#0041E8]">
                    [{String(allProjects.length).padStart(2, "0")}]
                  </span>
                </h1>
                <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.75] text-[#516371]">
                  Arsip proyek aplikasi web, landing page, sistem desain, dan
                  eksplorasi UI/UX.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className={buttonVariants({ variant: "subtle", size: "default" })}
                >
                  Kembali ke Beranda
                </Link>
                <Button size="default" onClick={() => setContactOpen(true)}>
                  <span>Ajukan Proyek</span>
                  <span aria-hidden="true">&#8599;</span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Interactive Search, Category Filter, Sort & View Mode Controls */}
          <div className="mt-7 space-y-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-[380px]">
                <label htmlFor="project-search" className="sr-only">
                  Cari proyek berdasarkan judul atau teknologi
                </label>
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#516371]"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <Input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul proyek, Next.js, Figma..."
                  className="min-h-[46px] rounded-full pl-11 pr-4 text-[14.5px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label htmlFor="sort-projects" className="sr-only">
                  Urutkan proyek
                </label>
                <select
                  id="sort-projects"
                  value={sortOrder}
                  onChange={(e) =>
                    setSortOrder(e.target.value as "newest" | "oldest")
                  }
                  className="min-h-[44px] cursor-pointer rounded-full border border-[#CBD5E1] bg-white px-4 text-[14px] font-medium text-[#202020] focus:border-[#0041E8]"
                >
                  <option value="newest">Terbaru dulu</option>
                  <option value="oldest">Terlama dulu</option>
                </select>

                <div
                  role="group"
                  aria-label="Mode tampilan proyek"
                  className="inline-flex rounded-full border border-[#DCE4EE] bg-[#F8FAFC] p-1"
                >
                  {(["grid", "list"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setViewMode(mode)}
                      aria-pressed={viewMode === mode}
                      className={`relative min-h-[36px] cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-colors ${
                        viewMode === mode
                          ? "text-white"
                          : "text-[#516371] hover:text-[#202020]"
                      }`}
                    >
                      {viewMode === mode && (
                        <motion.span
                          layoutId="projects-view-mode-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full bg-[#0041E8]"
                        />
                      )}
                      <span className="relative z-10">
                        {mode === "grid" ? "Grid" : "Daftar"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Filter Pills with Sliding layoutId Highlight */}
            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap items-center gap-2.5"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`relative inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors ${
                      active
                        ? "text-white"
                        : "border border-[#DCE4EE] bg-white text-[#383838] hover:border-[#0041E8] hover:text-[#0041E8]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-category-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-full bg-[#0041E8]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 text-[12px] ${
                        active ? "text-white/85" : "text-[#516371]"
                      }`}
                    >
                      [{String(categoryCounts[category]).padStart(2, "0")}]
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[14px] text-[#516371]" aria-live="polite">
              Menampilkan{" "}
              <span className="font-semibold text-[#202020]">
                {filteredProjects.length}
              </span>{" "}
              dari {allProjects.length} proyek.
            </p>
          </div>

          {/* Empty State / Animated Grid / Animated List */}
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-10 rounded-[24px] border border-[#E5ECF6] bg-[#FAFBFD] px-6 py-14 text-center"
            >
              <h2 className="text-[20px] font-bold text-[#202020]">
                Tidak ada proyek yang cocok dengan pencarian Anda
              </h2>
              <p className="mx-auto mt-2 max-w-[440px] text-[15px] text-[#516371]">
                Coba gunakan kata kunci lain seperti Next.js, Figma, atau reset
                filter kategori untuk melihat semua proyek.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#0041E8] px-7 text-[14.5px] font-medium text-white hover:bg-[#0035BF]"
              >
                Reset Pencarian &amp; Filter
              </button>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div
              layout
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: EASE_EDITORIAL,
                    }}
                    whileHover={{ y: -5 }}
                    className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6ECF5] bg-white transition-colors hover:border-[#0041E8] hover:shadow-[0_18px_38px_rgba(15,23,42,0.07)]"
                  >
                    <div className="relative h-[210px] w-full overflow-hidden bg-[#141720]">
                      <ProjectVisualCanvas
                        theme={project.accentTheme}
                        coverImage={project.coverImage}
                      />
                      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
                        <span className="rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-bold text-[#202020]">
                          #{project.indexCode}
                        </span>
                        <span className="rounded-full bg-[#0041E8] px-3 py-1 text-[11.5px] font-semibold text-white">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[12.5px] font-medium text-[#516371]">
                          <span>{project.role}</span>
                          <span>{project.year}</span>
                        </div>
                        <h2 className="mt-2 text-[20px] font-bold leading-snug text-[#202020]">
                          {project.title}
                        </h2>
                        <p className="mt-2.5 text-[14px] leading-[1.68] text-[#516371]">
                          {project.shortDesc}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="rounded-md bg-muted px-2.5 py-0.5 text-[12px] font-medium text-[#334155]"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4">
                        <button
                          type="button"
                          onClick={() => handleOpenProject(project)}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#0041E8] hover:underline"
                        >
                          <span>Baca Studi Kasus</span>
                          <span aria-hidden="true">&#8599;</span>
                        </button>
                        {project.isPlaceholder && (
                          <span className="text-[11.5px] font-medium text-[#516371]">
                            Contoh
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="mt-8 divide-y divide-[#EEF2F7] rounded-[22px] border border-[#E6ECF5] bg-white"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="group flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative h-[110px] w-full shrink-0 overflow-hidden rounded-xl sm:w-[170px]">
                        <ProjectVisualCanvas
                          theme={project.accentTheme}
                          coverImage={project.coverImage}
                        />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold text-[#0041E8]">
                          <span>#{project.indexCode}</span>
                          <span>&middot;</span>
                          <span>{project.category}</span>
                          <span>&middot;</span>
                          <span className="text-[#516371]">{project.year}</span>
                        </div>
                        <h2 className="mt-1 text-[20px] font-bold text-[#202020]">
                          {project.title}
                        </h2>
                        <p className="mt-1.5 max-w-[580px] text-[14px] leading-[1.65] text-[#516371]">
                          {project.shortDesc}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-[#F4F7FC] px-2.5 py-0.5 text-[12px] font-medium text-[#334155]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <Button
                        variant="subtle"
                        size="default"
                        onClick={() => handleOpenProject(project)}
                        className="w-full sm:w-auto"
                      >
                        Detail Proyek
                      </Button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </main>

      <CtaFooterSection onOpenContact={() => setContactOpen(true)} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onOpenContact={() => setContactOpen(true)}
        hasPrev={selectedIndex > 0}
        hasNext={
          selectedIndex >= 0 && selectedIndex < filteredProjects.length - 1
        }
        onPrev={() => {
          if (selectedIndex > 0) {
            setSelectedProjectId(filteredProjects[selectedIndex - 1].id);
          }
        }}
        onNext={() => {
          if (selectedIndex < filteredProjects.length - 1) {
            setSelectedProjectId(filteredProjects[selectedIndex + 1].id);
          }
        }}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
