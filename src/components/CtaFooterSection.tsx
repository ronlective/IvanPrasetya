"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { trackPortfolioEvent } from "@/lib/analytics-client";

interface CtaFooterSectionProps {
  onOpenContact: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function FooterSocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Dribbble":
      return (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      );
    case "Instagram":
      return (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z" />
        </svg>
      );
  }
}

export default function CtaFooterSection({
  onOpenContact,
}: CtaFooterSectionProps) {
  const { content } = usePortfolioContent();
  const profile = content.profile;

  return (
    <footer id="kontak" className="bg-white pt-10">
      {/* Floating Blue CTA Banner with Scroll Reveal */}
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        <motion.div
          initial={{ y: 26, scale: 0.98, opacity: 0 }}
          whileInView={{ y: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="relative overflow-hidden rounded-[24px] bg-[#0041E8] px-7 py-10 sm:px-12 sm:py-12 lg:px-14 lg:py-14 text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rotate-12 rounded-[40px] bg-white/[0.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-28 -bottom-28 h-64 w-64 rotate-12 rounded-[40px] bg-white/[0.05]"
          />

          <div className="relative z-10 flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[560px]">
              <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.3] tracking-[-0.02em] text-white">
                Tertarik Berkolaborasi dengan Saya?
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#E8EEFF]">
                Terbuka untuk proyek UI/UX Design, Web Development berbasis
                Next.js, serta konsultasi Prompt Engineering &amp; alur kerja AI.
              </p>
            </div>

            <div className="shrink-0">
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                <Button
                  variant="inverse"
                  size="lg"
                  onClick={onOpenContact}
                  className="w-full sm:w-auto"
                >
                  Kirim Pesan
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Content */}
      <div className="mx-auto max-w-[1140px] px-5 pb-12 pt-16 sm:px-6 lg:pt-20 xl:px-0">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-[family-name:var(--font-lato)] text-[24px] font-black tracking-[-0.02em] text-[#383838] transition-colors hover:text-[#0041E8]"
            >
              {profile.brandName}
            </Link>
            <p className="mt-4 max-w-[320px] text-[15px] leading-[1.75] text-[#516371]">
              Portofolio pribadi {profile.fullName}. Spesialis UI/UX
              Designer, Web Developer (Next.js &amp; TypeScript), serta Prompt
              Engineer.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {profile.socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  onClick={() => {
                    void trackPortfolioEvent({
                      eventType: "social_click",
                      path: "/",
                      targetId: social.name.toLowerCase(),
                      targetLabel: social.name,
                    });
                  }}
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EBF3] bg-white text-[#202020] transition-colors hover:border-[#0041E8] hover:text-[#0041E8]"
                >
                  <FooterSocialIcon name={social.name} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[16px] font-bold text-[#202020]">Navigasi</h3>
            <ul className="mt-4 space-y-3 text-[15px] text-[#516371]">
              <li>
                <Link href="/" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#tentang" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Tentang Saya
                </Link>
              </li>
              <li>
                <Link href="/#keahlian" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Cara Kerja
                </Link>
              </li>
              <li>
                <Link href="/projects" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Semua Proyek
                </Link>
              </li>
              <li>
                <Link href="/admin" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Admin CMS
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[16px] font-bold text-[#202020]">Karya</h3>
            <ul className="mt-4 space-y-3 text-[15px] text-[#516371]">
              <li>
                <Link href="/projects" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Katalog Proyek
                </Link>
              </li>
              <li>
                <Link href="/#eksplorasi" className="inline-block py-0.5 hover:text-[#0041E8]">
                  Eksplorasi UI
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="cursor-pointer py-0.5 text-left hover:text-[#0041E8]"
                >
                  Diskusi Proyek
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[16px] font-bold text-[#202020]">Kontak</h3>
            <ul className="mt-4 space-y-3.5 text-[15px] text-[#516371]">
              <li className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="mt-1 shrink-0 text-[#202020]"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all hover:text-[#0041E8]"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="mt-1 shrink-0 text-[#202020]"
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
                <span>{profile.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="mt-1 shrink-0 text-[#202020]"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span>{profile.availabilityId}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EEF2F7] pt-6 text-[13.5px] text-[#516371] sm:flex-row sm:items-center">
          <p>Dibangun dengan Next.js, Tailwind CSS &amp; Framer Motion.</p>
          <p>&copy; 2026 {profile.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
