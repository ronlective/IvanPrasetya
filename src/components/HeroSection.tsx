"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { usePortfolioContent } from "@/components/PortfolioContentProvider";
import { TECH_STACK_STRIP } from "@/data/portfolio";
import { trackPortfolioEvent } from "@/lib/analytics-client";

interface HeroSectionProps {
  onOpenContact: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function SocialPillIcon({ name }: { name: string }) {
  switch (name) {
    case "Dribbble":
      return (
        <svg
          aria-hidden="true"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          aria-hidden="true"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          aria-hidden="true"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z" />
        </svg>
      );
  }
}

function TechBadgeLogo({ techKey, name }: { techKey: string; name: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-[#383838]">
      {techKey === "nextjs" && (
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111827] text-[12px] font-bold text-white">
          N
        </span>
      )}
      {techKey === "figma" && (
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none">
          <rect x="7" y="3" width="5" height="6" rx="2.5" fill="#F24E1E" />
          <rect x="12" y="3" width="5" height="6" rx="2.5" fill="#FF7262" />
          <rect x="7" y="9" width="5" height="6" rx="2.5" fill="#A259FF" />
          <circle cx="14.5" cy="12" r="2.5" fill="#1ABCFE" />
          <path
            d="M7 17.5A2.5 2.5 0 0 1 9.5 15H12v2.5a2.5 2.5 0 0 1-5 0Z"
            fill="#0ACF83"
          />
        </svg>
      )}
      {techKey === "typescript" && (
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0041E8] text-[11px] font-extrabold text-white">
          TS
        </span>
      )}
      {techKey === "tailwind" && (
        <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="#0EA5E9">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
        </svg>
      )}
      {techKey === "postgres" && (
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#336791] text-[11px] font-extrabold text-white">
          PG
        </span>
      )}
      <span className="text-[15px] sm:text-[17px] font-semibold tracking-[-0.01em] text-[#383838]">
        {name}
      </span>
    </div>
  );
}

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  const { content } = usePortfolioContent();
  const profile = content.profile;
  const portraitSrc = profile.portraitUrl || "/images/hero-portrait.png";
  const [spotlight, setSpotlight] = useState({ x: 50, y: 24 });
  const [isHoveringPortrait, setIsHoveringPortrait] = useState(false);
  const heroStageRef = useRef<HTMLDivElement | null>(null);

  // Layered depth parallax as user scrolls past the Hero
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ["start start", "end start"],
  });
  const titleParallaxY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({
      x: Math.max(15, Math.min(85, x)),
      y: Math.max(15, Math.min(85, y)),
    });
  };

  const maskGradient = `radial-gradient(circle 145px at ${spotlight.x}% ${spotlight.y}%, black 40%, transparent 100%)`;

  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* Full-Screen Layered First Fold on Desktop */}
      <div
        ref={heroStageRef}
        className="relative mx-auto flex w-full max-w-[1140px] flex-col justify-end px-5 pt-6 sm:px-6 sm:pt-8 lg:h-[calc(100dvh-92px)] lg:min-h-[600px] lg:max-h-[840px] lg:pt-0 xl:px-0"
      >
        {/* Layer 1 (z-0): Giant Split Display Name BEHIND the portrait with scroll parallax */}
        <motion.h1
          id="hero-display-name"
          aria-label={`${profile.firstName} ${profile.lastName}`}
          style={{ y: titleParallaxY, opacity: titleOpacity }}
          className="relative z-0 select-none text-center text-[clamp(3.1rem,1.4rem+8.4vw,8.8rem)] font-extrabold leading-[0.94] tracking-[-0.02em] uppercase lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-[11%] xl:top-[13%]"
        >
          <motion.span
            initial={{ x: -28, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="hero-name-stroke mr-[0.16em] inline-block"
          >
            {profile.firstName}
          </motion.span>
          <motion.span
            initial={{ x: 28, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
            className="hero-name-solid inline-block"
          >
            {profile.lastName}
          </motion.span>
        </motion.h1>

        {/* Layer 2 (z-10): Dead-center large Portrait overlapping IN FRONT OF IVAN PRASETYA */}
        <motion.div
          id="hero-portrait-stage"
          style={{ y: portraitParallaxY }}
          initial={{ y: 42, scale: 0.96, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: EASE_EDITORIAL }}
          className="relative z-10 -mt-5 flex justify-center sm:-mt-8 lg:pointer-events-auto lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[80%] lg:-translate-x-1/2"
        >
          <div
            onMouseEnter={() => setIsHoveringPortrait(true)}
            onMouseMove={handlePointerMove}
            onMouseLeave={() => setIsHoveringPortrait(false)}
            className="relative aspect-square h-[390px] sm:h-[470px] lg:h-full w-auto max-w-[92vw]"
          >
            {/* Single clean grayscale base portrait (clean DOM for extensions & fast decode) */}
            <img
              src={portraitSrc}
              alt={`Potret ${profile.fullName}`}
              width={1024}
              height={1024}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-contain object-bottom grayscale contrast-[1.04] select-none"
            />
            {/* Mount natural-color spotlight layer ONLY while hovering portrait */}
            {isHoveringPortrait && (
              <img
                src={portraitSrc}
                alt=""
                aria-hidden="true"
                width={1024}
                height={1024}
                style={{
                  WebkitMaskImage: maskGradient,
                  maskImage: maskGradient,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom select-none"
              />
            )}
            {/* Smooth bottom feathering into white */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 bottom-0 h-14 sm:h-16 bg-gradient-to-t from-white via-white/75 to-transparent"
            />
          </div>
        </motion.div>

        {/* Layer 3 (z-20): Left Role/CTA (elevated) & Right Stacked Social Pills */}
        <div className="relative z-20 mt-6 flex flex-col justify-between gap-8 pb-10 lg:pointer-events-none lg:mt-0 lg:flex-row lg:items-end lg:pb-12 xl:pb-14">
          {/* Bottom-Left Column lifted slightly higher to balance beside portrait */}
          <motion.div
            id="hero-role-block"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE_EDITORIAL }}
            className="lg:pointer-events-auto lg:max-w-[325px] lg:pb-14 xl:pb-18"
          >
            <h2 className="text-[22px] sm:text-[25px] xl:text-[27px] font-bold leading-[1.24] tracking-[-0.02em] text-[#222222]">
              {profile.roleTitle}
            </h2>
            <p className="mt-3 max-w-[285px] text-[15px] leading-[1.68] text-[#516371]">
              {profile.heroSummary}
            </p>
            <div className="mt-6">
              <motion.div
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="inline-block"
              >
                <Button size="lg" onClick={onOpenContact} className="px-7">
                  <span>Mulai Kolaborasi</span>
                  <span aria-hidden="true">&#8599;</span>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom-Right Column: Vertical Stack of 4 White Social Pills */}
          <div id="hero-social-stack" className="lg:pointer-events-auto">
            <div className="flex flex-wrap gap-2.5 lg:flex-col lg:items-end lg:gap-3">
              {profile.socials.map((social, idx) => (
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
                  initial={{ x: 22, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + idx * 0.07,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ x: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-h-[44px] min-w-[138px] items-center justify-center lg:justify-start gap-2.5 rounded-full border border-[#E6ECF5] bg-white px-5 py-2 text-[14px] font-medium text-[#222222] shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition-colors hover:border-[#0041E8] hover:text-[#0041E8]"
                >
                  <SocialPillIcon name={social.name} />
                  <span>{social.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Transition Band into Figma Content: Concentric Arc + Tech Stack Strip */}
      <div className="relative overflow-hidden bg-gradient-to-b from-white via-[#F9FBFE] to-white py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2"
        >
          <div className="flex h-[760px] w-[760px] sm:h-[1040px] sm:w-[1040px] lg:h-[1160px] lg:w-[1160px] items-center justify-center rounded-full border border-[#EDF2F8] bg-white/70">
            <div className="h-[708px] w-[708px] sm:h-[984px] sm:w-[984px] lg:h-[1104px] lg:w-[1104px] rounded-full bg-gradient-to-b from-[#F7FAFE] via-[#FCFDFF] to-white" />
          </div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-6 text-center xl:px-0"
        >
          <p className="text-[14px] sm:text-[15px] font-medium text-[#516371]">
            Teknologi &amp; Tools Utama
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-9 gap-y-5 sm:gap-x-12">
            {TECH_STACK_STRIP.map((tech, idx) => (
              <motion.div
                key={tech.key}
                initial={{ y: 14, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -2 }}
              >
                <TechBadgeLogo techKey={tech.key} name={tech.name} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
