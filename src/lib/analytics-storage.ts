import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import {
  type AnalyticsDevice,
  type AnalyticsEvent,
  type AnalyticsEventType,
  VALID_ANALYTICS_EVENT_TYPES,
} from "@/lib/analytics-types";
import {
  getServerSupabaseClient,
  type StorageMode,
} from "@/lib/portfolio-storage";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_ANALYTICS_FILE = path.join(
  LOCAL_DATA_DIR,
  "portfolio-analytics.json"
);
const MAX_LOCAL_EVENTS = 2000;

interface RecordEventInput {
  eventType: AnalyticsEventType;
  path: string;
  targetId?: string;
  targetLabel?: string;
  device: AnalyticsDevice;
  referrer: string;
  visitorId: string;
}

function sanitizeText(val: unknown, maxLen = 160): string | undefined {
  if (typeof val !== "string") return undefined;
  const trimmed = val.trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeDevice(val: unknown): AnalyticsDevice {
  if (val === "mobile" || val === "tablet" || val === "desktop") {
    return val;
  }
  return "desktop";
}

function normalizeEvents(raw: unknown): AnalyticsEvent[] {
  if (!Array.isArray(raw)) return [];
  const valid: AnalyticsEvent[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as Partial<AnalyticsEvent>;
    if (
      !candidate.eventType ||
      !VALID_ANALYTICS_EVENT_TYPES.includes(candidate.eventType)
    ) {
      continue;
    }
    valid.push({
      id: typeof candidate.id === "string" ? candidate.id : crypto.randomUUID(),
      eventType: candidate.eventType,
      path: typeof candidate.path === "string" ? candidate.path : "/",
      targetId: sanitizeText(candidate.targetId),
      targetLabel: sanitizeText(candidate.targetLabel),
      device: normalizeDevice(candidate.device),
      referrer: sanitizeText(candidate.referrer, 120) || "Direct",
      visitorId: sanitizeText(candidate.visitorId, 80) || "anonymous",
      createdAt:
        typeof candidate.createdAt === "string"
          ? candidate.createdAt
          : new Date().toISOString(),
    });
  }
  return valid;
}

export async function readAnalyticsEvents(): Promise<{
  events: AnalyticsEvent[];
  storageMode: StorageMode;
}> {
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("portfolio_analytics")
        .select(
          "id, event_type, path, target_id, target_label, device, referrer, visitor_id, created_at"
        )
        .order("created_at", { ascending: false })
        .limit(MAX_LOCAL_EVENTS);

      if (!error && Array.isArray(data)) {
        const mapped: AnalyticsEvent[] = data.map((row) => ({
          id: String(row.id),
          eventType: row.event_type as AnalyticsEventType,
          path: String(row.path || "/"),
          targetId: row.target_id ? String(row.target_id) : undefined,
          targetLabel: row.target_label ? String(row.target_label) : undefined,
          device: normalizeDevice(row.device),
          referrer: String(row.referrer || "Direct"),
          visitorId: String(row.visitor_id || "anonymous"),
          createdAt: String(row.created_at),
        }));
        return { events: mapped, storageMode: "supabase" };
      }
    } catch {
      // Fall through to local file
    }
  }

  try {
    const fileText = await fs.readFile(LOCAL_ANALYTICS_FILE, "utf8");
    const parsed = JSON.parse(fileText) as unknown;
    return {
      events: normalizeEvents(parsed),
      storageMode: "local-file",
    };
  } catch {
    return {
      events: [],
      storageMode: "default",
    };
  }
}

export async function recordAnalyticsEvent(input: RecordEventInput): Promise<{
  event: AnalyticsEvent;
  storageMode: StorageMode;
}> {
  const event: AnalyticsEvent = {
    id: crypto.randomUUID(),
    eventType: input.eventType,
    path: sanitizeText(input.path, 160) || "/",
    targetId: sanitizeText(input.targetId, 120),
    targetLabel: sanitizeText(input.targetLabel, 160),
    device: normalizeDevice(input.device),
    referrer: sanitizeText(input.referrer, 120) || "Direct",
    visitorId: sanitizeText(input.visitorId, 80) || "anonymous",
    createdAt: new Date().toISOString(),
  };

  let supabaseSaved = false;
  let localSaved = false;

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("portfolio_analytics").insert({
        id: event.id,
        event_type: event.eventType,
        path: event.path,
        target_id: event.targetId ?? null,
        target_label: event.targetLabel ?? null,
        device: event.device,
        referrer: event.referrer,
        visitor_id: event.visitorId,
        created_at: event.createdAt,
      });
      if (!error) {
        supabaseSaved = true;
      }
    } catch {
      supabaseSaved = false;
    }
  }

  if (!supabaseSaved) {
    try {
      await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
      let existing: AnalyticsEvent[] = [];
      try {
        const raw = await fs.readFile(LOCAL_ANALYTICS_FILE, "utf8");
        existing = normalizeEvents(JSON.parse(raw));
      } catch {
        existing = [];
      }
      const next = [event, ...existing].slice(0, MAX_LOCAL_EVENTS);
      await fs.writeFile(
        LOCAL_ANALYTICS_FILE,
        JSON.stringify(next, null, 2),
        "utf8"
      );
      localSaved = true;
    } catch {
      localSaved = false;
    }
  }

  return {
    event,
    storageMode: supabaseSaved
      ? "supabase"
      : localSaved
        ? "local-file"
        : "default",
  };
}

export async function clearAnalyticsEvents(): Promise<{
  storageMode: StorageMode;
}> {
  let supabaseCleared = false;
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase
        .from("portfolio_analytics")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000");
      if (!error) {
        supabaseCleared = true;
      }
    } catch {
      supabaseCleared = false;
    }
  }

  try {
    await fs.unlink(LOCAL_ANALYTICS_FILE);
  } catch {
    // Ignore if file doesn't exist
  }

  return {
    storageMode: supabaseCleared ? "supabase" : "default",
  };
}
