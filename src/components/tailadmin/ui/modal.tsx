"use client";

import { useEffect, useId, type ReactNode } from "react";
import { XIcon } from "@/components/tailadmin/icons";
import { cn } from "@/lib/utils";

interface TaModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export default function TaModal({
  open,
  onClose,
  title,
  description,
  maxWidthClass = "max-w-[700px]",
  children,
}: TaModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/50 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={cn(
          "relative max-h-[92dvh] w-full overflow-y-auto rounded-3xl border border-gray-200 bg-white p-5 shadow-theme-xl sm:p-8 dark:border-gray-800 dark:bg-gray-900",
          maxWidthClass
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="pe-8">
            <h3
              id={titleId}
              className="text-xl font-semibold text-gray-800 dark:text-white/90"
            >
              {title}
            </h3>
            {description && (
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${title}`}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <XIcon className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
