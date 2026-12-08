"use client";

import {
  DatabaseIcon,
  FolderIcon,
  LayerIcon,
  PencilIcon,
  PlusIcon,
  StarIcon,
  UsersIcon,
} from "@/components/tailadmin/icons";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import TaComponentCard from "@/components/tailadmin/ui/component-card";
import TaMetricCard from "@/components/tailadmin/ui/metric-card";
import {
  TaTable,
  TaTableBody,
  TaTableCell,
  TaTableHeader,
  TaTableRow,
} from "@/components/tailadmin/ui/table";
import type { PortfolioContent, ProjectCategory } from "@/data/portfolio";
import type { StorageMode } from "@/lib/portfolio-storage";

export type AdminSection =
  | "overview"
  | "analytics"
  | "projects"
  | "certificates"
  | "profile"
  | "experience"
  | "explorations"
  | "workflow"
  | "inquiries"
  | "settings";

interface AdminOverviewProps {
  content: PortfolioContent;
  storageMode: StorageMode;
  storageError?: string;
  inquiryCount: number;
  onNavigate: (section: AdminSection) => void;
  onQuickAddProject: () => void;
  onQuickAddCertificate: () => void;
}

const CATEGORY_ORDER: Exclude<ProjectCategory, "Semua">[] = [
  "Web App",
  "UI/UX Design",
  "Landing Page",
  "Mobile & Systems",
];

function formatStorageLabel(mode: StorageMode): string {
  if (mode === "supabase") return "Supabase PostgreSQL";
  return "Supabase Belum Terhubung";
}

function formatUpdatedAt(iso?: string): string {
  if (!iso) return "Data bawaan repository";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminOverview({
  content,
  storageMode,
  storageError,
  inquiryCount,
  onNavigate,
  onQuickAddProject,
  onQuickAddCertificate,
}: AdminOverviewProps) {
  const featuredCount = content.projects.filter((p) => p.featured).length;
  const uniqueCertCategories = new Set(
    content.certificates.map((c) => c.category)
  ).size;
  const experienceCount =
    content.internships.length + content.organizations.length;

  // Compute real non-placeholder readiness across projects, certs, internships, orgs
  const trackedItems = [
    ...content.projects,
    ...content.certificates,
    ...content.internships,
    ...content.organizations,
  ];
  const realItemsCount = trackedItems.filter((item) => !item.isPlaceholder).length;
  const realPct =
    trackedItems.length > 0
      ? Math.round((realItemsCount / trackedItems.length) * 100)
      : 0;
  const realProjectsCount = content.projects.filter((p) => !p.isPlaceholder).length;

  // Category distribution for vertical bar chart
  const categoryStats = CATEGORY_ORDER.map((cat) => {
    const count = content.projects.filter((p) => p.category === cat).length;
    return { category: cat, count };
  });
  const maxCategoryCount = Math.max(1, ...categoryStats.map((c) => c.count));

  // Semi-circle SVG arc math (radius = 80, circumference of half-circle = PI * 80)
  const arcRadius = 80;
  const halfCircumference = Math.PI * arcRadius;
  const dashOffset = halfCircumference * (1 - realPct / 100);

  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Left 7 Columns: 2x2 MetricCards + TailAdmin Bar Chart */}
      <div className="col-span-12 space-y-6 xl:col-span-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
          <TaMetricCard
            icon={<FolderIcon aria-hidden="true" />}
            title="Total Proyek"
            value={content.projects.length}
            subtitle={`${featuredCount} unggulan di beranda`}
            badge={
              <TaBadge color="primary" size="sm">
                {featuredCount} Featured
              </TaBadge>
            }
            onClick={() => onNavigate("projects")}
          />

          <TaMetricCard
            icon={<StarIcon aria-hidden="true" />}
            title="Sertifikat"
            value={content.certificates.length}
            subtitle={`${uniqueCertCategories} kategori keahlian`}
            badge={
              <TaBadge color="success" size="sm">
                {uniqueCertCategories} Kategori
              </TaBadge>
            }
            onClick={() => onNavigate("certificates")}
          />

          <TaMetricCard
            icon={<UsersIcon aria-hidden="true" />}
            title="Magang & Organisasi"
            value={experienceCount}
            subtitle={`${content.internships.length} magang, ${content.organizations.length} organisasi`}
            badge={
              <TaBadge color="info" size="sm">
                Aktif
              </TaBadge>
            }
            onClick={() => onNavigate("experience")}
          />

          <TaMetricCard
            icon={<LayerIcon aria-hidden="true" />}
            title="Eksplorasi UI"
            value={content.explorations.length}
            subtitle={`${inquiryCount} pesan kontak masuk`}
            badge={
              <TaBadge color={inquiryCount > 0 ? "warning" : "gray"} size="sm">
                {inquiryCount} Pesan
              </TaBadge>
            }
            onClick={() => onNavigate("explorations")}
          />
        </div>

        {/* TailAdmin MonthlySalesChart-style Vertical Bar Chart */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                Sebaran Proyek per Kategori
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                Distribusi {content.projects.length} proyek portofolio saat ini
              </p>
            </div>
            <TaButton
              variant="outline"
              size="sm"
              onClick={() => onNavigate("projects")}
            >
              Kelola Proyek
            </TaButton>
          </div>

          <div className="mt-6 grid grid-cols-4 items-end gap-4 pt-4">
            {categoryStats.map((row) => {
              const barHeightPct = Math.max(
                10,
                Math.round((row.count / maxCategoryCount) * 100)
              );
              return (
                <div
                  key={row.category}
                  className="flex flex-col items-center gap-2.5"
                >
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {row.count}
                  </span>
                  <div className="flex h-36 w-full max-w-[54px] items-end rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-brand-500 to-brand-400 transition-all duration-300"
                      style={{
                        height: row.count === 0 ? "6px" : `${barHeightPct}%`,
                      }}
                    />
                  </div>
                  <span className="text-center text-xs font-medium text-gray-500 dark:text-gray-400">
                    {row.category}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right 5 Columns: TailAdmin MonthlyTarget-style Semi-Circle Radial Card */}
      <div className="col-span-12 xl:col-span-5">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="flex flex-1 flex-col justify-between rounded-2xl bg-white px-5 pt-5 pb-6 sm:px-6 sm:pt-6 dark:bg-gray-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                  Kesiapan Konten Asli
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Persentase item yang sudah diganti dari contoh bawaan
                </p>
              </div>
              <TaButton
                variant="outline"
                size="xs"
                onClick={onQuickAddProject}
              >
                <PlusIcon className="size-4" aria-hidden="true" />
                <span>Proyek</span>
              </TaButton>
            </div>

            <div className="my-6 flex flex-col items-center">
              <div className="relative flex w-full max-w-[230px] flex-col items-center">
                <svg
                  viewBox="0 0 200 115"
                  className="w-full overflow-visible"
                  aria-label={`Kesiapan konten asli ${realPct} persen`}
                >
                  <defs>
                    <linearGradient
                      id="taTargetGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#9CB9FF" />
                      <stop offset="100%" stopColor="#465FFF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="14"
                    strokeLinecap="round"
                    className="text-gray-200 dark:text-gray-800"
                  />
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="url(#taTargetGrad)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={halfCircumference}
                    strokeDashoffset={dashOffset}
                  />
                </svg>

                <div className="-mt-12 text-center">
                  <p className="text-3xl font-bold text-gray-800 dark:text-white/90">
                    {realPct}%
                  </p>
                  <TaBadge color="primary" size="sm" className="mt-2">
                    {realItemsCount} dari {trackedItems.length} item final
                  </TaBadge>
                </div>
              </div>

              <p className="mt-5 max-w-xs text-center text-sm text-gray-500 dark:text-gray-400">
                Edit proyek, sertifikat, atau pengalaman berlabel contoh melalui
                menu di samping agar portofolio tampil personal.
              </p>
            </div>
          </div>

          {/* TailAdmin MonthlyStats 3-Column Footer */}
          <div className="flex items-center justify-center gap-4 px-5 py-4 sm:gap-8 sm:py-5">
            <div className="text-center">
              <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
                Proyek Final
              </p>
              <p className="text-base font-semibold text-gray-800 dark:text-white/90">
                {realProjectsCount}/{content.projects.length}
              </p>
            </div>
            <div className="h-7 w-px bg-gray-200 dark:bg-gray-800" />
            <div className="text-center">
              <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
                Sertifikat
              </p>
              <p className="text-base font-semibold text-gray-800 dark:text-white/90">
                {content.certificates.length}
              </p>
            </div>
            <div className="h-7 w-px bg-gray-200 dark:bg-gray-800" />
            <div className="text-center">
              <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
                Pesan
              </p>
              <p className="text-base font-semibold text-gray-800 dark:text-white/90">
                {inquiryCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Left 5 Columns: Storage & Quick Actions */}
      <div className="col-span-12 xl:col-span-5">
        <TaComponentCard
          title="Status Penyimpanan & Aksi Cepat"
          desc="Sinkronisasi data ke website utama secara real-time"
          action={
            <DatabaseIcon
              className="size-5 text-brand-500 dark:text-brand-400"
              aria-hidden="true"
            />
          }
        >
          <dl className="space-y-3">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 dark:border-gray-800 dark:bg-gray-900">
              <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Mode Penyimpanan
              </dt>
              <dd className="mt-1 text-sm font-semibold text-gray-800 dark:text-white/90">
                {formatStorageLabel(storageMode)}
              </dd>
              {storageMode !== "supabase" && storageError && (
                <dd className="mt-1 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                  {storageError}
                </dd>
              )}
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 dark:border-gray-800 dark:bg-gray-900">
              <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Pembaruan Terakhir
              </dt>
              <dd className="mt-1 text-sm font-semibold text-gray-800 dark:text-white/90">
                {formatUpdatedAt(content.updatedAt)}
              </dd>
            </div>
          </dl>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <TaButton onClick={onQuickAddProject} className="w-full">
              <PlusIcon className="size-4" aria-hidden="true" />
              <span>Tambah Proyek</span>
            </TaButton>
            <TaButton
              variant="outline"
              onClick={onQuickAddCertificate}
              className="w-full"
            >
              <PlusIcon className="size-4" aria-hidden="true" />
              <span>Tambah Sertifikat</span>
            </TaButton>
            <TaButton
              variant="outline"
              onClick={() => onNavigate("analytics")}
              className="w-full"
            >
              <span>Buka Analytics</span>
            </TaButton>
            <TaButton
              variant="outline"
              onClick={() => onNavigate("profile")}
              className="w-full"
            >
              <span>Edit Profil Hero</span>
            </TaButton>
          </div>
        </TaComponentCard>
      </div>

      {/* Bottom Right 7 Columns: TailAdmin RecentOrders-style Projects Table */}
      <div className="col-span-12 xl:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pt-4 pb-3 sm:px-6 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                Proyek Terbaru
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Daftar proyek yang tampil di portofolio
              </p>
            </div>
            <TaButton
              variant="outline"
              size="sm"
              onClick={() => onNavigate("projects")}
            >
              Lihat Semua
            </TaButton>
          </div>

          <div className="max-w-full overflow-x-auto">
            <TaTable>
              <TaTableHeader className="border-y border-gray-100 dark:border-gray-800">
                <TaTableRow>
                  <TaTableCell
                    isHeader
                    className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Proyek
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Kategori
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Status
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 text-end text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Aksi
                  </TaTableCell>
                </TaTableRow>
              </TaTableHeader>
              <TaTableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                {content.projects.slice(0, 5).map((project) => (
                  <TaTableRow key={project.id}>
                    <TaTableCell className="py-3 pe-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100 text-xs font-semibold text-gray-700 dark:border-gray-800 dark:bg-gray-800 dark:text-gray-200">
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
                        <div className="min-w-0 max-w-[230px]">
                          <p className="truncate text-sm font-medium text-gray-800 dark:text-white/90">
                            {project.title}
                          </p>
                          <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                            {project.year}
                          </p>
                        </div>
                      </div>
                    </TaTableCell>
                    <TaTableCell className="py-3 pe-4 text-sm text-gray-500 dark:text-gray-400">
                      {project.category}
                    </TaTableCell>
                    <TaTableCell className="py-3 pe-4">
                      <TaBadge
                        size="sm"
                        color={project.featured ? "success" : "gray"}
                      >
                        {project.featured ? "Unggulan" : "Reguler"}
                      </TaBadge>
                    </TaTableCell>
                    <TaTableCell className="py-3 text-end">
                      <TaButton
                        variant="outline"
                        size="xs"
                        onClick={() => onNavigate("projects")}
                      >
                        <PencilIcon className="size-3.5" aria-hidden="true" />
                        <span>Kelola</span>
                      </TaButton>
                    </TaTableCell>
                  </TaTableRow>
                ))}
              </TaTableBody>
            </TaTable>
          </div>
        </div>
      </div>
    </div>
  );
}
