"use client";

import { useCallback, useEffect, useState } from "react";
import {
  EnvelopeIcon,
  RegenerateIcon,
  TrashBinIcon,
} from "@/components/tailadmin/icons";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";

export interface InquiryRecord {
  id: string;
  sender_name: string;
  sender_email: string;
  inquiry_type: string;
  project_brief: string;
  created_at: string;
  source: "supabase" | "local";
}

interface AdminInquiriesPanelProps {
  onHomeClick: () => void;
  onItemsChange?: (items: InquiryRecord[]) => void;
}

export default function AdminInquiriesPanel({
  onHomeClick,
  onItemsChange,
}: AdminInquiriesPanelProps) {
  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [sourceLabel, setSourceLabel] = useState<"supabase" | "local">(
    "local"
  );
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/admin/inquiries", {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error("Gagal mengambil pesan kontak");
      }
      const data = (await response.json()) as {
        source?: "supabase" | "local";
        items?: Array<{
          id: string;
          sender_name: string;
          sender_email: string;
          inquiry_type: string;
          project_brief: string;
          created_at: string;
        }>;
      };

      const remoteItems: InquiryRecord[] = (data.items ?? []).map((row) => ({
        ...row,
        source: "supabase",
      }));

      let localItems: InquiryRecord[] = [];
      try {
        const raw = window.localStorage.getItem("portfolio_inquiries");
        if (raw) {
          const parsed = JSON.parse(raw) as Array<{
            name?: string;
            email?: string;
            topic?: string;
            message?: string;
            createdAt?: string;
          }>;
          localItems = parsed.map((row, idx) => ({
            id: `local-${idx}-${row.createdAt ?? idx}`,
            sender_name: row.name || "Pengirim",
            sender_email: row.email || "-",
            inquiry_type: row.topic || "Umum",
            project_brief: row.message || "",
            created_at: row.createdAt || new Date().toISOString(),
            source: "local",
          }));
        }
      } catch {
        localItems = [];
      }

      const combined =
        data.source === "supabase"
          ? [...remoteItems, ...localItems]
          : localItems.reverse();

      setSourceLabel(data.source === "supabase" ? "supabase" : "local");
      setItems(combined);
      onItemsChange?.(combined);
    } catch {
      setErrorMsg("Gagal memuat daftar pesan kontak. Coba muat ulang.");
    } finally {
      setLoading(false);
    }
  }, [onItemsChange]);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  const handleDelete = async (record: InquiryRecord) => {
    if (record.source === "supabase") {
      try {
        const res = await fetch(
          `/api/admin/inquiries?id=${encodeURIComponent(record.id)}`,
          { method: "DELETE" }
        );
        if (!res.ok) throw new Error("Delete failed");
      } catch {
        setErrorMsg("Gagal menghapus pesan dari database.");
        return;
      }
    } else {
      try {
        const raw = window.localStorage.getItem("portfolio_inquiries");
        if (raw) {
          const parsed = JSON.parse(raw) as Array<{ createdAt?: string }>;
          const filtered = parsed.filter(
            (item, idx) =>
              `local-${idx}-${item.createdAt ?? idx}` !== record.id
          );
          window.localStorage.setItem(
            "portfolio_inquiries",
            JSON.stringify(filtered)
          );
        }
      } catch {
        // Ignore storage error
      }
    }

    const next = items.filter((i) => i.id !== record.id);
    setItems(next);
    onItemsChange?.(next);
  };

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle={`Pesan Kontak Masuk (${items.length})`}
        subtitle={`Sumber: ${
          sourceLabel === "supabase"
            ? "Supabase (contact_messages)"
            : "Browser Lokal (portfolio_inquiries)"
        }`}
        onHomeClick={onHomeClick}
        actions={
          <TaButton
            variant="outline"
            onClick={() => void loadInquiries()}
            disabled={loading}
          >
            <RegenerateIcon className="size-4" aria-hidden="true" />
            <span>{loading ? "Memuat..." : "Muat Ulang"}</span>
          </TaButton>
        }
      />

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
        >
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
          Memuat daftar pesan kontak...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-base font-semibold text-gray-800 dark:text-white/90">
            Belum ada pesan masuk
          </p>
          <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
            Pesan yang dikirim pengunjung lewat tombol &quot;Mulai
            Kolaborasi&quot; atau &quot;Let&apos;s Talk&quot; akan tampil di
            sini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <TaBadge color="primary" size="sm">
                      {item.inquiry_type}
                    </TaBadge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {new Intl.DateTimeFormat("id-ID", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }).format(new Date(item.created_at))}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-gray-800 dark:text-white/90">
                    {item.sender_name}{" "}
                    <span className="text-xs font-normal text-gray-500 dark:text-gray-400">
                      ({item.sender_email})
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {item.project_brief}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={`mailto:${item.sender_email}?subject=${encodeURIComponent(
                      `Re: ${item.inquiry_type}`
                    )}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-medium text-gray-700 shadow-theme-xs transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    <EnvelopeIcon className="size-4" aria-hidden="true" />
                    <span>Balas Email</span>
                  </a>
                  <TaButton
                    variant="outline"
                    size="icon-sm"
                    onClick={() => void handleDelete(item)}
                    aria-label={`Hapus pesan dari ${item.sender_name}`}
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
    </div>
  );
}
