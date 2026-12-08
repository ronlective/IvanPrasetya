"use client";

import { useState, type FormEvent } from "react";
import {
  PencilIcon,
  PlusIcon,
  TrashBinIcon,
} from "@/components/tailadmin/icons";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import {
  TaInput,
  TaLabel,
  TaTextarea,
} from "@/components/tailadmin/ui/form-controls";
import TaModal from "@/components/tailadmin/ui/modal";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import type { InternshipItem, OrganizationItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface AdminExperienceManagerProps {
  internships: InternshipItem[];
  organizations: OrganizationItem[];
  isSaving: boolean;
  onHomeClick: () => void;
  onSaveInternships: (next: InternshipItem[]) => Promise<void>;
  onSaveOrganizations: (next: OrganizationItem[]) => Promise<void>;
}

type ExpTab = "internships" | "organizations";

interface InternFormState {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlightsText: string;
  isPlaceholder: boolean;
}

interface OrgFormState {
  id: string;
  name: string;
  role: string;
  period: string;
  summary: string;
  isPlaceholder: boolean;
}

export default function AdminExperienceManager({
  internships,
  organizations,
  isSaving,
  onHomeClick,
  onSaveInternships,
  onSaveOrganizations,
}: AdminExperienceManagerProps) {
  const [activeTab, setActiveTab] = useState<ExpTab>("internships");

  const [internModal, setInternModal] = useState<"create" | "edit" | null>(
    null
  );
  const [internForm, setInternForm] = useState<InternFormState>({
    id: "",
    company: "",
    role: "",
    period: "",
    location: "",
    summary: "",
    highlightsText: "",
    isPlaceholder: false,
  });

  const [orgModal, setOrgModal] = useState<"create" | "edit" | null>(null);
  const [orgForm, setOrgForm] = useState<OrgFormState>({
    id: "",
    name: "",
    role: "",
    period: "",
    summary: "",
    isPlaceholder: false,
  });

  const [formError, setFormError] = useState("");

  const openCreateIntern = () => {
    setInternForm({
      id: `intern-${Date.now()}`,
      company: "",
      role: "",
      period: "2025 - 2026",
      location: "Yogyakarta",
      summary: "",
      highlightsText: "",
      isPlaceholder: false,
    });
    setFormError("");
    setInternModal("create");
  };

  const openEditIntern = (item: InternshipItem) => {
    setInternForm({
      id: item.id,
      company: item.company,
      role: item.role,
      period: item.period,
      location: item.location,
      summary: item.summary,
      highlightsText: item.highlights.join("\n"),
      isPlaceholder: Boolean(item.isPlaceholder),
    });
    setFormError("");
    setInternModal("edit");
  };

  const submitIntern = async (e: FormEvent) => {
    e.preventDefault();
    if (!internForm.role.trim() || !internForm.company.trim()) {
      setFormError("Peran dan nama perusahaan wajib diisi.");
      return;
    }

    const payload: InternshipItem = {
      id: internForm.id,
      company: internForm.company.trim(),
      role: internForm.role.trim(),
      period: internForm.period.trim() || "2025",
      location: internForm.location.trim() || "Indonesia",
      summary: internForm.summary.trim(),
      highlights: internForm.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      isPlaceholder: internForm.isPlaceholder,
    };

    const next =
      internModal === "create"
        ? [payload, ...internships]
        : internships.map((item) => (item.id === payload.id ? payload : item));

    await onSaveInternships(next);
    setInternModal(null);
  };

  const openCreateOrg = () => {
    setOrgForm({
      id: `org-${Date.now()}`,
      name: "",
      role: "",
      period: "2024 - Sekarang",
      summary: "",
      isPlaceholder: false,
    });
    setFormError("");
    setOrgModal("create");
  };

  const openEditOrg = (item: OrganizationItem) => {
    setOrgForm({
      id: item.id,
      name: item.name,
      role: item.role,
      period: item.period,
      summary: item.summary,
      isPlaceholder: Boolean(item.isPlaceholder),
    });
    setFormError("");
    setOrgModal("edit");
  };

  const submitOrg = async (e: FormEvent) => {
    e.preventDefault();
    if (!orgForm.name.trim() || !orgForm.role.trim()) {
      setFormError("Nama organisasi dan jabatan wajib diisi.");
      return;
    }

    const payload: OrganizationItem = {
      id: orgForm.id,
      name: orgForm.name.trim(),
      role: orgForm.role.trim(),
      period: orgForm.period.trim() || "2024",
      summary: orgForm.summary.trim(),
      isPlaceholder: orgForm.isPlaceholder,
    };

    const next =
      orgModal === "create"
        ? [payload, ...organizations]
        : organizations.map((item) => (item.id === payload.id ? payload : item));

    await onSaveOrganizations(next);
    setOrgModal(null);
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle="Magang & Organisasi"
        subtitle="Kelola riwayat magang industri dan keaktifan organisasi pada bagian Tentang Saya."
        onHomeClick={onHomeClick}
        actions={
          <TaButton
            onClick={
              activeTab === "internships" ? openCreateIntern : openCreateOrg
            }
          >
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>
              {activeTab === "internships"
                ? "Tambah Magang"
                : "Tambah Organisasi"}
            </span>
          </TaButton>
        }
      />

      <div
        role="tablist"
        aria-label="Kategori pengalaman"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "internships"}
          onClick={() => setActiveTab("internships")}
          className={cn(
            "min-h-[44px] cursor-pointer rounded-[10px] border px-4 text-sm font-medium transition-colors",
            activeTab === "internships"
              ? "border-brand-500 bg-brand-500 text-white"
              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
          )}
        >
          Magang / Intern ({internships.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "organizations"}
          onClick={() => setActiveTab("organizations")}
          className={cn(
            "min-h-[44px] cursor-pointer rounded-[10px] border px-4 text-sm font-medium transition-colors",
            activeTab === "organizations"
              ? "border-brand-500 bg-brand-500 text-white"
              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
          )}
        >
          Organisasi ({organizations.length})
        </button>
      </div>

      {activeTab === "internships" ? (
        internships.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
            <p className="text-base font-semibold text-gray-800 dark:text-white/90">
              Belum ada pengalaman magang
            </p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Tambahkan pengalaman magang atau proyek kolaborasi Anda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {internships.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <TaBadge color="primary" size="sm">
                      {item.period}
                    </TaBadge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-gray-800 dark:text-white/90">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-brand-500 dark:text-brand-400">
                    {item.company}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                    {item.summary}
                  </p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1 ps-4 text-xs text-gray-700 dark:text-gray-300">
                      {item.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                  <TaButton
                    variant="outline"
                    size="sm"
                    onClick={() => openEditIntern(item)}
                    className="flex-1"
                  >
                    <PencilIcon className="size-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </TaButton>
                  <TaButton
                    variant="outline"
                    size="icon-sm"
                    disabled={isSaving}
                    onClick={() =>
                      void onSaveInternships(
                        internships.filter((i) => i.id !== item.id)
                      )
                    }
                    aria-label={`Hapus magang ${item.role}`}
                    className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                  >
                    <TrashBinIcon className="size-4" aria-hidden="true" />
                  </TaButton>
                </div>
              </div>
            ))}
          </div>
        )
      ) : organizations.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-base font-semibold text-gray-800 dark:text-white/90">
            Belum ada data organisasi
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Tambahkan komunitas atau organisasi yang Anda ikuti.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {organizations.map((org) => (
            <div
              key={org.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div>
                <TaBadge color="primary" size="sm">
                  {org.period}
                </TaBadge>
                <h3 className="mt-3 text-base font-semibold text-gray-800 dark:text-white/90">
                  {org.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-brand-500 dark:text-brand-400">
                  {org.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                  {org.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                <TaButton
                  variant="outline"
                  size="sm"
                  onClick={() => openEditOrg(org)}
                  className="flex-1"
                >
                  <PencilIcon className="size-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </TaButton>
                <TaButton
                  variant="outline"
                  size="icon-sm"
                  disabled={isSaving}
                  onClick={() =>
                    void onSaveOrganizations(
                      organizations.filter((o) => o.id !== org.id)
                    )
                  }
                  aria-label={`Hapus organisasi ${org.name}`}
                  className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <TrashBinIcon className="size-4" aria-hidden="true" />
                </TaButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Internship Modal */}
      <TaModal
        open={Boolean(internModal)}
        onClose={() => setInternModal(null)}
        title={
          internModal === "create"
            ? "Tambah Pengalaman Magang"
            : "Edit Pengalaman Magang"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={submitIntern} className="space-y-4">
          <div>
            <TaLabel htmlFor="int-role">
              Posisi / Peran <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="int-role"
              required
              value={internForm.role}
              onChange={(e) =>
                setInternForm((p) => ({ ...p, role: e.target.value }))
              }
            />
          </div>
          <div>
            <TaLabel htmlFor="int-company">
              Perusahaan / Studio <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="int-company"
              required
              value={internForm.company}
              onChange={(e) =>
                setInternForm((p) => ({ ...p, company: e.target.value }))
              }
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="int-period">Periode</TaLabel>
              <TaInput
                id="int-period"
                value={internForm.period}
                onChange={(e) =>
                  setInternForm((p) => ({ ...p, period: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="int-loc">Lokasi</TaLabel>
              <TaInput
                id="int-loc"
                value={internForm.location}
                onChange={(e) =>
                  setInternForm((p) => ({ ...p, location: e.target.value }))
                }
              />
            </div>
          </div>
          <div>
            <TaLabel htmlFor="int-summary">Ringkasan Pekerjaan</TaLabel>
            <TaTextarea
              id="int-summary"
              rows={2}
              value={internForm.summary}
              onChange={(e) =>
                setInternForm((p) => ({ ...p, summary: e.target.value }))
              }
            />
          </div>
          <div>
            <TaLabel htmlFor="int-hl">
              Poin Kontribusi (1 baris per poin)
            </TaLabel>
            <TaTextarea
              id="int-hl"
              rows={3}
              value={internForm.highlightsText}
              onChange={(e) =>
                setInternForm((p) => ({
                  ...p,
                  highlightsText: e.target.value,
                }))
              }
            />
          </div>
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              checked={internForm.isPlaceholder}
              onChange={(e) =>
                setInternForm((p) => ({
                  ...p,
                  isPlaceholder: e.target.checked,
                }))
              }
              className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
            />
            <span>Tandai sebagai Contoh / Placeholder</span>
          </label>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
            <TaButton
              type="button"
              variant="outline"
              onClick={() => setInternModal(null)}
            >
              Batal
            </TaButton>
            <TaButton type="submit" disabled={isSaving}>
              {isSaving ? "Menyimpan..." : "Simpan"}
            </TaButton>
          </div>
        </form>
      </TaModal>

      {/* Organization Modal */}
      <TaModal
        open={Boolean(orgModal)}
        onClose={() => setOrgModal(null)}
        title={
          orgModal === "create" ? "Tambah Organisasi" : "Edit Organisasi"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={submitOrg} className="space-y-4">
          <div>
            <TaLabel htmlFor="org-name">
              Nama Organisasi / Komunitas <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="org-name"
              required
              value={orgForm.name}
              onChange={(e) =>
                setOrgForm((p) => ({ ...p, name: e.target.value }))
              }
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="org-role">
                Jabatan / Divisi <span className="text-red-500">*</span>
              </TaLabel>
              <TaInput
                id="org-role"
                required
                value={orgForm.role}
                onChange={(e) =>
                  setOrgForm((p) => ({ ...p, role: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="org-period">Periode</TaLabel>
              <TaInput
                id="org-period"
                value={orgForm.period}
                onChange={(e) =>
                  setOrgForm((p) => ({ ...p, period: e.target.value }))
                }
              />
            </div>
          </div>
          <div>
            <TaLabel htmlFor="org-summary">Ringkasan Peran</TaLabel>
            <TaTextarea
              id="org-summary"
              rows={3}
              value={orgForm.summary}
              onChange={(e) =>
                setOrgForm((p) => ({ ...p, summary: e.target.value }))
              }
            />
          </div>
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              checked={orgForm.isPlaceholder}
              onChange={(e) =>
                setOrgForm((p) => ({
                  ...p,
                  isPlaceholder: e.target.checked,
                }))
              }
              className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
            />
            <span>Tandai sebagai Contoh / Placeholder</span>
          </label>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
            <TaButton
              type="button"
              variant="outline"
              onClick={() => setOrgModal(null)}
            >
              Batal
            </TaButton>
            <TaButton type="submit" disabled={isSaving}>
              {isSaving ? "Menyimpan..." : "Simpan"}
            </TaButton>
          </div>
        </form>
      </TaModal>
    </div>
  );
}
