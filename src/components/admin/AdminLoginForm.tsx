"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ChevronLeftIcon,
  EyeCloseIcon,
  EyeIcon,
  MoonIcon,
  SunIcon,
} from "@/components/tailadmin/icons";
import { TaButton } from "@/components/tailadmin/ui/button";
import { TaInput, TaLabel } from "@/components/tailadmin/ui/form-controls";

interface AdminLoginFormProps {
  usingDefaultPassword: boolean;
  onSuccess: () => void;
}

const ADMIN_THEME_KEY = "ivan_admin_theme";

export default function AdminLoginForm({
  usingDefaultPassword,
  onSuccess,
}: AdminLoginFormProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(ADMIN_THEME_KEY) === "dark") {
        setDarkMode(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(ADMIN_THEME_KEY, darkMode ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
    return () => {
      root.classList.remove("dark");
    };
  }, [darkMode]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMsg("Masukkan password admin terlebih dahulu.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || "Password admin tidak sesuai.");
        return;
      }

      onSuccess();
    } catch {
      setErrorMsg("Tidak dapat menghubungi server autentikasi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative z-1 bg-white p-6 sm:p-0 dark:bg-gray-900">
      <div className="relative flex min-h-dvh w-full flex-col justify-center sm:p-0 lg:flex-row dark:bg-gray-900">
        {/* Left Form Column (TailAdmin Auth Layout) */}
        <div className="flex w-full flex-1 flex-col lg:w-1/2">
          <div className="mx-auto mb-5 w-full max-w-md sm:pt-10">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            >
              <ChevronLeftIcon className="size-5" aria-hidden="true" />
              <span>Kembali ke Portofolio</span>
            </Link>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
            <div>
              <div className="mb-5 sm:mb-8">
                <h1 className="mb-2 text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">
                  Sign In
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Masukkan password admin untuk mengelola konten portofolio Ivan
                  Prasetya.
                </p>
              </div>

              {usingDefaultPassword && (
                <div className="mb-5 rounded-xl border border-brand-200 bg-brand-50 p-4 text-xs leading-relaxed text-brand-800 dark:border-brand-500/30 dark:bg-brand-500/12 dark:text-brand-200">
                  <p className="font-semibold">Mode Password Bawaan Aktif</p>
                  <p className="mt-1">
                    Password default lokal:{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-gray-900 dark:bg-gray-900 dark:text-white">
                      ivan-admin-2026
                    </code>
                    . Atur{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-gray-900 dark:bg-gray-900 dark:text-white">
                      ADMIN_PASSWORD
                    </code>{" "}
                    di <code className="font-mono">.env.local</code> untuk
                    produksi.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <TaLabel htmlFor="admin-password">
                    Password Admin <span className="text-red-500">*</span>
                  </TaLabel>
                  <div className="relative">
                    <TaInput
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan password admin"
                      className="pe-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? "Sembunyikan password"
                          : "Tampilkan password"
                      }
                      className="absolute inset-e-2 top-1/2 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200"
                    >
                      {showPassword ? (
                        <EyeIcon className="size-5" aria-hidden="true" />
                      ) : (
                        <EyeCloseIcon className="size-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <TaButton
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? "Memverifikasi..." : "Masuk ke Dashboard"}
                  </TaButton>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Brand Showcase Column (Official TailAdmin GridShape + Auth Logo) */}
        <div className="relative hidden min-h-dvh w-full items-center justify-center overflow-hidden bg-brand-950 lg:grid lg:w-1/2 dark:bg-white/5">
          <div className="relative z-1 flex h-full w-full items-center justify-center p-10">
            <div className="pointer-events-none absolute top-0 right-1 -z-1 w-full max-w-[250px] xl:max-w-[450px]">
              <img
                src="/images/tailadmin/grid-01.svg"
                alt=""
                width={540}
                height={254}
                className="h-auto w-full opacity-80"
              />
            </div>
            <div className="pointer-events-none absolute inset-s-0 bottom-0 -z-1 w-full max-w-[250px] rotate-180 xl:max-w-[450px]">
              <img
                src="/images/tailadmin/grid-01.svg"
                alt=""
                width={540}
                height={254}
                className="h-auto w-full opacity-80"
              />
            </div>

            <div className="flex max-w-xs flex-col items-center text-center">
              <Link href="/" className="mb-4 block">
                <img
                  width={231}
                  height={48}
                  src="/images/tailadmin/auth-logo.svg"
                  alt="TailAdmin Logo"
                />
              </Link>
              <p className="text-sm leading-relaxed text-gray-300 dark:text-white/70">
                Ivan Prasetya Portfolio Content Management System
              </p>
            </div>
          </div>
        </div>

        {/* Floating Circular TailAdmin Theme Toggler */}
        <div className="fixed inset-e-6 bottom-6 z-50">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={
              darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            className="inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-brand-500 text-white shadow-theme-lg transition-colors hover:bg-brand-600"
          >
            {darkMode ? (
              <SunIcon className="size-6" aria-hidden="true" />
            ) : (
              <MoonIcon className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
