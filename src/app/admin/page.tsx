"use client";

import { useCallback, useEffect, useState } from "react";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import AdminShell from "@/components/admin/AdminShell";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import type { PortfolioContent } from "@/data/portfolio";
import type { StorageMode } from "@/lib/portfolio-storage";

export default function AdminPage() {
  const { content, storageMode, storageError, setContentAndBroadcast, refresh } =
    usePortfolioContent();

  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const checkSession = useCallback(async () => {
    setAuthLoading(true);
    try {
      const response = await fetch("/api/admin/auth/session", {
        cache: "no-store",
      });
      const data = (await response.json()) as {
        authenticated?: boolean;
        usingDefaultPassword?: boolean;
      };
      setAuthenticated(Boolean(data.authenticated));
      setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
    } catch {
      setAuthenticated(false);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const handleSaveContent = async (
    nextContent: PortfolioContent,
    successMessage: string
  ) => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextContent),
      });

      if (response.status === 401) {
        setAuthenticated(false);
        setStatusBanner({
          type: "error",
          text: "Sesi login telah berakhir. Silakan masuk kembali.",
        });
        return;
      }

      const data = (await response.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        storageMode?: StorageMode;
        warning?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.content) {
        setStatusBanner({
          type: "error",
          text: data.error || "Gagal menyimpan perubahan konten.",
        });
        return;
      }

      const nextMode = data.storageMode ?? "unconfigured";
      setContentAndBroadcast(data.content, nextMode);

      if (data.warning) {
        setStatusBanner({
          type: "info",
          text: `${successMessage} (${data.warning})`,
        });
      } else {
        setStatusBanner({
          type: "success",
          text: successMessage,
        });
      }
    } catch {
      setStatusBanner({
        type: "error",
        text: "Koneksi gagal saat menyimpan perubahan.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetContent = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/portfolio/reset", {
        method: "POST",
      });
      const data = (await response.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        storageMode?: StorageMode;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.content) {
        setStatusBanner({
          type: "error",
          text: data.error || "Gagal mereset konten.",
        });
        return;
      }

      setContentAndBroadcast(
        data.content,
        data.storageMode ?? "unconfigured"
      );
      setStatusBanner({
        type: "success",
        text: "Seluruh konten berhasil dikembalikan ke data bawaan.",
      });
    } catch {
      setStatusBanner({
        type: "error",
        text: "Gagal terhubung ke server saat mereset konten.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setStatusBanner(null);
  };

  if (authLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F1F5F9] text-sm font-medium text-[#475569]">
        Memeriksa sesi admin...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLoginForm
        usingDefaultPassword={usingDefaultPassword}
        onSuccess={() => {
          setAuthenticated(true);
          void refresh();
        }}
      />
    );
  }

  return (
    <AdminShell
      content={content}
      storageMode={storageMode}
      storageError={storageError}
      isSaving={isSaving}
      statusBanner={statusBanner}
      onDismissBanner={() => setStatusBanner(null)}
      onSaveContent={handleSaveContent}
      onResetContent={handleResetContent}
      onLogout={handleLogout}
    />
  );
}
