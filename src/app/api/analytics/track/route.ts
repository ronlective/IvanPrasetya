import { NextResponse } from "next/server";
import { recordAnalyticsEvent } from "@/lib/analytics-storage";
import {
  type AnalyticsDevice,
  type AnalyticsEventType,
  VALID_ANALYTICS_EVENT_TYPES,
} from "@/lib/analytics-types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      eventType?: unknown;
      path?: unknown;
      targetId?: unknown;
      targetLabel?: unknown;
      device?: unknown;
      referrer?: unknown;
      visitorId?: unknown;
    };

    if (
      typeof body.eventType !== "string" ||
      !VALID_ANALYTICS_EVENT_TYPES.includes(
        body.eventType as AnalyticsEventType
      )
    ) {
      return NextResponse.json(
        { ok: false, error: "eventType tidak valid." },
        { status: 400 }
      );
    }

    const cleanPath =
      typeof body.path === "string" ? body.path.trim().slice(0, 160) : "/";
    if (cleanPath.startsWith("/admin")) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    const device: AnalyticsDevice =
      body.device === "mobile" ||
      body.device === "tablet" ||
      body.device === "desktop"
        ? body.device
        : "desktop";

    const result = await recordAnalyticsEvent({
      eventType: body.eventType as AnalyticsEventType,
      path: cleanPath || "/",
      targetId: typeof body.targetId === "string" ? body.targetId : undefined,
      targetLabel:
        typeof body.targetLabel === "string" ? body.targetLabel : undefined,
      device,
      referrer:
        typeof body.referrer === "string" && body.referrer.trim()
          ? body.referrer.trim()
          : "Direct",
      visitorId:
        typeof body.visitorId === "string" && body.visitorId.trim()
          ? body.visitorId.trim()
          : "anonymous",
    });

    if (result.storageMode !== "supabase") {
      return NextResponse.json(
        {
          ok: false,
          storageMode: result.storageMode,
          error:
            result.error ||
            "Gagal menyimpan event analytics ke Supabase.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      storageMode: result.storageMode,
      event: result.event,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Payload analytics tidak valid." },
      { status: 400 }
    );
  }
}
