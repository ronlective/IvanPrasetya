"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  LinkIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  TrashBinIcon,
} from "@/components/tailadmin/icons";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import { TaInput, TaLabel } from "@/components/tailadmin/ui/form-controls";
import TaModal from "@/components/tailadmin/ui/modal";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import type { CertificateItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface AdminCertificatesManagerProps {
  certificates: CertificateItem[];
  isSaving: boolean;
  openCreateTrigger?: number;
  onHomeClick: () => void;
  onSaveCertificates: (nextCertificates: CertificateItem[]) => Promise<void>;
}

interface CertFormState {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  image: string;
  credentialUrl: string;
  isPlaceholder: boolean;
}

function toFormState(cert?: CertificateItem): CertFormState {
  if (!cert) {
    return {
      id: `cert-${Date.now()}`,
      title: "",
      issuer: "",
      year: String(new Date().getFullYear()),
      category: "UI/UX Design",
      image: "",
      credentialUrl: "",
      isPlaceholder: false,
    };
  }
  return {
    id: cert.id,
    title: cert.title,
    issuer: cert.issuer,
    year: cert.year,
    category: cert.category,
    image: cert.image ?? "",
    credentialUrl: cert.credentialUrl ?? "",
    isPlaceholder: Boolean(cert.isPlaceholder),
  };
}

export default function AdminCertificatesManager({
  certificates,
  isSaving,
  openCreateTrigger = 0,
  onHomeClick,
  onSaveCertificates,
}: AdminCertificatesManagerProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [editingMode, setEditingMode] = useState<"create" | "edit" | null>(
    null
  );
  const [form, setForm] = useState<CertFormState>(() => toFormState());
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<CertificateItem | null>(
    null
  );

  useEffect(() => {
    if (openCreateTrigger > 0) {
      setForm(toFormState());
      setFormError("");
      setEditingMode("create");
    }
  }, [openCreateTrigger]);

  const categories = useMemo(() => {
    const set = new Set<string>(certificates.map((c) => c.category));
    return ["Semua", ...Array.from(set)];
  }, [certificates]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return certificates.filter((c) => {
      const catOk = categoryFilter === "Semua" || c.category === categoryFilter;
      const qOk =
        q.length === 0 ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [certificates, search, categoryFilter]);

  const openCreate = () => {
    setForm(toFormState());
    setFormError("");
    setEditingMode("create");
  };

  const openEdit = (cert: CertificateItem) => {
    setForm(toFormState(cert));
    setFormError("");
    setEditingMode("edit");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError("Judul sertifikat wajib diisi.");
      return;
    }
    if (!form.issuer.trim()) {
      setFormError("Nama penerbit sertifikat wajib diisi.");
      return;
    }

    const payload: CertificateItem = {
      id: form.id,
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      year: form.year.trim() || String(new Date().getFullYear()),
      category: form.category.trim() || "Umum",
      image: form.image.trim() || undefined,
      credentialUrl: form.credentialUrl.trim() || undefined,
      isPlaceholder: form.isPlaceholder,
    };

    const next =
      editingMode === "create"
        ? [payload, ...certificates]
        : certificates.map((item) => (item.id === payload.id ? payload : item));

    await onSaveCertificates(next);
    setEditingMode(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const next = certificates.filter((item) => item.id !== deleteTarget.id);
    await onSaveCertificates(next);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle={`Kelola Sertifikat (${certificates.length})`}
        subtitle="Tambah atau ubah foto sertifikat, penerbit, tahun, kategori, dan kredensial."
        onHomeClick={onHomeClick}
        actions={
          <TaButton onClick={openCreate}>
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>Tambah Sertifikat</span>
          </TaButton>
        }
      />

      <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="admin-cert-search" className="sr-only">
              Cari sertifikat
            </label>
            <SearchIcon
              className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <TaInput
              id="admin-cert-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul sertifikat atau penerbit..."
              className="ps-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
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
            })}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-base font-semibold text-gray-800 dark:text-white/90">
            {certificates.length === 0
              ? "Belum ada sertifikat tersimpan"
              : "Tidak ada sertifikat yang cocok"}
          </p>
          <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
            {certificates.length === 0
              ? "Tambahkan sertifikat pelatihan atau kompetensi Anda di sini."
              : "Ubah kata kunci pencarian atau pilih kategori Semua."}
          </p>
          <div className="mt-5 flex justify-center">
            {certificates.length === 0 ? (
              <TaButton onClick={openCreate}>
                <PlusIcon className="size-4" aria-hidden="true" />
                <span>Tambah Sertifikat</span>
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
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={`Sertifikat ${cert.title}`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <StarIcon className="size-8" aria-hidden="true" />
                  </div>
                )}
                <span className="absolute end-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-theme-xs">
                  {cert.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <TaBadge color="primary" size="sm">
                      {cert.category}
                    </TaBadge>
                    {cert.isPlaceholder && (
                      <TaBadge color="gray" size="sm">
                        Contoh
                      </TaBadge>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-gray-800 dark:text-white/90">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {cert.issuer}
                  </p>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-500 hover:underline dark:text-brand-400"
                    >
                      <LinkIcon className="size-3.5" aria-hidden="true" />
                      <span>Link Kredensial Resmi</span>
                    </a>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                  <TaButton
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(cert)}
                    className="flex-1"
                  >
                    <PencilIcon className="size-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </TaButton>
                  <TaButton
                    variant="outline"
                    size="icon-sm"
                    onClick={() => setDeleteTarget(cert)}
                    aria-label={`Hapus sertifikat ${cert.title}`}
                    className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                  >
                    <TrashBinIcon className="size-4" aria-hidden="true" />
                  </TaButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <TaModal
        open={Boolean(editingMode)}
        onClose={() => setEditingMode(null)}
        title={
          editingMode === "create"
            ? "Tambah Sertifikat Baru"
            : "Edit Sertifikat"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <TaLabel htmlFor="cert-title">
              Judul Sertifikat <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="cert-title"
              required
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Contoh: Google UX Design Certificate"
            />
          </div>

          <div>
            <TaLabel htmlFor="cert-issuer">
              Lembaga Penerbit <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="cert-issuer"
              required
              value={form.issuer}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, issuer: e.target.value }))
              }
              placeholder="Contoh: Coursera / Dicoding"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="cert-category">Kategori</TaLabel>
              <TaInput
                id="cert-category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="cert-year">Tahun</TaLabel>
              <TaInput
                id="cert-year"
                value={form.year}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, year: e.target.value }))
                }
              />
            </div>
          </div>

          <div>
            <TaLabel htmlFor="cert-url">
              URL Kredensial Resmi (opsional)
            </TaLabel>
            <TaInput
              id="cert-url"
              value={form.credentialUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, credentialUrl: e.target.value }))
              }
              placeholder="https://..."
            />
          </div>

          <ImageUploadField
            label="Foto / Gambar Sertifikat"
            value={form.image}
            onChange={(url) => setForm((prev) => ({ ...prev, image: url }))}
          />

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
              {isSaving ? "Menyimpan..." : "Simpan Sertifikat"}
            </TaButton>
          </div>
        </form>
      </TaModal>

      <TaModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Hapus Sertifikat?"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Sertifikat{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            {deleteTarget?.title}
          </span>{" "}
          akan dihapus.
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
