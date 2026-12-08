"use client";

import type {
  AnalyticsDevice,
  AnalyticsEvent,
  AnalyticsEventType,
} from "@/lib/analytics-types";

export const LOCAL_ANALYTICS_STORAGE_KEY = "ivan_portfolio_analytics_v1";
const VISITOR_ID_STORAGE_KEY = "ivan_portfolio_vid";
const MAX_LOCAL_FALLBACK_EVENTS = 500;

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

function saveLocalFallbackEvent(event: AnalyticsEvent): void {
  try {
    const raw = window.localStorage.getItem(LOCAL_ANALYTICS_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as AnalyticsEvent[]) : [];
    const next = [event, ...(Array.isArray(parsed) ? parsed : [])].slice(
      0,
      MAX_LOCAL_FALLBACK_EVENTS
    );
    window.localStorage.setItem(
      LOCAL_ANALYTICS_STORAGE_KEY,
      JSON.stringify(next)
    );
  } catch {
    // Ignore storage error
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
    const response = await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    if (!response.ok) return;
    const data = (await response.json()) as {
      storageMode?: string;
      event?: AnalyticsEvent;
    };
    if (data.storageMode === "default" && data.event) {
      saveLocalFallbackEvent(data.event);
    }
  } catch {
    // Analytics must never interrupt user interactions
  }
}
