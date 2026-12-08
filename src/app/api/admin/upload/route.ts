import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

const MAX_SIZE_BYTES = 3 * 1024 * 1024;
const DATA_URL_FALLBACK_MAX = 400 * 1024;

function sanitizeSlug(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, "");
  const cleaned = base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned || "image";
}

export async function POST(request: Request) {
  const authenticated = await isRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, error: "Sesi admin tidak valid atau sudah berakhir." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { ok: false, error: "Format gambar harus PNG, JPG, atau WEBP." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Ukuran file maksimal 3 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = `${Date.now()}-${sanitizeSlug(file.name)}.${ext}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    const targetPath = path.join(uploadsDir, safeName);

    try {
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(targetPath, buffer);
      return NextResponse.json({
        ok: true,
        url: `/uploads/${safeName}`,
      });
    } catch {
      if (file.size <= DATA_URL_FALLBACK_MAX) {
        const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
        return NextResponse.json({
          ok: true,
          url: dataUrl,
          warning:
            "Filesystem server read-only: gambar disimpan sebagai data URL.",
        });
      }
      return NextResponse.json(
        {
          ok: false,
          error:
            "Server bersifat read-only untuk file besar. Gunakan URL gambar eksternal atau file <= 400 KB.",
        },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Gagal memproses upload gambar." },
      { status: 400 }
    );
  }
}
