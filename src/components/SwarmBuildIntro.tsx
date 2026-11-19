"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

interface MeasuredLayer {
  id: string;
  selector: string;
  label: string;
  agentName: string;
  agentColor: string;
  action: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

const LAYER_TARGETS = [
  {
    id: "navbar",
    selector: "header",
    label: "Navbar / Header",
    agentName: "Layout",
    agentColor: "#0284C7",
    action: "Aligning nav",
  },
  {
    id: "display-name",
    selector: "#hero-display-name",
    label: "Hero / Typography",
    agentName: "Type",
    agentColor: "#0041E8",
    action: "Setting stroke",
  },
  {
    id: "portrait",
    selector: "#hero-portrait-stage",
    label: "Hero / Portrait",
    agentName: "Visual",
    agentColor: "#16A34A",
    action: "Placing cutout",
  },
  {
    id: "role",
    selector: "#hero-role-block",
    label: "Hero / Role & CTA",
    agentName: "UI Agent",
    agentColor: "#EA580C",
    action: "Wiring CTA",
  },
  {
    id: "socials",
    selector: "#hero-social-stack",
    label: "Hero / Social Pills",
    agentName: "Motion",
    agentColor: "#7C3AED",
    action: "Staggering links",
  },
] as const;

const HELPER_CURSORS = [
  { id: "prompt", name: "Prompt AI", color: "#DB2777" },
  { id: "tokens", name: "Tokens", color: "#0D9488" },
  { id: "shadcn", name: "shadcn/ui", color: "#2563EB" },
] as const;

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]"
    >
      <path
        d="M3 2.5L16.5 9.2L10.2 11.1L7.8 17.5L3 2.5Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SwarmBuildIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [layers, setLayers] = useState<MeasuredLayer[]>([]);
  const [builtStep, setBuiltStep] = useState(0);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [hasFinishedOnce, setHasFinishedOnce] = useState(false);

  const measureRealDomLayers = useCallback((): MeasuredLayer[] => {
    const measured: MeasuredLayer[] = [];
    for (const target of LAYER_TARGETS) {
      const el = document.querySelector(target.selector);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) continue;
      measured.push({
        ...target,
        left: Math.round(rect.left),
        top: Math.round(rect.top),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      });
    }
    return measured;
  }, []);

  const startSequence = useCallback(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    // Wait one frame so layout rects are exact at y=0
    requestAnimationFrame(() => {
      const measured = measureRealDomLayers();
      if (measured.length === 0) return;
      setLayers(measured);
      setBuiltStep(0);
      setActive(true);
    });
  }, [measureRealDomLayers]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const t = setTimeout(() => startSequence(), 80);
    return () => clearTimeout(t);
  }, [prefersReducedMotion, startSequence]);

  useEffect(() => {
    if (!active || layers.length === 0) return;

    const stepMs = speed === 2 ? 260 : 480;
    const timer = setInterval(() => {
      setBuiltStep((prev) => {
        if (prev >= layers.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(false);
        setHasFinishedOnce(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, layers.length, speed]);

  // Smoothly conclude once all layers are assembled
  useEffect(() => {
    if (!active || layers.length === 0) return;
    if (builtStep >= layers.length) {
      const doneTimer = setTimeout(
        () => {
          setActive(false);
          setHasFinishedOnce(true);
        },
        speed === 2 ? 320 : 560
      );
      return () => clearTimeout(doneTimer);
    }
  }, [active, builtStep, layers.length, speed]);

  if (prefersReducedMotion) return null;

  const currentLayer = layers[Math.min(builtStep, Math.max(layers.length - 1, 0))];
  const progressPercent =
    layers.length > 0 ? Math.min(100, Math.round((builtStep / layers.length) * 100)) : 0;

  return (
    <>
      <AnimatePresence>
        {active && layers.length > 0 && (
          <motion.div
            aria-label="Swarm Build live assembly"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            {/* Subtle vertical center alignment smart-guide line (Figma snap guide) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: builtStep >= 1 && builtStep < layers.length ? 0.55 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#0041E8]/50"
            />

            {/* Real DOM-Aligned Wireframe Masks + Blue Figma Selection Boxes */}
            {layers.map((layer, idx) => {
              const isRevealed = idx < builtStep;
              const isCurrentlyBuilding = idx === builtStep;

              return (
                <div
                  key={layer.id}
                  style={{
                    left: layer.left,
                    top: layer.top,
                    width: layer.width,
                    height: layer.height,
                  }}
                  className="absolute"
                >
                  {/* White wireframe mask hiding the element until its agent builds it */}
                  <motion.div
                    initial={{ opacity: 0.96, clipPath: "inset(0 0% 0 0)" }}
                    animate={
                      isRevealed
                        ? { opacity: 0, clipPath: "inset(0 0% 0 100%)" }
                        : isCurrentlyBuilding
                          ? { opacity: 0.55, clipPath: "inset(0 0% 0 0)" }
                          : { opacity: 0.94, clipPath: "inset(0 0% 0 0)" }
                    }
                    transition={{
                      duration: speed === 2 ? 0.24 : 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 rounded-lg border border-dashed border-[#CBD5E1] bg-white/95"
                  />

                  {/* Crisp Figma Selection Box when agent is actively placing this layer */}
                  <AnimatePresence>
                    {isCurrentlyBuilding && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.005 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="absolute inset-0 rounded-md border-[1.5px] border-[#0041E8] bg-[#0041E8]/[0.03]"
                      >
                        {/* Top-left layer label pill */}
                        <span className="absolute -top-5 left-0 inline-flex items-center gap-1 rounded bg-[#0041E8] px-1.5 py-0.5 text-[10px] font-semibold tracking-tight text-white shadow-sm">
                          {layer.label}
                        </span>

                        {/* Bottom-center exact Figma dimension badge */}
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded bg-[#0041E8] px-1.5 py-0.5 font-mono text-[10px] font-medium text-white shadow-sm">
                          {layer.width} &times; {layer.height}
                        </span>

                        {/* 4 crisp corner handles */}
                        <span className="absolute -left-1 -top-1 h-2 w-2 border border-[#0041E8] bg-white" />
                        <span className="absolute -right-1 -top-1 h-2 w-2 border border-[#0041E8] bg-white" />
                        <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#0041E8] bg-white" />
                        <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#0041E8] bg-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Dedicated Agent Cursor flying to this layer and dragging across it */}
                  <motion.div
                    initial={{
                      x: idx % 2 === 0 ? -90 : layer.width + 60,
                      y: -40,
                      opacity: 0,
                    }}
                    animate={
                      isCurrentlyBuilding
                        ? {
                            x: [12, Math.min(layer.width - 28, Math.max(40, layer.width * 0.72))],
                            y: [14, Math.min(layer.height - 24, Math.max(24, layer.height * 0.55))],
                            opacity: 1,
                          }
                        : isRevealed
                          ? {
                              x: layer.width * 0.85,
                              y: layer.height * 0.3,
                              opacity: 0.25,
                            }
                          : {
                              x: idx % 2 === 0 ? -40 : layer.width + 20,
                              y: 20,
                              opacity: 0.65,
                            }
                    }
                    transition={{
                      type: "spring",
                      stiffness: speed === 2 ? 260 : 170,
                      damping: 22,
                    }}
                    className="absolute left-0 top-0 z-20 flex items-start gap-1"
                  >
                    <CursorArrow color={layer.agentColor} />
                    <span
                      style={{ backgroundColor: layer.agentColor }}
                      className="mt-3 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow-md"
                    >
                      <span>{layer.agentName}</span>
                      {isCurrentlyBuilding && (
                        <span className="opacity-85">&middot; {layer.action}</span>
                      )}
                    </span>
                  </motion.div>
                </div>
              );
            })}

            {/* 3 Collaborating Helper Agents orbiting & inspecting real layout */}
            {HELPER_CURSORS.map((helper, i) => {
              const target = layers[(builtStep + i) % layers.length];
              const tx = target ? target.left + target.width * (0.25 + i * 0.25) : 300;
              const ty = target ? target.top + target.height * (0.3 + i * 0.2) : 200;

              return (
                <motion.div
                  key={helper.id}
                  animate={{ x: tx, y: ty, opacity: 0.9 }}
                  transition={{
                    type: "spring",
                    stiffness: 110 + i * 25,
                    damping: 18,
                  }}
                  className="absolute left-0 top-0 z-10 hidden sm:flex items-start gap-1"
                >
                  <CursorArrow color={helper.color} />
                  <span
                    style={{ backgroundColor: helper.color }}
                    className="mt-3 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm"
                  >
                    {helper.name}
                  </span>
                </motion.div>
              );
            })}

            {/* Sleek Swarm Build HUD Bar (mirrors the real Swarm Build extension bar) */}
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 18, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-auto fixed bottom-5 left-1/2 -translate-x-1/2"
            >
              <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#0F172A]/95 px-4 py-2 text-[12px] text-white shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
                {/* Stacked colored agent dots */}
                <div className="flex -space-x-1">
                  {LAYER_TARGETS.slice(0, 4).map((a) => (
                    <span
                      key={a.id}
                      style={{ backgroundColor: a.agentColor }}
                      className="inline-block h-3.5 w-3.5 rounded-full border border-[#0F172A]"
                    />
                  ))}
                </div>

                <span className="font-semibold text-white">
                  {LAYER_TARGETS.length + HELPER_CURSORS.length} agents
                </span>

                {/* Mini live progress track */}
                <div className="hidden sm:flex items-center gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.25 }}
                      className="h-full rounded-full bg-[#3B82F6]"
                    />
                  </div>
                  <span className="tabular-nums text-[11px] text-white/80">
                    {Math.min(builtStep, layers.length)} / {layers.length}
                  </span>
                </div>

                {currentLayer && builtStep < layers.length && (
                  <span className="hidden md:inline max-w-[140px] truncate text-[11px] text-white/70">
                    {currentLayer.label}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
                  className="cursor-pointer rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {speed}x
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActive(false);
                    setHasFinishedOnce(true);
                  }}
                  className="cursor-pointer rounded-full bg-[#0041E8] px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#1D5BFF]"
                >
                  Skip
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discreet Replay Pill at Bottom-Right */}
      <AnimatePresence>
        {!active && hasFinishedOnce && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={startSequence}
            className="fixed bottom-5 right-5 z-30 hidden sm:inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-border bg-white/95 px-3.5 text-[12px] font-semibold text-foreground shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-colors hover:border-primary hover:text-primary"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-primary"
            />
            <span>Replay Swarm</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
