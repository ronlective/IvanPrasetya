"use client";

import { useState, type FormEvent } from "react";
import {
  LayerIcon,
  PencilIcon,
  PlusIcon,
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
import type { ExplorationItem } from "@/data/portfolio";

interface AdminExplorationsManagerProps {
  explorations: ExplorationItem[];
  isSaving: boolean;
  onHomeClick: () => void;
  onSaveExplorations: (next: ExplorationItem[]) => Promise<void>;
}

interface ExpFormState {
  id: string;
  title: string;
  category: string;
  tool: string;
  variant: ExplorationItem["variant"];
  image: string;
  row: 1 | 2;
  widthClass: "wide" | "compact";
  notes: string;
}

function toFormState(item?: ExplorationItem): ExpFormState {
  if (!item) {
    return {
      id: `exp-${Date.now()}`,
      title: "",
      category: "Web Design",
      tool: "Figma",
      variant: "image",
      image: "",
      row: 1,
      widthClass: "wide",
      notes: "",
    };
  }
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    tool: item.tool,
    variant: item.variant,
    image: item.image ?? "",
    row: item.row,
    widthClass: item.widthClass,
    notes: item.notes,
  };
}

export default function AdminExplorationsManager({
  explorations,
  isSaving,
  onHomeClick,
  onSaveExplorations,
}: AdminExplorationsManagerProps) {
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [form, setForm] = useState<ExpFormState>(() => toFormState());
  const [formError, setFormError] = useState("");

  const openCreate = () => {
    setForm(toFormState());
    setFormError("");
    setModalMode("create");
  };

  const openEdit = (item: ExplorationItem) => {
    setForm(toFormState(item));
    setFormError("");
    setModalMode("edit");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError("Judul eksplorasi wajib diisi.");
      return;
    }

    const payload: ExplorationItem = {
      id: form.id,
      title: form.title.trim(),
      category: form.category.trim() || "UI Design",
      tool: form.tool.trim() || "Figma",
      variant: form.variant,
      image: form.image.trim() || undefined,
      row: form.row,
      widthClass: form.widthClass,
      notes: form.notes.trim() || "Eksplorasi desain antarmuka.",
    };

    const next =
      modalMode === "create"
        ? [payload, ...explorations]
        : explorations.map((item) => (item.id === payload.id ? payload : item));

    await onSaveExplorations(next);
    setModalMode(null);
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle={`Eksplorasi UI (${explorations.length})`}
        subtitle="Atur kartu galeri UI Design Exploration yang muncul di beranda."
        onHomeClick={onHomeClick}
        actions={
          <TaButton onClick={openCreate}>
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>Tambah Eksplorasi</span>
          </TaButton>
        }
      />

      {explorations.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-base font-semibold text-gray-800 dark:text-white/90">
            Belum ada item eksplorasi UI
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Tambahkan karya eksplorasi desain Figma atau komponen interaktif.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {explorations.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                {item.variant === "image" && item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <LayerIcon className="size-6" aria-hidden="true" />
                    <span>Preview Komponen ({item.variant})</span>
                  </div>
                )}
                <span className="absolute end-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-theme-xs">
                  Baris {item.row}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <TaBadge color="primary" size="sm">
                    {item.category} &middot; {item.tool}
                  </TaBadge>
                  <h3 className="mt-2.5 text-base font-semibold text-gray-800 dark:text-white/90">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-gray-500 dark:text-gray-400">
                    {item.notes}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                  <TaButton
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(item)}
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
                      void onSaveExplorations(
                        explorations.filter((x) => x.id !== item.id)
                      )
                    }
                    aria-label={`Hapus eksplorasi ${item.title}`}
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
        open={Boolean(modalMode)}
        onClose={() => setModalMode(null)}
        title={
          modalMode === "create"
            ? "Tambah Eksplorasi UI"
            : "Edit Eksplorasi UI"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <TaLabel htmlFor="exp-title">
              Judul Eksplorasi <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="exp-title"
              required
              value={form.title}
              onChange={(e) =>
                setForm((p) => ({ ...p, title: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="exp-cat">Kategori</TaLabel>
              <TaInput
                id="exp-cat"
                value={form.category}
                onChange={(e) =>
                  setForm((p) => ({ ...p, category: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="exp-tool">Tools</TaLabel>
              <TaInput
                id="exp-tool"
                value={form.tool}
                onChange={(e) =>
                  setForm((p) => ({ ...p, tool: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <TaLabel htmlFor="exp-variant">Tipe Tampilan</TaLabel>
              <TaSelect
                id="exp-variant"
                value={form.variant}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    variant: e.target.value as ExplorationItem["variant"],
                  }))
                }
              >
                <option value="image">Gambar</option>
                <option value="ui-dashboard">Mockup Dashboard</option>
                <option value="ui-mobile">Mockup Mobile</option>
              </TaSelect>
            </div>
            <div>
              <TaLabel htmlFor="exp-row">Baris Strip</TaLabel>
              <TaSelect
                id="exp-row"
                value={form.row}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    row: Number(e.target.value) as 1 | 2,
                  }))
                }
              >
                <option value={1}>Baris 1</option>
                <option value={2}>Baris 2</option>
              </TaSelect>
            </div>
            <div>
              <TaLabel htmlFor="exp-width">Proporsi Lebar</TaLabel>
              <TaSelect
                id="exp-width"
                value={form.widthClass}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    widthClass: e.target.value as "wide" | "compact",
                  }))
                }
              >
                <option value="wide">Lebar (Wide)</option>
                <option value="compact">Ringkas (Compact)</option>
              </TaSelect>
            </div>
          </div>

          {form.variant === "image" && (
            <ImageUploadField
              label="Gambar Pratinjau"
              value={form.image}
              onChange={(url) => setForm((p) => ({ ...p, image: url }))}
            />
          )}

          <div>
            <TaLabel htmlFor="exp-notes">Catatan Desain</TaLabel>
            <TaTextarea
              id="exp-notes"
              rows={3}
              value={form.notes}
              onChange={(e) =>
                setForm((p) => ({ ...p, notes: e.target.value }))
              }
            />
          </div>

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
              onClick={() => setModalMode(null)}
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
