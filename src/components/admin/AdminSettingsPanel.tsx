"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  DatabaseIcon,
  DownloadIcon,
  RegenerateIcon,
  UploadIcon,
} from "@/components/tailadmin/icons";
import { TaButton } from "@/components/tailadmin/ui/button";
import TaComponentCard from "@/components/tailadmin/ui/component-card";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import type { PortfolioContent } from "@/data/portfolio";
import type { StorageMode } from "@/lib/portfolio-storage";

interface AdminSettingsPanelProps {
  content: PortfolioContent;
  storageMode: StorageMode;
  storageError?: string;
  isSaving: boolean;
  onHomeClick: () => void;
  onImportContent: (raw: PortfolioContent) => Promise<void>;
  onResetContent: () => Promise<void>;
}

export default function AdminSettingsPanel({
  content,
  storageMode,
  storageError,
  isSaving,
  onHomeClick,
  onImportContent,
  onResetContent,
}: AdminSettingsPanelProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState("");

  const handleExport = () => {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ivan-portfolio-backup-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioContent;
      if (!parsed || typeof parsed !== "object" || !parsed.profile) {
        setImportError(
          "Format JSON tidak valid. Pastikan file berasal dari Export Backup CMS."
        );
        return;
      }
      await onImportContent(parsed);
    } catch {
      setImportError("Gagal membaca file JSON.");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle="Pengaturan & Backup Data"
        subtitle="Cadangkan isi portofolio ke file JSON, pulihkan backup, atau reset data."
        onHomeClick={onHomeClick}
      />

      <TaComponentCard
        title="Koneksi Full Supabase (PostgreSQL & Storage)"
        desc={`Status koneksi saat ini: ${
          storageMode === "supabase"
            ? "Supabase PostgreSQL + Storage aktif"
            : "Supabase Belum Terhubung"
        }`}
        action={
          <DatabaseIcon
            className="size-5 text-brand-500 dark:text-brand-400"
            aria-hidden="true"
          />
        }
      >
        {storageMode !== "supabase" && storageError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300"
          >
            {storageError}
          </div>
        )}
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs leading-relaxed text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          <p className="font-semibold text-gray-900 dark:text-white">
            Variabel Environment Full Supabase (.env.local / Vercel):
          </p>
          <ul className="mt-2 list-disc space-y-1 ps-4 font-mono">
            <li>NEXT_PUBLIC_SUPABASE_URL</li>
            <li>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</li>
            <li>NEXT_PUBLIC_SUPABASE_ANON_KEY (fallback)</li>
            <li>SUPABASE_SERVICE_ROLE_KEY (opsional untuk hardened write server)</li>
            <li>ADMIN_PASSWORD</li>
            <li>ADMIN_SESSION_SECRET</li>
          </ul>
          <p className="mt-2">
            Jalankan script{" "}
            <code className="font-mono font-semibold">supabase/schema.sql</code>{" "}
            di SQL Editor Supabase agar tabel{" "}
            <code className="font-mono font-semibold">portfolio_cms</code>,{" "}
            <code className="font-mono font-semibold">portfolio_analytics</code>,{" "}
            <code className="font-mono font-semibold">contact_messages</code>, dan
            bucket Storage{" "}
            <code className="font-mono font-semibold">portfolio-media</code> siap
            digunakan.
          </p>
        </div>
      </TaComponentCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TaComponentCard
          title="Export Backup JSON"
          desc="Unduh seluruh proyek, sertifikat, profil, pengalaman, dan eksplorasi UI dalam satu file JSON."
        >
          <TaButton onClick={handleExport}>
            <DownloadIcon className="size-4" aria-hidden="true" />
            <span>Download Backup JSON</span>
          </TaButton>
        </TaComponentCard>

        <TaComponentCard
          title="Import Backup JSON"
          desc="Pulihkan konten website dari file backup JSON yang pernah Anda ekspor."
        >
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
            aria-label="Pilih file JSON backup"
          />
          <TaButton
            variant="outline"
            disabled={isSaving}
            onClick={() => fileRef.current?.click()}
          >
            <UploadIcon className="size-4" aria-hidden="true" />
            <span>{isSaving ? "Mengimpor..." : "Pilih File JSON"}</span>
          </TaButton>
          {importError && (
            <p
              role="alert"
              className="mt-2 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {importError}
            </p>
          )}
        </TaComponentCard>
      </div>

      <TaComponentCard
        title="Reset ke Konten Bawaan"
        desc="Mengembalikan seluruh isi portofolio ke data awal bawaan repository."
      >
        {!confirmReset ? (
          <TaButton
            variant="destructive"
            onClick={() => setConfirmReset(true)}
          >
            <RegenerateIcon className="size-4" aria-hidden="true" />
            <span>Reset Semua Konten</span>
          </TaButton>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <TaButton
              variant="destructive"
              disabled={isSaving}
              onClick={async () => {
                await onResetContent();
                setConfirmReset(false);
              }}
            >
              {isSaving ? "Mereset..." : "Ya, Reset Sekarang"}
            </TaButton>
            <TaButton
              variant="outline"
              onClick={() => setConfirmReset(false)}
            >
              Batal
            </TaButton>
          </div>
        )}
      </TaComponentCard>
    </div>
  );
}
