import { NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import { getServerSupabaseClient } from "@/lib/portfolio-storage";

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
      { ok: true, source: "local", items: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("id, sender_name, sender_email, inquiry_type, project_brief, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Gagal memuat pesan kontak dari Supabase." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, source: "supabase", items: data ?? [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Terjadi kesalahan saat mengambil pesan kontak." },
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
    return NextResponse.json({ ok: true, source: "local" });
  }

  try {
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Gagal menghapus pesan dari Supabase." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, source: "supabase" });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Terjadi kesalahan saat menghapus pesan." },
      { status: 500 }
    );
  }
}
