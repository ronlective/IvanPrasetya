import { NextResponse } from "next/server";
import {
  formatSupabaseError,
  getServerSupabaseClient,
} from "@/lib/portfolio-storage";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      topic?: unknown;
      message?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const topic =
      typeof body.topic === "string" && body.topic.trim()
        ? body.topic.trim().slice(0, 120)
        : "Proyek Website";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Mohon isi nama lengkap minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (!email.includes("@") || !email.includes(".") || email.length < 5) {
      return NextResponse.json(
        { ok: false, error: "Mohon masukkan alamat email yang valid." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Mohon jelaskan kebutuhan proyek minimal 10 karakter.",
        },
        { status: 400 }
      );
    }

    const supabase = getServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Supabase belum dikonfigurasi di server. Lengkapi environment variable Supabase terlebih dahulu.",
        },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("contact_messages").insert({
      sender_name: name,
      sender_email: email,
      inquiry_type: topic,
      project_brief: message,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: formatSupabaseError(
            error,
            "Gagal menyimpan pesan kontak ke Supabase."
          ),
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Payload pesan kontak tidak valid." },
      { status: 400 }
    );
  }
}
