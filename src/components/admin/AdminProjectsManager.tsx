"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  PencilIcon,
  PlusIcon,
  SearchIcon,
  StarFilledIcon,
  StarIcon,
  TrashBinIcon,
} from "@/components/tailadmin/icons";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import {
  TaInput,
  TaLabel,
  TaSelect,
  TaTextarea,
} from "@/components/tailadmin/ui/form-controls";
import TaModal from "@/components/tailadmin/ui/modal";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import {
  TaTable,
  TaTableBody,
  TaTableCell,
  TaTableHeader,
  TaTableRow,
} from "@/components/tailadmin/ui/table";
import type { PortfolioProject, ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface AdminProjectsManagerProps {
  projects: PortfolioProject[];
  isSaving: boolean;
  openCreateTrigger?: number;
  onHomeClick: () => void;
  onSaveProjects: (nextProjects: PortfolioProject[]) => Promise<void>;
}

const PROJECT_CATEGORIES: Exclude<ProjectCategory, "Semua">[] = [
  "Web App",
  "UI/UX Design",
  "Landing Page",
  "Mobile & Systems",
];

const ACCENT_THEMES: {
  value: PortfolioProject["accentTheme"];
  label: string;
}[] = [
  { value: "dark-laptop", label: "Dark Laptop Preview" },
  { value: "light-tablet", label: "Light Tablet Preview" },
  { value: "obsidian-studio", label: "Obsidian Studio" },
  { value: "blue-analytics", label: "Blue Analytics" },
  { value: "clean-commerce", label: "Clean Commerce" },
  { value: "mobile-fintech", label: "Mobile Fintech" },
];

interface ProjectFormState {
  id: string;
  indexCode: string;
  title: string;
  category: Exclude<ProjectCategory, "Semua">;
  year: string;
  role: string;
  shortDesc: string;
  fullDesc: string;
  challenge: string;
  solution: string;
  deliverablesText: string;
  stackText: string;
  accentTheme: PortfolioProject["accentTheme"];
  coverImage: string;
  featured: boolean;
  liveUrl: string;
  repoUrl: string;
  isPlaceholder: boolean;
}

function toFormState(
  project?: PortfolioProject,
  nextIndex = 1
): ProjectFormState {
  if (!project) {
    return {
      id: `proj-${Date.now()}`,
      indexCode: String(nextIndex).padStart(2, "0"),
      title: "",
      category: "Web App",
      year: String(new Date().getFullYear()),
      role: "UI/UX Designer & Web Developer",
      shortDesc: "",
      fullDesc: "",
      challenge: "",
      solution: "",
      deliverablesText: "",
      stackText: "Next.js, TypeScript, Tailwind CSS",
      accentTheme: "dark-laptop",
      coverImage: "",
      featured: false,
      liveUrl: "",
      repoUrl: "",
      isPlaceholder: false,
    };
  }

  return {
    id: project.id,
    indexCode: project.indexCode,
    title: project.title,
    category: project.category,
    year: project.year,
    role: project.role,
    shortDesc: project.shortDesc,
    fullDesc: project.fullDesc,
    challenge: project.challenge,
    solution: project.solution,
    deliverablesText: project.deliverables.join("\n"),
    stackText: project.stack.join(", "),
    accentTheme: project.accentTheme,
    coverImage: project.coverImage ?? "",
    featured: Boolean(project.featured),
    liveUrl: project.liveUrl ?? "",
    repoUrl: project.repoUrl ?? "",
    isPlaceholder: Boolean(project.isPlaceholder),
  };
}

export default function AdminProjectsManager({
  projects,
  isSaving,
  openCreateTrigger = 0,
  onHomeClick,
  onSaveProjects,
}: AdminProjectsManagerProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState<ProjectCategory>("Semua");
  const [editingMode, setEditingMode] = useState<"create" | "edit" | null>(
    null
  );
  const [form, setForm] = useState<ProjectFormState>(() =>
    toFormState(undefined, projects.length + 1)
  );
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProject | null>(
    null
  );

  useEffect(() => {
    if (openCreateTrigger > 0) {
      setForm(toFormState(undefined, projects.length + 1));
      setFormError("");
      setEditingMode("create");
    }
  }, [openCreateTrigger, projects.length]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = categoryFilter === "Semua" || p.category === categoryFilter;
      const qOk =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [projects, search, categoryFilter]);

  const openCreate = () => {
    setForm(toFormState(undefined, projects.length + 1));
    setFormError("");
    setEditingMode("create");
  };

  const openEdit = (project: PortfolioProject) => {
    setForm(toFormState(project));
    setFormError("");
    setEditingMode("edit");
  };

  const handleToggleFeatured = async (project: PortfolioProject) => {
    const next = projects.map((item) =>
      item.id === project.id ? { ...item, featured: !item.featured } : item
    );
    await onSaveProjects(next);
  };

  const handleSubmitForm = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError("Judul proyek wajib diisi.");
      return;
    }
    if (!form.shortDesc.trim()) {
      setFormError("Deskripsi singkat proyek wajib diisi.");
      return;
    }

    const deliverables = form.deliverablesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const stack = form.stackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: PortfolioProject = {
      id: form.id,
      indexCode: form.indexCode.trim() || "01",
      title: form.title.trim(),
      category: form.category,
      year: form.year.trim() || "2026",
      role: form.role.trim() || "Web Developer",
      shortDesc: form.shortDesc.trim(),
      fullDesc: form.fullDesc.trim() || form.shortDesc.trim(),
      challenge:
        form.challenge.trim() || "Merancang struktur solusi yang efektif.",
      solution:
        form.solution.trim() || "Implementasi antarmuka dan alur kerja modern.",
      deliverables:
        deliverables.length > 0 ? deliverables : ["Deliverable utama"],
      stack: stack.length > 0 ? stack : ["Next.js"],
      accentTheme: form.accentTheme,
      coverImage: form.coverImage.trim() || undefined,
      featured: form.featured,
      liveUrl: form.liveUrl.trim() || undefined,
      repoUrl: form.repoUrl.trim() || undefined,
      isPlaceholder: form.isPlaceholder,
    };

    const next =
      editingMode === "create"
        ? [payload, ...projects]
        : projects.map((item) => (item.id === payload.id ? payload : item));

    await onSaveProjects(next);
    setEditingMode(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const next = projects.filter((item) => item.id !== deleteTarget.id);
    await onSaveProjects(next);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle={`Kelola Proyek (${projects.length})`}
        subtitle="Tambah, edit studi kasus, gambar cover, dan status unggulan beranda."
        onHomeClick={onHomeClick}
        actions={
          <TaButton onClick={openCreate}>
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>Tambah Proyek</span>
          </TaButton>
        }
      />

      {/* TailAdmin Filter Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="admin-project-search" className="sr-only">
              Cari proyek
            </label>
            <SearchIcon
              className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <TaInput
              id="admin-project-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul, peran, atau tech stack..."
              className="ps-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Semua", ...PROJECT_CATEGORIES] as ProjectCategory[]).map(
              (cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={cn(
                      "min-h-[40px] cursor-pointer rounded-[10px] border px-3.5 text-xs font-medium transition-colors",
                      active
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    )}
                  >
                    {cat}
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-base font-semibold text-gray-800 dark:text-white/90">
            {projects.length === 0
              ? "Belum ada proyek di portofolio"
              : "Tidak ada proyek yang cocok dengan filter"}
          </p>
          <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
            {projects.length === 0
              ? "Tambahkan proyek pertama Anda agar muncul di beranda dan katalog."
              : "Coba ubah kata kunci pencarian atau pilih kategori Semua."}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {projects.length === 0 ? (
              <TaButton onClick={openCreate}>
                <PlusIcon className="size-4" aria-hidden="true" />
                <span>Tambah Proyek Pertama</span>
              </TaButton>
            ) : (
              <TaButton
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("Semua");
                }}
              >
                Reset Filter
              </TaButton>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Mobile & Tablet Cards */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-brand-500 dark:text-brand-400">
                      #{project.indexCode} &middot; {project.category} &middot;{" "}
                      {project.year}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-gray-800 dark:text-white/90">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {project.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => void handleToggleFeatured(project)}
                    aria-pressed={Boolean(project.featured)}
                    aria-label={`Tandai ${project.title} sebagai unggulan`}
                    className={cn(
                      "inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-xs font-medium",
                      project.featured
                        ? "border-brand-300 bg-brand-50 text-brand-600 dark:border-brand-500/40 dark:bg-brand-500/15 dark:text-brand-300"
                        : "border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    )}
                  >
                    {project.featured ? (
                      <StarFilledIcon className="size-3.5" aria-hidden="true" />
                    ) : (
                      <StarIcon className="size-3.5" aria-hidden="true" />
                    )}
                    <span>{project.featured ? "Unggulan" : "Reguler"}</span>
                  </button>
                </div>

                <p className="mt-2.5 line-clamp-2 text-xs text-gray-500 dark:text-gray-400">
                  {project.shortDesc}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                  <TaButton
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(project)}
                    className="flex-1"
                  >
                    <PencilIcon className="size-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </TaButton>
                  <TaButton
                    variant="outline"
                    size="icon"
                    onClick={() => setDeleteTarget(project)}
                    aria-label={`Hapus proyek ${project.title}`}
                    className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                  >
                    <TrashBinIcon className="size-4" aria-hidden="true" />
                  </TaButton>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Official TailAdmin Table */}
          <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white lg:block dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="max-w-full overflow-x-auto">
              <TaTable>
                <TaTableHeader className="border-b border-gray-100 dark:border-gray-800">
                  <TaTableRow>
                    <TaTableCell
                      isHeader
                      className="px-6 py-3.5 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                    >
                      Proyek
                    </TaTableCell>
                    <TaTableCell
                      isHeader
                      className="px-4 py-3.5 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                    >
                      Kategori &amp; Tahun
                    </TaTableCell>
                    <TaTableCell
                      isHeader
                      className="px-4 py-3.5 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                    >
                      Tech Stack
                    </TaTableCell>
                    <TaTableCell
                      isHeader
                      className="px-4 py-3.5 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                    >
                      Beranda
                    </TaTableCell>
                    <TaTableCell
                      isHeader
                      className="px-6 py-3.5 text-end text-xs font-medium text-gray-500 dark:text-gray-400"
                    >
                      Aksi
                    </TaTableCell>
                  </TaTableRow>
                </TaTableHeader>
                <TaTableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {filtered.map((project) => (
                    <TaTableRow
                      key={project.id}
                      className="hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"
                    >
                      <TaTableCell className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100 text-xs font-semibold text-gray-700 dark:border-gray-800 dark:bg-gray-800 dark:text-gray-200">
                            {project.coverImage ? (
                              <img
                                src={project.coverImage}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              `#${project.indexCode}`
                            )}
                          </div>
                          <div className="min-w-0 max-w-[300px]">
                            <p className="truncate text-sm font-medium text-gray-800 dark:text-white/90">
                              {project.title}
                            </p>
                            <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                              {project.role}
                            </p>
                          </div>
                        </div>
                      </TaTableCell>
                      <TaTableCell className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <TaBadge color="gray" size="sm">
                            {project.category}
                          </TaBadge>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {project.year}
                          </span>
                        </div>
                      </TaTableCell>
                      <TaTableCell className="px-4 py-4">
                        <div className="flex max-w-[220px] flex-wrap gap-1">
                          {project.stack.slice(0, 3).map((tech) => (
                            <TaBadge key={tech} color="primary" size="sm">
                              {tech}
                            </TaBadge>
                          ))}
                        </div>
                      </TaTableCell>
                      <TaTableCell className="px-4 py-4">
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => void handleToggleFeatured(project)}
                          aria-pressed={Boolean(project.featured)}
                          className={cn(
                            "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                            project.featured
                              ? "border-brand-300 bg-brand-50 text-brand-600 dark:border-brand-500/40 dark:bg-brand-500/15 dark:text-brand-300"
                              : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          )}
                        >
                          {project.featured ? (
                            <StarFilledIcon className="size-3.5" aria-hidden="true" />
                          ) : (
                            <StarIcon className="size-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {project.featured ? "Unggulan" : "Reguler"}
                          </span>
                        </button>
                      </TaTableCell>
                      <TaTableCell className="px-6 py-4 text-end">
                        <div className="inline-flex items-center gap-2">
                          <TaButton
                            variant="outline"
                            size="xs"
                            onClick={() => openEdit(project)}
                          >
                            <PencilIcon className="size-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </TaButton>
                          <TaButton
                            variant="outline"
                            size="icon-sm"
                            onClick={() => setDeleteTarget(project)}
                            aria-label={`Hapus proyek ${project.title}`}
                            className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                          >
                            <TrashBinIcon className="size-4" aria-hidden="true" />
                          </TaButton>
                        </div>
                      </TaTableCell>
                    </TaTableRow>
                  ))}
                </TaTableBody>
              </TaTable>
            </div>
          </div>
        </>
      )}

      {/* Create/Edit TailAdmin Modal */}
      <TaModal
        open={Boolean(editingMode)}
        onClose={() => setEditingMode(null)}
        title={
          editingMode === "create"
            ? "Tambah Proyek Baru"
            : "Edit Detail Proyek"
        }
        description="Perubahan langsung tampil di halaman Beranda dan Katalog Proyek."
        maxWidthClass="max-w-3xl"
      >
        <form onSubmit={handleSubmitForm} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <TaLabel htmlFor="proj-index">Kode Urut</TaLabel>
              <TaInput
                id="proj-index"
                value={form.indexCode}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, indexCode: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="proj-category">Kategori</TaLabel>
              <TaSelect
                id="proj-category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value as Exclude<
                      ProjectCategory,
                      "Semua"
                    >,
                  }))
                }
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </TaSelect>
            </div>
            <div>
              <TaLabel htmlFor="proj-year">Tahun</TaLabel>
              <TaInput
                id="proj-year"
                value={form.year}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, year: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="proj-title">
                Judul Proyek <span className="text-red-500">*</span>
              </TaLabel>
              <TaInput
                id="proj-title"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="Contoh: Portal Akademik Digital"
              />
            </div>
            <div>
              <TaLabel htmlFor="proj-role">Peran</TaLabel>
              <TaInput
                id="proj-role"
                value={form.role}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, role: e.target.value }))
                }
              />
            </div>
          </div>

          <div>
            <TaLabel htmlFor="proj-short-desc">
              Ringkasan Singkat <span className="text-red-500">*</span>
            </TaLabel>
            <TaTextarea
              id="proj-short-desc"
              rows={2}
              required
              value={form.shortDesc}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, shortDesc: e.target.value }))
              }
            />
          </div>

          <div>
            <TaLabel htmlFor="proj-full-desc">
              Deskripsi Studi Kasus Lengkap
            </TaLabel>
            <TaTextarea
              id="proj-full-desc"
              rows={3}
              value={form.fullDesc}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fullDesc: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="proj-challenge">Tantangan</TaLabel>
              <TaTextarea
                id="proj-challenge"
                rows={3}
                value={form.challenge}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, challenge: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="proj-solution">
                Pendekatan &amp; Solusi
              </TaLabel>
              <TaTextarea
                id="proj-solution"
                rows={3}
                value={form.solution}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, solution: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="proj-deliverables">
                Hasil &amp; Deliverable (1 baris per poin)
              </TaLabel>
              <TaTextarea
                id="proj-deliverables"
                rows={3}
                value={form.deliverablesText}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    deliverablesText: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="proj-stack">
                Teknologi / Stack (pisahkan dengan koma)
              </TaLabel>
              <TaTextarea
                id="proj-stack"
                rows={3}
                value={form.stackText}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, stackText: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <TaLabel htmlFor="proj-theme">Tema Kanvas Bawaan</TaLabel>
              <TaSelect
                id="proj-theme"
                value={form.accentTheme}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    accentTheme: e.target
                      .value as PortfolioProject["accentTheme"],
                  }))
                }
              >
                {ACCENT_THEMES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </TaSelect>
            </div>
            <div>
              <TaLabel htmlFor="proj-live">URL Live Demo (opsional)</TaLabel>
              <TaInput
                id="proj-live"
                value={form.liveUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
                }
                placeholder="https://..."
              />
            </div>
            <div>
              <TaLabel htmlFor="proj-repo">URL Repositori (opsional)</TaLabel>
              <TaInput
                id="proj-repo"
                value={form.repoUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, repoUrl: e.target.value }))
                }
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <ImageUploadField
            label="Gambar Cover Proyek (opsional)"
            value={form.coverImage}
            onChange={(url) =>
              setForm((prev) => ({ ...prev, coverImage: url }))
            }
            helperText="Jika dikosongkan, kartu proyek memakai ilustrasi mockup tema kanvas bawaan."
          />

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, featured: e.target.checked }))
                }
                className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
              />
              <span>Tampilkan di Unggulan Beranda</span>
            </label>

            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={form.isPlaceholder}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    isPlaceholder: e.target.checked,
                  }))
                }
                className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
              />
              <span>Tandai sebagai Contoh / Placeholder</span>
            </label>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end dark:border-gray-800">
            <TaButton
              type="button"
              variant="outline"
              onClick={() => setEditingMode(null)}
            >
              Batal
            </TaButton>
            <TaButton type="submit" disabled={isSaving}>
              {isSaving ? "Menyimpan..." : "Simpan Proyek"}
            </TaButton>
          </div>
        </form>
      </TaModal>

      {/* Delete Confirmation Modal */}
      <TaModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Hapus Proyek?"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Proyek{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            {deleteTarget?.title}
          </span>{" "}
          akan dihapus dari daftar proyek.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <TaButton variant="outline" onClick={() => setDeleteTarget(null)}>
            Batal
          </TaButton>
          <TaButton
            variant="destructive"
            disabled={isSaving}
            onClick={() => void handleConfirmDelete()}
          >
            {isSaving ? "Menghapus..." : "Hapus"}
          </TaButton>
        </div>
      </TaModal>
    </div>
  );
}
