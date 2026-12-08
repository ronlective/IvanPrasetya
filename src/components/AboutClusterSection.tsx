"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import LogoCloudSwap from "@/components/ui/logo-clouds";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { type CertificateItem } from "@/data/portfolio";
import { trackPortfolioEvent } from "@/lib/analytics-client";

interface AboutClusterSectionProps {
  onOpenContact: () => void;
}

type RoleFocus = "uiux" | "webdev" | "prompt";
type AboutTab = "skills" | "certificates" | "intern" | "organizations";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const ROLE_DETAILS: Record<
  RoleFocus,
  {
    label: string;
    headline: string;
    detail: string;
    points: string[];
  }
> = {
  uiux: {
    label: "UI/UX Designer",
    headline: "Merancang antarmuka yang jernih dari wireframe hingga sistem desain.",
    detail:
      "Fokus pada struktur informasi yang mudah dipindai, komponen Auto Layout yang konsisten di Figma, dan uji keterbacaan di layar mobile maupun desktop.",
    points: [
      "Design System & Token Warna Figma",
      "Wireframing & Prototipe Interaktif",
      "Aksesibilitas Kontras & Tata Letak Responsif",
    ],
  },
  webdev: {
    label: "Web Developer",
    headline: "Menerjemahkan desain Figma menjadi aplikasi Next.js yang cepat.",
    detail:
      "Membangun website dan aplikasi web dengan Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, serta integrasi database PostgreSQL/Supabase.",
    points: [
      "Next.js App Router + TypeScript",
      "Komponen Konsisten dengan shadcn/ui",
      "Animasi Interaktif & Optimasi Performa",
    ],
  },
  prompt: {
    label: "Prompt Engineer",
    headline: "Meramu prompt terstruktur untuk mempercepat alur kerja produk & AI.",
    detail:
      "Menyusun system prompt, format output terstruktur, dan evaluasi respons LLM agar tim maupun produk dapat memanfaatkan AI secara konsisten dan terukur.",
    points: [
      "System Prompt & Few-Shot Architecture",
      "Structured Output & AI Workflow",
      "Evaluasi Kualitas & Iterasi Prompt",
    ],
  },
};

const ABOUT_TABS: { id: AboutTab; label: string }[] = [
  { id: "skills", label: "Skill App" },
  { id: "certificates", label: "Sertifikat" },
  { id: "intern", label: "Magang / Intern" },
  { id: "organizations", label: "Organisasi" },
];

export default function AboutClusterSection({
  onOpenContact,
}: AboutClusterSectionProps) {
  const { content } = usePortfolioContent();
  const profile = content.profile;
  const certificates = content.certificates;
  const internships = content.internships;
  const organizations = content.organizations;

  const [activeRole, setActiveRole] = useState<RoleFocus>("uiux");
  const [activeTab, setActiveTab] = useState<AboutTab>("skills");
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewCert]);

  const currentRole = ROLE_DETAILS[activeRole];

  return (
    <section
      id="tentang"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        {/* Text-Only Interactive Editorial About Statement */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="border-b border-border pb-12 sm:pb-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] font-semibold text-primary">
              Tentang Saya
            </p>
            <span className="text-[13px] text-muted-foreground">
              Klik atau arahkan kursor pada peran di bawah untuk detail
            </span>
          </div>

          <h2
            id="about-heading"
            className="mt-5 max-w-[980px] text-[clamp(1.6rem,1.1rem+2vw,2.75rem)] font-bold leading-[1.35] tracking-[-0.025em] text-foreground"
          >
            Saya {profile.fullName} dari {profile.location}, seorang{" "}
            <button
              type="button"
              onMouseEnter={() => setActiveRole("uiux")}
              onClick={() => setActiveRole("uiux")}
              aria-pressed={activeRole === "uiux"}
              className={`inline cursor-pointer rounded-md px-1.5 transition-colors ${
                activeRole === "uiux"
                  ? "bg-accent text-primary underline decoration-primary decoration-2 underline-offset-4"
                  : "text-foreground/75 underline decoration-border decoration-2 underline-offset-4 hover:text-primary"
              }`}
            >
              UI/UX Designer
            </button>
            ,{" "}
            <button
              type="button"
              onMouseEnter={() => setActiveRole("webdev")}
              onClick={() => setActiveRole("webdev")}
              aria-pressed={activeRole === "webdev"}
              className={`inline cursor-pointer rounded-md px-1.5 transition-colors ${
                activeRole === "webdev"
                  ? "bg-accent text-primary underline decoration-primary decoration-2 underline-offset-4"
                  : "text-foreground/75 underline decoration-border decoration-2 underline-offset-4 hover:text-primary"
              }`}
            >
              Web Developer
            </button>
            , dan{" "}
            <button
              type="button"
              onMouseEnter={() => setActiveRole("prompt")}
              onClick={() => setActiveRole("prompt")}
              aria-pressed={activeRole === "prompt"}
              className={`inline cursor-pointer rounded-md px-1.5 transition-colors ${
                activeRole === "prompt"
                  ? "bg-accent text-primary underline decoration-primary decoration-2 underline-offset-4"
                  : "text-foreground/75 underline decoration-border decoration-2 underline-offset-4 hover:text-primary"
              }`}
            >
              Prompt Engineer
            </button>{" "}
            yang fokus membangun produk digital yang jernih, cepat, dan mudah
            dipakai.
          </h2>

          {/* Animated Interactive Role Detail Strip */}
          <div className="mt-8 rounded-2xl border border-border bg-muted/70 p-6 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <Badge className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                    {currentRole.label}
                  </Badge>
                  <h3 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">
                    {currentRole.headline}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">
                    {currentRole.detail}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-5 lg:col-span-5 lg:border-l lg:border-border lg:pl-7">
                  <ul className="space-y-2 text-[14px] font-medium text-foreground">
                    {currentRole.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <Button size="default" onClick={onOpenContact}>
                      <span>Diskusi {currentRole.label}</span>
                      <span aria-hidden="true">&#8599;</span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Interactive Switcher: Skill App (LogoCloudSwap), Sertifikat Foto, Magang/Intern, Organisasi */}
        <div className="pt-12 sm:pt-14">
          <div
            role="tablist"
            aria-label="Pilih kategori profil"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {ABOUT_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <Button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  variant={isActive ? "default" : "subtle"}
                  size="default"
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </Button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === "skills" && (
                <motion.div
                  key="about-skills"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <LogoCloudSwap
                    title="Skill App & Tech Stack"
                    subtitle="Tools desain, pengembangan web, dan rekayasa prompt AI yang saya gunakan."
                    interval={3600}
                    stagger={0.1}
                  />
                </motion.div>
              )}

              {activeTab === "certificates" && (
                <motion.div
                  key="about-certificates"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <div className="mb-6 text-center">
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      Sertifikat &amp; Pelatihan
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Klik kartu sertifikat untuk memperbesar pratinjau.
                    </p>
                  </div>

                  {certificates.length === 0 ? (
                    <div className="rounded-2xl border border-border bg-muted/40 p-8 text-center text-sm text-muted-foreground">
                      Belum ada sertifikat yang ditampilkan.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                      {certificates.map((cert) => (
                      <Card
                        key={cert.id}
                        className="group overflow-hidden rounded-2xl border-border bg-card py-0 transition-all hover:border-primary hover:shadow-[0_14px_32px_rgba(15,23,42,0.07)]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewCert(cert);
                            void trackPortfolioEvent({
                              eventType: "certificate_open",
                              path: "/",
                              targetId: cert.id,
                              targetLabel: cert.title,
                            });
                          }}
                          className="block w-full cursor-pointer text-left"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                            {cert.image ? (
                              <img
                                src={cert.image}
                                alt={`Foto sertifikat ${cert.title}`}
                                loading="lazy"
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-xs font-medium text-muted-foreground">
                                Slot Foto Sertifikat
                              </div>
                            )}
                            <span className="absolute right-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-foreground shadow-sm">
                              {cert.year}
                            </span>
                          </div>
                          <CardHeader className="p-4 pb-2">
                            <Badge
                              variant="secondary"
                              className="w-fit rounded-md bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-primary"
                            >
                              {cert.category}
                            </Badge>
                            <CardTitle className="mt-2 line-clamp-2 text-[15px] font-bold leading-snug text-foreground">
                              {cert.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="px-4 pb-4 pt-0">
                            <CardDescription className="text-[13px] text-muted-foreground">
                              {cert.issuer}
                            </CardDescription>
                          </CardContent>
                        </button>
                      </Card>
                    ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "intern" && (
                <motion.div
                  key="about-intern"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <div className="mb-6 text-center">
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      Pengalaman Magang &amp; Kolaborasi
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Riwayat magang dan proyek bersama tim produk maupun
                      instansi.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {internships.map((item) => (
                      <Card
                        key={item.id}
                        className="rounded-2xl border-border bg-card p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                            {item.period}
                          </Badge>
                          <span className="text-xs font-medium text-muted-foreground">
                            {item.location}
                          </span>
                        </div>
                        <h4 className="mt-3 text-lg font-bold text-foreground">
                          {item.role}
                        </h4>
                        <p className="mt-0.5 text-sm font-semibold text-primary">
                          {item.company}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {item.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-sm text-foreground">
                          {item.highlights.map((hl) => (
                            <li key={hl} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "organizations" && (
                <motion.div
                  key="about-organizations"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <div className="mb-6 text-center">
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      Organisasi &amp; Komunitas
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Peran aktif dalam komunitas teknologi, desain, dan media
                      kreatif.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {organizations.map((org) => (
                      <Card
                        key={org.id}
                        className="rounded-2xl border-border bg-card p-6"
                      >
                        <Badge className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                          {org.period}
                        </Badge>
                        <h4 className="mt-3 text-lg font-bold text-foreground">
                          {org.name}
                        </h4>
                        <p className="mt-0.5 text-sm font-semibold text-primary">
                          {org.role}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {org.summary}
                        </p>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Modal for Certificate Photos */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPreviewCert(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="max-h-[90dvh] w-full max-w-[780px] overflow-y-auto rounded-[24px] bg-white p-5 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] font-semibold text-primary">
                    {previewCert.category} &middot; {previewCert.year}
                  </p>
                  <h3
                    id="cert-lightbox-title"
                    className="mt-1 text-[22px] sm:text-[26px] font-bold text-foreground"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Penerbit: {previewCert.issuer}
                  </p>
                </div>
                <Button
                  variant="subtle"
                  size="icon"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Tutup pratinjau sertifikat"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M5 5l10 10M15 5L5 15" />
                  </svg>
                </Button>
              </div>

              {previewCert.image && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-muted">
                  <img
                    src={previewCert.image}
                    alt={`Foto sertifikat ${previewCert.title}`}
                    className="max-h-[60dvh] w-full object-contain"
                  />
                </div>
              )}

              {previewCert.credentialUrl && (
                <div className="mt-5 flex justify-end">
                  <a
                    href={previewCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#0035BF]"
                  >
                    <span>Lihat Kredensial Resmi</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
