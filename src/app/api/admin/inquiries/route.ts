import { NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import {
  formatSupabaseError,
  getServerSupabaseClient,
} from "@/lib/portfolio-storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid atau sudah berakhir." },
      { status: 401 }
    );
  }

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Supabase belum dikonfigurasi. Lengkapi environment variable Supabase terlebih dahulu.",
      },
      { status: 503 }
    );
  }

  try {
    const { data, error } = await supabase
      .from("contact_messages")
      .select(
        "id, sender_name, sender_email, inquiry_type, project_brief, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: formatSupabaseError(
            error,
            "Gagal memuat pesan kontak dari Supabase."
          ),
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, source: "supabase", items: data ?? [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengambil pesan kontak dari Supabase.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const authenticated = await isRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid atau sudah berakhir." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Parameter id wajib diisi." },
      { status: 400 }
    );
  }

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Supabase belum dikonfigurasi. Lengkapi environment variable Supabase terlebih dahulu.",
      },
      { status: 503 }
    );
  }

  try {
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: formatSupabaseError(
            error,
            "Gagal menghapus pesan dari Supabase."
          ),
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, source: "supabase" });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat menghapus pesan dari Supabase.",
      },
      { status: 500 }
    );
  }
}
