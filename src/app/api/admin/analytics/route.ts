import { NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import {
  clearAnalyticsEvents,
  readAnalyticsEvents,
} from "@/lib/analytics-storage";
import {
  type AnalyticsRangeDays,
  computeAnalyticsSummary,
} from "@/lib/analytics-types";

export const dynamic = "force-dynamic";

function parseRangeDays(raw: string | null): AnalyticsRangeDays {
  if (raw === "14") return 14;
  if (raw === "30") return 30;
  return 7;
}

export async function GET(request: Request) {
  const authenticated = await isRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid atau sudah berakhir." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const rangeDays = parseRangeDays(searchParams.get("days"));
    const { events, storageMode, error } = await readAnalyticsEvents();
    const summary = computeAnalyticsSummary(events, rangeDays);

    return NextResponse.json(
      {
        ok: true,
        storageMode,
        error,
        events,
        summary,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Gagal mengambil data analytics dari Supabase.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const authenticated = await isRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid atau sudah berakhir." },
      { status: 401 }
    );
  }

  try {
    const result = await clearAnalyticsEvents();
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Gagal mereset data analytics di Supabase.",
      },
      { status: 503 }
    );
  }
}
