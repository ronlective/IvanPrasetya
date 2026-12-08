import { NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import {
  readPortfolioContent,
  writePortfolioContent,
} from "@/lib/portfolio-storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await readPortfolioContent();
  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function PUT(request: Request) {
  const authenticated = await isRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid atau sudah berakhir." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as unknown;
    const saved = await writePortfolioContent(body);
    return NextResponse.json({
      ok: true,
      ...saved,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Gagal menyimpan data portofolio ke Supabase.",
      },
      { status: 503 }
    );
  }
}
