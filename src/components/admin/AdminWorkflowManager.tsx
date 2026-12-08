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
  TaSelect,
  TaTextarea,
} from "@/components/tailadmin/ui/form-controls";
import TaModal from "@/components/tailadmin/ui/modal";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import type {
  PrincipleItem,
  SkillGroup,
  TimelinePhase,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface AdminWorkflowManagerProps {
  timelinePhases: TimelinePhase[];
  principles: PrincipleItem[];
  skillGroups: SkillGroup[];
  isSaving: boolean;
  onHomeClick: () => void;
  onSaveTimeline: (next: TimelinePhase[]) => Promise<void>;
  onSavePrinciples: (next: PrincipleItem[]) => Promise<void>;
  onSaveSkillGroups: (next: SkillGroup[]) => Promise<void>;
}

type WorkflowTab = "timeline" | "principles" | "skills";

export default function AdminWorkflowManager({
  timelinePhases,
  principles,
  skillGroups,
  isSaving,
  onHomeClick,
  onSaveTimeline,
  onSavePrinciples,
  onSaveSkillGroups,
}: AdminWorkflowManagerProps) {
  const [tab, setTab] = useState<WorkflowTab>("timeline");
  const [formError, setFormError] = useState("");

  const [phaseModal, setPhaseModal] = useState<"create" | "edit" | null>(null);
  const [phaseForm, setPhaseForm] = useState({
    id: "",
    label: "",
    progress: 100,
    status: "active" as "done" | "active",
    startCol: 1,
    spanCols: 4,
    badgeText: "DEV",
    summary: "",
    deliverablesText: "",
  });

  const [prinModal, setPrinModal] = useState<"create" | "edit" | null>(null);
  const [prinForm, setPrinForm] = useState({
    id: "",
    label: "",
    quote: "",
    author: "Ivan Prasetya",
    role: "",
  });

  const [skillModal, setSkillModal] = useState<"create" | "edit" | null>(null);
  const [skillForm, setSkillForm] = useState({
    id: "",
    title: "",
    subtitle: "",
    itemsText: "",
  });

  const openCreatePhase = () => {
    setPhaseForm({
      id: `phase-${Date.now()}`,
      label: "",
      progress: 80,
      status: "active",
      startCol: 1,
      spanCols: 4,
      badgeText: "NEW",
      summary: "",
      deliverablesText: "",
    });
    setFormError("");
    setPhaseModal("create");
  };

  const openEditPhase = (p: TimelinePhase) => {
    setPhaseForm({
      id: p.id,
      label: p.label,
      progress: p.progress,
      status: p.status,
      startCol: p.startCol,
      spanCols: p.spanCols,
      badgeText: p.badgeText,
      summary: p.summary,
      deliverablesText: p.deliverables.join("\n"),
    });
    setFormError("");
    setPhaseModal("edit");
  };

  const submitPhase = async (e: FormEvent) => {
    e.preventDefault();
    if (!phaseForm.label.trim()) {
      setFormError("Nama tahapan wajib diisi.");
      return;
    }
    const payload: TimelinePhase = {
      id: phaseForm.id,
      label: phaseForm.label.trim(),
      progress: Math.max(0, Math.min(100, Number(phaseForm.progress) || 0)),
      status: phaseForm.status,
      startCol: Math.max(1, Math.min(12, Number(phaseForm.startCol) || 1)),
      spanCols: Math.max(1, Math.min(12, Number(phaseForm.spanCols) || 4)),
      badgeText: phaseForm.badgeText.trim() || "DEV",
      summary: phaseForm.summary.trim(),
      deliverables: phaseForm.deliverablesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const next =
      phaseModal === "create"
        ? [...timelinePhases, payload]
        : timelinePhases.map((item) => (item.id === payload.id ? payload : item));
    await onSaveTimeline(next);
    setPhaseModal(null);
  };

  const openCreatePrin = () => {
    setPrinForm({
      id: `prin-${Date.now()}`,
      label: "",
      quote: "",
      author: "Ivan Prasetya",
      role: "UI/UX & Web Developer",
    });
    setFormError("");
    setPrinModal("create");
  };

  const openEditPrin = (p: PrincipleItem) => {
    setPrinForm({ ...p });
    setFormError("");
    setPrinModal("edit");
  };

  const submitPrin = async (e: FormEvent) => {
    e.preventDefault();
    if (!prinForm.label.trim() || !prinForm.quote.trim()) {
      setFormError("Label dan kutipan prinsip wajib diisi.");
      return;
    }
    const payload: PrincipleItem = {
      id: prinForm.id,
      label: prinForm.label.trim(),
      quote: prinForm.quote.trim(),
      author: prinForm.author.trim() || "Ivan Prasetya",
      role: prinForm.role.trim() || "Developer",
    };
    const next =
      prinModal === "create"
        ? [...principles, payload]
        : principles.map((item) => (item.id === payload.id ? payload : item));
    await onSavePrinciples(next);
    setPrinModal(null);
  };

  const openCreateSkill = () => {
    setSkillForm({
      id: `skill-${Date.now()}`,
      title: "",
      subtitle: "",
      itemsText: "",
    });
    setFormError("");
    setSkillModal("create");
  };

  const openEditSkill = (s: SkillGroup) => {
    setSkillForm({
      id: s.id,
      title: s.title,
      subtitle: s.subtitle,
      itemsText: s.items.join(", "),
    });
    setFormError("");
    setSkillModal("edit");
  };

  const submitSkill = async (e: FormEvent) => {
    e.preventDefault();
    if (!skillForm.title.trim()) {
      setFormError("Nama grup skill wajib diisi.");
      return;
    }
    const payload: SkillGroup = {
      id: skillForm.id,
      title: skillForm.title.trim(),
      subtitle: skillForm.subtitle.trim(),
      items: skillForm.itemsText
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    };
    const next =
      skillModal === "create"
        ? [...skillGroups, payload]
        : skillGroups.map((item) => (item.id === payload.id ? payload : item));
    await onSaveSkillGroups(next);
    setSkillModal(null);
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle="Workflow, Prinsip & Skill"
        subtitle="Atur tahapan timeline Cara Kerja, kutipan Prinsip Kerja, dan grup keahlian."
        onHomeClick={onHomeClick}
        actions={
          <TaButton
            onClick={
              tab === "timeline"
                ? openCreatePhase
                : tab === "principles"
                  ? openCreatePrin
                  : openCreateSkill
            }
          >
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>
              {tab === "timeline"
                ? "Tambah Tahap"
                : tab === "principles"
                  ? "Tambah Prinsip"
                  : "Tambah Grup Skill"}
            </span>
          </TaButton>
        }
      />

      <div
        role="tablist"
        aria-label="Pilih bagian workflow"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            {
              id: "timeline",
              label: `Timeline Cara Kerja (${timelinePhases.length})`,
            },
            {
              id: "principles",
              label: `Prinsip Kerja (${principles.length})`,
            },
            {
              id: "skills",
              label: `Grup Skill (${skillGroups.length})`,
            },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "min-h-[44px] cursor-pointer rounded-[10px] border px-4 text-sm font-medium transition-colors",
              tab === t.id
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "timeline" && (
        <div className="space-y-4">
          {timelinePhases.map((phase) => (
            <div
              key={phase.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <TaBadge color="primary" size="sm">
                    {phase.badgeText}
                  </TaBadge>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {phase.progress}% &middot; Kolom {phase.startCol} (span{" "}
                    {phase.spanCols})
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-gray-800 dark:text-white/90">
                  {phase.label}
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {phase.summary}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <TaButton
                  variant="outline"
                  size="sm"
                  onClick={() => openEditPhase(phase)}
                >
                  <PencilIcon className="size-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </TaButton>
                <TaButton
                  variant="outline"
                  size="icon-sm"
                  disabled={isSaving}
                  onClick={() =>
                    void onSaveTimeline(
                      timelinePhases.filter((x) => x.id !== phase.id)
                    )
                  }
                  aria-label={`Hapus tahap ${phase.label}`}
                  className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <TrashBinIcon className="size-4" aria-hidden="true" />
                </TaButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "principles" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {principles.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div>
                <TaBadge color="primary" size="sm">
                  {item.label}
                </TaBadge>
                <p className="mt-3 text-sm leading-relaxed text-gray-800 dark:text-white/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  {item.author} &middot; {item.role}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                <TaButton
                  variant="outline"
                  size="sm"
                  onClick={() => openEditPrin(item)}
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
                    void onSavePrinciples(
                      principles.filter((x) => x.id !== item.id)
                    )
                  }
                  aria-label={`Hapus prinsip ${item.label}`}
                  className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <TrashBinIcon className="size-4" aria-hidden="true" />
                </TaButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "skills" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div>
                <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {group.subtitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <TaBadge key={skill} color="gray" size="sm">
                      {skill}
                    </TaBadge>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                <TaButton
                  variant="outline"
                  size="sm"
                  onClick={() => openEditSkill(group)}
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
                    void onSaveSkillGroups(
                      skillGroups.filter((x) => x.id !== group.id)
                    )
                  }
                  aria-label={`Hapus grup skill ${group.title}`}
                  className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <TrashBinIcon className="size-4" aria-hidden="true" />
                </TaButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Phase Modal */}
      <TaModal
        open={Boolean(phaseModal)}
        onClose={() => setPhaseModal(null)}
        title={
          phaseModal === "create"
            ? "Tambah Tahapan Timeline"
            : "Edit Tahapan Timeline"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={submitPhase} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="ph-label">
                Nama Tahap <span className="text-red-500">*</span>
              </TaLabel>
              <TaInput
                id="ph-label"
                required
                value={phaseForm.label}
                onChange={(e) =>
                  setPhaseForm((p) => ({ ...p, label: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="ph-badge">Kode Badge (DS, UX, DEV)</TaLabel>
              <TaInput
                id="ph-badge"
                value={phaseForm.badgeText}
                onChange={(e) =>
                  setPhaseForm((p) => ({ ...p, badgeText: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <TaLabel htmlFor="ph-progress">Progres (%)</TaLabel>
              <TaInput
                id="ph-progress"
                type="number"
                min={0}
                max={100}
                value={phaseForm.progress}
                onChange={(e) =>
                  setPhaseForm((p) => ({
                    ...p,
                    progress: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="ph-status">Status</TaLabel>
              <TaSelect
                id="ph-status"
                value={phaseForm.status}
                onChange={(e) =>
                  setPhaseForm((p) => ({
                    ...p,
                    status: e.target.value as "done" | "active",
                  }))
                }
              >
                <option value="done">Selesai (Biru)</option>
                <option value="active">Berjalan (Putih)</option>
              </TaSelect>
            </div>
            <div>
              <TaLabel htmlFor="ph-start">Mulai Kolom (1-12)</TaLabel>
              <TaInput
                id="ph-start"
                type="number"
                min={1}
                max={12}
                value={phaseForm.startCol}
                onChange={(e) =>
                  setPhaseForm((p) => ({
                    ...p,
                    startCol: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="ph-span">Lebar Kolom (1-12)</TaLabel>
              <TaInput
                id="ph-span"
                type="number"
                min={1}
                max={12}
                value={phaseForm.spanCols}
                onChange={(e) =>
                  setPhaseForm((p) => ({
                    ...p,
                    spanCols: Number(e.target.value),
                  }))
                }
              />
            </div>
          </div>
          <div>
            <TaLabel htmlFor="ph-summary">Ringkasan Tahap</TaLabel>
            <TaTextarea
              id="ph-summary"
              rows={2}
              value={phaseForm.summary}
              onChange={(e) =>
                setPhaseForm((p) => ({ ...p, summary: e.target.value }))
              }
            />
          </div>
          <div>
            <TaLabel htmlFor="ph-deliv">
              Output / Deliverable (1 baris per poin)
            </TaLabel>
            <TaTextarea
              id="ph-deliv"
              rows={3}
              value={phaseForm.deliverablesText}
              onChange={(e) =>
                setPhaseForm((p) => ({
                  ...p,
                  deliverablesText: e.target.value,
                }))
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
              onClick={() => setPhaseModal(null)}
            >
              Batal
            </TaButton>
            <TaButton type="submit" disabled={isSaving}>
              {isSaving ? "Menyimpan..." : "Simpan"}
            </TaButton>
          </div>
        </form>
      </TaModal>

      {/* Principle Modal */}
      <TaModal
        open={Boolean(prinModal)}
        onClose={() => setPrinModal(null)}
        title={
          prinModal === "create"
            ? "Tambah Prinsip Kerja"
            : "Edit Prinsip Kerja"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={submitPrin} className="space-y-4">
          <div>
            <TaLabel htmlFor="pr-label">
              Label Tab <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="pr-label"
              required
              value={prinForm.label}
              onChange={(e) =>
                setPrinForm((p) => ({ ...p, label: e.target.value }))
              }
            />
          </div>
          <div>
            <TaLabel htmlFor="pr-quote">
              Kutipan Prinsip <span className="text-red-500">*</span>
            </TaLabel>
            <TaTextarea
              id="pr-quote"
              rows={3}
              required
              value={prinForm.quote}
              onChange={(e) =>
                setPrinForm((p) => ({ ...p, quote: e.target.value }))
              }
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="pr-author">Penulis</TaLabel>
              <TaInput
                id="pr-author"
                value={prinForm.author}
                onChange={(e) =>
                  setPrinForm((p) => ({ ...p, author: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="pr-role">Keterangan Peran</TaLabel>
              <TaInput
                id="pr-role"
                value={prinForm.role}
                onChange={(e) =>
                  setPrinForm((p) => ({ ...p, role: e.target.value }))
                }
              />
            </div>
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
              onClick={() => setPrinModal(null)}
            >
              Batal
            </TaButton>
            <TaButton type="submit" disabled={isSaving}>
              {isSaving ? "Menyimpan..." : "Simpan"}
            </TaButton>
          </div>
        </form>
      </TaModal>

      {/* Skill Modal */}
      <TaModal
        open={Boolean(skillModal)}
        onClose={() => setSkillModal(null)}
        title={
          skillModal === "create" ? "Tambah Grup Skill" : "Edit Grup Skill"
        }
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={submitSkill} className="space-y-4">
          <div>
            <TaLabel htmlFor="sk-title">
              Judul Grup Skill <span className="text-red-500">*</span>
            </TaLabel>
            <TaInput
              id="sk-title"
              required
              value={skillForm.title}
              onChange={(e) =>
                setSkillForm((p) => ({ ...p, title: e.target.value }))
              }
            />
          </div>
          <div>
            <TaLabel htmlFor="sk-sub">Deskripsi Singkat</TaLabel>
            <TaInput
              id="sk-sub"
              value={skillForm.subtitle}
              onChange={(e) =>
                setSkillForm((p) => ({ ...p, subtitle: e.target.value }))
              }
            />
          </div>
          <div>
            <TaLabel htmlFor="sk-items">
              Daftar Skill (pisahkan dengan koma)
            </TaLabel>
            <TaTextarea
              id="sk-items"
              rows={3}
              value={skillForm.itemsText}
              onChange={(e) =>
                setSkillForm((p) => ({ ...p, itemsText: e.target.value }))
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
              onClick={() => setSkillModal(null)}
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
