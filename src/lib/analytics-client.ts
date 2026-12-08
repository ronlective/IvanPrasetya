"use client";

import type {
  AnalyticsDevice,
  AnalyticsEventType,
} from "@/lib/analytics-types";

const VISITOR_ID_STORAGE_KEY = "ivan_portfolio_vid";

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_STORAGE_KEY);
    if (existing) return existing;
    const nextId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_ID_STORAGE_KEY, nextId);
    return nextId;
  } catch {
    return "visitor-session";
  }
}

function detectDevice(): AnalyticsDevice {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < 640) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

function detectReferrer(): string {
  if (typeof document === "undefined" || !document.referrer) {
    return "Direct";
  }
  try {
    const refUrl = new URL(document.referrer);
    if (
      typeof window !== "undefined" &&
      refUrl.host === window.location.host
    ) {
      return "Direct";
    }
    return refUrl.hostname || "Direct";
  } catch {
    return "Direct";
  }
}

export async function trackPortfolioEvent(input: {
  eventType: AnalyticsEventType;
  path?: string;
  targetId?: string;
  targetLabel?: string;
}): Promise<void> {
  if (typeof window === "undefined") return;

  const currentPath = input.path || window.location.pathname || "/";
  if (currentPath.startsWith("/admin")) return;

  const payload = {
    eventType: input.eventType,
    path: currentPath,
    targetId: input.targetId,
    targetLabel: input.targetLabel,
    device: detectDevice(),
    referrer: detectReferrer(),
    visitorId: getOrCreateVisitorId(),
  };

  try {
    await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Analytics must never interrupt user interactions
  }
}
