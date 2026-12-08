"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Button } from "@/components/ui/button";
import { LOGOS } from "@/components/ui/logo-clouds-utils/logos";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";

interface IntroBentoSectionProps {
  onOpenContact: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function IntroBentoSection({
  onOpenContact,
}: IntroBentoSectionProps) {
  const { content } = usePortfolioContent();
  const profile = content.profile;
  const stats = [
    { id: "projects", value: content.projects.length, suffix: "+", label: "Complete Project" },
    { id: "explorations", value: content.explorations.length, suffix: "+", label: "UI Exploration" },
    { id: "certificates", value: content.certificates.length, suffix: "+", label: "Sertifikat" },
    { id: "skills", value: LOGOS.length, suffix: "+", label: "Skill App & Tools" },
  ];

  return (
    <section
      aria-labelledby="intro-profile-heading"
      className="bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 xl:px-0">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Blue Card: Figma Frame 1597883389 (#0041E8, r=24) */}
          <motion.div
            initial={{ x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            whileHover={{ y: -4 }}
            className="group relative flex min-h-[296px] lg:h-[308px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#0041E8] p-7 sm:p-8 text-white lg:col-span-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-14 -bottom-24 h-64 w-72 rounded-full bg-[#2461F2]/60 transition-transform duration-500 group-hover:scale-105"
            />

            {/* White-outlined sticker portrait cutout nudged cleanly right of heading */}
            <img
              src={profile.portraitUrl || "/images/hero-portrait.png"}
              alt={`Potret ${profile.fullName}`}
              width={1024}
              height={1024}
              loading="eager"
              decoding="sync"
              className="sticker-cutout pointer-events-none absolute -right-10 bottom-0 h-[252px] w-[252px] object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03] select-none"
            />

            <div className="relative z-10 max-w-[180px]">
              <p className="text-[14px] font-normal text-[#E4ECFF]">
                Let&apos;s Development
              </p>
              <h2 className="mt-2.5 text-[34px] sm:text-[36px] font-black leading-[1.14] tracking-[-0.02em] text-white">
                Work
                <br />
                With Me
              </h2>
            </div>

            <p className="relative z-10 mt-6 max-w-[162px] text-[14px] leading-[1.6] text-[#E8EEFF]">
              Bersama membangun produk web Anda.
            </p>
          </motion.div>

          {/* Right Light Grey Card: Consolidated Profil & Ringkasan Angka */}
          <motion.div
            initial={{ x: 24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            className="flex min-h-[296px] lg:h-[308px] flex-col justify-between gap-7 rounded-[24px] bg-[#F8F8F8] p-7 sm:p-9 lg:col-span-8 md:flex-row md:items-center lg:gap-8 lg:px-10"
          >
            <div className="min-w-0 md:max-w-[215px]">
              <h2
                id="intro-profile-heading"
                className="text-[30px] sm:text-[34px] font-bold leading-[1.18] tracking-[-0.02em] text-[#2D2D2D]"
              >
                Profil &amp;
                <br />
                Pencapaian
              </h2>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#516371]">
                Spesialis UI/UX Design, Web Development Next.js, dan Prompt
                Engineering.
              </p>
            </div>

            {/* Consolidated 2x2 Royal-Blue Animated Counting Stats */}
            <div className="grid shrink-0 grid-cols-2 gap-x-8 gap-y-5 sm:gap-x-10">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.07,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <p className="font-[family-name:var(--font-jakarta)] text-[32px] sm:text-[36px] font-black leading-none tracking-[-0.02em] text-[#0041E8]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={1.2 + idx * 0.2}
                    />
                  </p>
                  <p className="mt-1.5 text-[13px] font-medium text-[#516371]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Right Pill CTA */}
            <div className="shrink-0">
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                <Button
                  size="lg"
                  onClick={onOpenContact}
                  className="w-full md:w-auto"
                >
                  Let&apos;s work
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
