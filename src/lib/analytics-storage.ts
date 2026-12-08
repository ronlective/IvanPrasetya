import crypto from "node:crypto";
import {
  type AnalyticsDevice,
  type AnalyticsEvent,
  type AnalyticsEventType,
} from "@/lib/analytics-types";
import {
  formatSupabaseError,
  getServerSupabaseClient,
  type StorageMode,
} from "@/lib/portfolio-storage";

const MAX_EVENTS = 2000;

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

export async function readAnalyticsEvents(): Promise<{
  events: AnalyticsEvent[];
  storageMode: StorageMode;
  error?: string;
}> {
  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return {
      events: [],
      storageMode: "unconfigured",
      error: "Environment Supabase belum dikonfigurasi.",
    };
  }

  try {
    const { data, error } = await supabase
      .from("portfolio_analytics")
      .select(
        "id, event_type, path, target_id, target_label, device, referrer, visitor_id, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(MAX_EVENTS);

    if (error) {
      return {
        events: [],
        storageMode: "unconfigured",
        error: formatSupabaseError(
          error,
          "Gagal memuat data analytics dari Supabase."
        ),
      };
    }

    const mapped: AnalyticsEvent[] = (data ?? []).map((row) => ({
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
  } catch (err) {
    return {
      events: [],
      storageMode: "unconfigured",
      error:
        err instanceof Error
          ? err.message
          : "Gagal terhubung ke Supabase untuk membaca analytics.",
    };
  }
}

export async function recordAnalyticsEvent(input: RecordEventInput): Promise<{
  event: AnalyticsEvent;
  storageMode: StorageMode;
  error?: string;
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

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return {
      event,
      storageMode: "unconfigured",
      error: "Environment Supabase belum dikonfigurasi.",
    };
  }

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

    if (error) {
      return {
        event,
        storageMode: "unconfigured",
        error: formatSupabaseError(
          error,
          "Gagal mencatat event analytics ke Supabase."
        ),
      };
    }

    return { event, storageMode: "supabase" };
  } catch (err) {
    return {
      event,
      storageMode: "unconfigured",
      error:
        err instanceof Error
          ? err.message
          : "Gagal terhubung ke Supabase saat mencatat event analytics.",
    };
  }
}

export async function clearAnalyticsEvents(): Promise<{
  storageMode: StorageMode;
}> {
  const supabase = getServerSupabaseClient();
  if (!supabase) {
    throw new Error("Environment Supabase belum dikonfigurasi.");
  }

  const { error } = await supabase
    .from("portfolio_analytics")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  if (error) {
    throw new Error(
      formatSupabaseError(
        error,
        "Gagal menghapus data analytics dari Supabase."
      )
    );
  }

  return { storageMode: "supabase" };
}
