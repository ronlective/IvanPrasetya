"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  ProjectDetailModal,
  ProjectVisualCanvas,
} from "@/components/ProjectVisualCanvas";
import { Button, buttonVariants } from "@/components/ui/button";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { type PortfolioProject } from "@/data/portfolio";
import { trackPortfolioEvent } from "@/lib/analytics-client";

interface ProjectsShowcaseSectionProps {
  onOpenContact: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function ProjectsShowcaseSection({
  onOpenContact,
}: ProjectsShowcaseSectionProps) {
  const { content } = usePortfolioContent();
  const allProjects = content.projects;
  const featuredList = allProjects.filter((p) => p.featured);
  const showcaseProjects =
    featuredList.length >= 3
      ? featuredList.slice(0, 3)
      : [
          ...featuredList,
          ...allProjects.filter((p) => !p.featured),
        ].slice(0, 3);

  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const handleOpenProject = (project: PortfolioProject) => {
    setSelectedProject(project);
    void trackPortfolioEvent({
      eventType: "project_open",
      path: "/",
      targetId: project.id,
      targetLabel: project.title,
    });
  };

  const primaryProject = showcaseProjects[0];
  const secondaryProjects = showcaseProjects.slice(1, 3);

  return (
    <section
      id="proyek"
      aria-labelledby="projects-heading"
      className="bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        {/* Centered Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="mx-auto max-w-[600px] text-center"
        >
          <p className="text-[15px] font-medium text-[#516371]">
            Proyek Pilihan
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-[clamp(1.85rem,1.4rem+1.6vw,2.5rem)] font-bold leading-[1.25] tracking-[-0.02em] text-[#202020]"
          >
            Karya Unggulan
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.75] text-[#516371]">
            Tiga proyek pilihan di beranda. Untuk menjelajahi seluruh{" "}
            {allProjects.length} proyek lengkap dengan pencarian dan filter
            kategori, buka halaman katalog proyek khusus.
          </p>
        </motion.div>

        {/* Exact Figma Asymmetric Showcase Grid */}
        {primaryProject ? (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Tall Card */}
            <motion.article
              initial={{ y: 28, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
              className="group relative min-h-[420px] sm:min-h-[480px] lg:min-h-[529px] overflow-hidden rounded-[24px] bg-[#141720] lg:col-span-6"
            >
              <ProjectVisualCanvas
                theme={primaryProject.accentTheme}
                coverImage={primaryProject.coverImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-transparent" />
              <div className="relative z-10 flex h-full min-h-[420px] sm:min-h-[480px] lg:min-h-[529px] flex-col justify-end p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#E2E8F0]">
                  <span>#{primaryProject.indexCode}</span>
                  <span>&bull;</span>
                  <span>{primaryProject.category}</span>
                  <span>&bull;</span>
                  <span>{primaryProject.year}</span>
                </div>
                <h3 className="mt-2 text-[24px] sm:text-[28px] font-bold leading-snug text-white">
                  {primaryProject.title}
                </h3>
                <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <p className="max-w-[330px] text-[14px] leading-[1.65] text-white/90">
                    {primaryProject.shortDesc}
                  </p>
                  <Button
                    variant="dark-outline"
                    size="default"
                    onClick={() => handleOpenProject(primaryProject)}
                  >
                    Detail Proyek
                  </Button>
                </div>
              </div>
            </motion.article>

            {/* Right 2 Stacked Cards */}
            <div className="grid grid-cols-1 gap-6 lg:col-span-6">
              {secondaryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ y: 28, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1 + idx * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative min-h-[252px] overflow-hidden rounded-[24px] bg-[#1C212C]"
                >
                  <ProjectVisualCanvas
                    theme={project.accentTheme}
                    coverImage={project.coverImage}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/15" />
                  <div className="relative z-10 flex h-full min-h-[252px] flex-col justify-end p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-[12px] font-semibold text-[#E2E8F0]">
                      <span>#{project.indexCode}</span>
                      <span>&bull;</span>
                      <span>{project.category}</span>
                      <span>&bull;</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-1.5 text-[22px] sm:text-[24px] font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <p className="max-w-[360px] text-[14px] leading-[1.6] text-white/90">
                        {project.shortDesc}
                      </p>
                      <Button
                        variant="dark-outline"
                        size="default"
                        onClick={() => handleOpenProject(project)}
                        className="px-5 text-[13.5px]"
                      >
                        Lihat Detail
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-[24px] border border-[#E6ECF5] bg-[#FAFBFD] p-10 text-center text-[15px] text-[#516371]">
            Belum ada proyek yang ditampilkan. Tambahkan proyek melalui Admin CMS.
          </div>
        )}

        {/* Dedicated Link to /projects Page */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          className="mt-10 text-center"
        >
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block"
          >
            <Link
              href="/projects"
              className={buttonVariants({ variant: "default", size: "xl" })}
            >
              <span>
                Lihat Semua Proyek ({String(allProjects.length).padStart(2, "0")})
              </span>
              <span aria-hidden="true">&#8599;</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={onOpenContact}
      />
    </section>
  );
}
