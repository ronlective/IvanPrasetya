"use client";

import * as React from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface About3Props {
  id?: string;
  title?: string;
  description?: string;
  mainImage?: {
    src: string;
    alt: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
  };
  breakout?: {
    src?: string;
    alt?: string;
    badge?: string;
    title?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
    onButtonClick?: () => void;
  };
  middleSlot?: React.ReactNode;
  achievementsTitle?: string;
  achievementsDescription?: string;
  achievements?: Array<{
    label: string;
    value: React.ReactNode;
  }>;
  className?: string;
}

export const About3 = ({
  id,
  title = "Tentang Saya",
  description = "UI/UX Designer, Web Developer, dan Prompt Engineer yang membangun produk digital yang jernih dan cepat.",
  mainImage = {
    src: "/images/explore-2.png",
    alt: "Workspace desain dan pengembangan web",
  },
  secondaryImage = {
    src: "/images/explore-3.png",
    alt: "Eksplorasi tipografi dan antarmuka UI",
  },
  breakout = {
    badge: "UI/UX · Web · Prompt AI",
    title: "Desain Presisi & Kode Siap Produksi",
    description:
      "Mengubah konsep di Figma menjadi aplikasi Next.js yang responsif sekaligus merancang alur kerja AI yang efektif.",
    buttonText: "Mulai Diskusi",
  },
  middleSlot,
  achievementsTitle = "Ringkasan dalam Angka",
  achievementsDescription = "Pencapaian karya, eksplorasi antarmuka, sertifikasi, dan pengalaman kolaborasi.",
  achievements = [],
  className,
}: About3Props = {}) => {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", className)}>
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        {/* Header Row: Title Left + Description Right (exact About3 layout) */}
        <div className="mb-12 grid gap-5 text-center md:grid-cols-2 md:items-end md:text-left">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-foreground sm:text-5xl">
            {title}
          </h2>
          <p className="text-[15.5px] leading-[1.75] text-muted-foreground">
            {description}
          </p>
        </div>

        {/* 3-Column Bento Grid: Main Visual (2 cols) + Breakout Card & Secondary Visual (1 col) */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted lg:col-span-2">
            <img
              src={mainImage.src}
              alt={mainImage.alt}
              className="size-full max-h-[540px] object-cover object-top"
            />
          </div>

          <div className="flex flex-col gap-6 md:flex-row lg:flex-col">
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-muted p-7 md:w-1/2 lg:w-auto">
              {breakout.src ? (
                <img
                  src={breakout.src}
                  alt={breakout.alt ?? "Icon"}
                  className="mr-auto h-11 w-auto"
                />
              ) : (
                <span className="mr-auto inline-flex items-center rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-primary">
                  {breakout.badge ?? "Spesialisasi"}
                </span>
              )}
              <div>
                <p className="mb-2 text-lg font-bold text-foreground">
                  {breakout.title}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {breakout.description}
                </p>
              </div>
              {breakout.onButtonClick ? (
                <button
                  type="button"
                  onClick={breakout.onButtonClick}
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "mr-auto"
                  )}
                >
                  {breakout.buttonText}
                </button>
              ) : breakout.buttonUrl ? (
                <a
                  href={breakout.buttonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "mr-auto"
                  )}
                >
                  {breakout.buttonText}
                </a>
              ) : null}
            </div>

            <div className="grow basis-0 overflow-hidden rounded-2xl border border-border bg-muted md:w-1/2 lg:min-h-[210px] lg:w-auto">
              <img
                src={secondaryImage.src}
                alt={secondaryImage.alt}
                className="size-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Middle Interactive Slot (LogoCloudSwap Skill Apps / Photo Certificates / Intern / Organizations) */}
        {middleSlot && <div className="py-16 sm:py-20">{middleSlot}</div>}

        {/* Bottom Achievements Banner (exact About3 muted card + subtle grid mask, royal blue values) */}
        {achievements.length > 0 && (
          <div className="relative overflow-hidden rounded-2xl border border-border bg-muted p-8 sm:p-12 md:p-14">
            <div className="relative z-10 flex flex-col gap-3 text-center md:text-left">
              <h3 className="text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
                {achievementsTitle}
              </h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {achievementsDescription}
              </p>
            </div>
            <div className="relative z-10 mt-10 grid grid-cols-2 gap-8 text-center sm:grid-cols-4 md:text-left">
              {achievements.map((item, idx) => (
                <div className="flex flex-col gap-2" key={item.label + idx}>
                  <span className="font-[family-name:var(--font-jakarta)] text-4xl font-extrabold tracking-[-0.02em] text-primary md:text-5xl">
                    {item.value}
                  </span>
                  <p className="text-sm font-medium text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 right-1 z-0 hidden h-full w-full bg-[linear-gradient(to_right,#0041e8_1px,transparent_1px),linear-gradient(to_bottom,#0041e8_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.07] [mask-image:linear-gradient(to_bottom_right,#000,transparent,transparent)] md:block"
            />
          </div>
        )}
      </div>
    </section>
  );
};
