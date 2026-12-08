"use client";

import { useId, useRef, useState, type ChangeEvent } from "react";
import {
  FileImageIcon,
  TrashBinIcon,
  UploadIcon,
} from "@/components/tailadmin/icons";
import { TaButton } from "@/components/tailadmin/ui/button";
import { TaInput, TaLabel } from "@/components/tailadmin/ui/form-controls";
import { cn } from "@/lib/utils";

const PRESET_IMAGES = [
  { label: "Potret Hero", url: "/images/hero-portrait.png" },
  { label: "Eksplorasi 1", url: "/images/explore-1.png" },
  { label: "Eksplorasi 2", url: "/images/explore-2.png" },
  { label: "Eksplorasi 3", url: "/images/explore-3.png" },
  { label: "Eksplorasi 4", url: "/images/explore-4.png" },
];

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  placeholder?: string;
  helperText?: string;
}

export default function ImageUploadField({
  label,
  value,
  onChange,
  placeholder = "/images/explore-1.png atau https://...",
  helperText,
}: ImageUploadFieldProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadNote, setUploadNote] = useState("");

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError("");
    setUploadNote("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
        warning?: string;
      };

      if (!response.ok || !data.ok || !data.url) {
        setUploadError(data.error || "Gagal mengunggah gambar.");
        return;
      }

      onChange(data.url);
      setUploadNote(
        data.warning || "Gambar berhasil diunggah ke Supabase Storage."
      );
    } catch {
      setUploadError("Terjadi gangguan saat mengunggah gambar.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <TaLabel htmlFor={inputId}>{label}</TaLabel>

      <div className="flex flex-col gap-2 sm:flex-row">
        <TaInput
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1"
        />

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="sr-only"
            aria-label={`Unggah file untuk ${label}`}
          />
          <TaButton
            type="button"
            variant="outline"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadIcon className="size-4" aria-hidden="true" />
            <span>{uploading ? "Mengunggah..." : "Upload File"}</span>
          </TaButton>

          {value && (
            <TaButton
              type="button"
              variant="outline"
              size="icon"
              onClick={() => {
                onChange("");
                setUploadError("");
                setUploadNote("");
              }}
              aria-label={`Hapus gambar ${label}`}
              className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              <TrashBinIcon className="size-4" aria-hidden="true" />
            </TaButton>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Aset cepat:
        </span>
        {PRESET_IMAGES.map((preset) => (
          <button
            key={preset.url}
            type="button"
            onClick={() => {
              onChange(preset.url);
              setUploadError("");
              setUploadNote("");
            }}
            className={cn(
              "min-h-[32px] cursor-pointer rounded-lg border px-2.5 text-xs font-medium transition-colors",
              value === preset.url
                ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"
                : "border-gray-200 bg-gray-50 text-gray-600 hover:border-brand-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {helperText && (
        <p className="text-xs text-gray-500 dark:text-gray-400">{helperText}</p>
      )}

      {uploadError && (
        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {uploadError}
        </p>
      )}

      {uploadNote && !uploadError && (
        <p
          role="status"
          className="text-xs font-medium text-green-600 dark:text-green-400"
        >
          {uploadNote}
        </p>
      )}

      <div className="flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950">
        {value ? (
          <img
            src={value}
            alt={`Pratinjau ${label}`}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5 text-xs text-gray-400">
            <FileImageIcon className="size-6" aria-hidden="true" />
            <span>Belum ada gambar dipilih</span>
          </div>
        )}
      </div>
    </div>
  );
}
