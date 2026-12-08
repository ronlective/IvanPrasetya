import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  createDefaultPortfolioContent,
  type PortfolioContent,
  type SiteProfile,
} from "@/data/portfolio";

export type StorageMode = "supabase" | "unconfigured";

export function getServerSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (
    !url ||
    !key ||
    url.includes("your-project-id") ||
    key.includes("your-supabase-")
  ) {
    return null;
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function formatSupabaseError(
  error: { message?: string; code?: string } | null | undefined,
  fallback: string
): string {
  const msg = error?.message?.trim() || "";
  const code = error?.code?.trim() || "";

  if (/invalid api key/i.test(msg)) {
    return `API key Supabase tidak valid. Pastikan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (atau SUPABASE_SERVICE_ROLE_KEY) terisi lengkap di .env.local. (${msg})`;
  }
  if (
    code === "42P01" ||
    code === "PGRST205" ||
    /does not exist|schema cache/i.test(msg)
  ) {
    return `Tabel atau bucket Supabase belum dibuat. Jalankan supabase/schema.sql di SQL Editor Supabase terlebih dahulu. (${msg})`;
  }
  if (
    code === "42501" ||
    /row-level security|permission denied/i.test(msg)
  ) {
    return `Akses ditolak oleh RLS/permission Supabase. Jalankan ulang supabase/schema.sql atau tambahkan SUPABASE_SERVICE_ROLE_KEY. (${msg})`;
  }

  return msg ? `${fallback} (${msg})` : fallback;
}

function asArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? (value as T[]) : fallback;
}

export function normalizePortfolioContent(raw: unknown): PortfolioContent {
  const defaults = createDefaultPortfolioContent();
  if (!raw || typeof raw !== "object") {
    return defaults;
  }

  const candidate = raw as Partial<PortfolioContent>;
  const rawProfile =
    candidate.profile && typeof candidate.profile === "object"
      ? (candidate.profile as Partial<SiteProfile>)
      : {};

  const profile: SiteProfile = {
    ...defaults.profile,
    ...rawProfile,
    socials: Array.isArray(rawProfile.socials)
      ? rawProfile.socials
      : defaults.profile.socials,
  };

  return {
    profile,
    projects: asArray(candidate.projects, defaults.projects),
    certificates: asArray(candidate.certificates, defaults.certificates),
    internships: asArray(candidate.internships, defaults.internships),
    organizations: asArray(candidate.organizations, defaults.organizations),
    explorations: asArray(candidate.explorations, defaults.explorations),
    timelinePhases: asArray(candidate.timelinePhases, defaults.timelinePhases),
    principles: asArray(candidate.principles, defaults.principles),
    skillGroups: asArray(candidate.skillGroups, defaults.skillGroups),
    updatedAt:
      typeof candidate.updatedAt === "string"
        ? candidate.updatedAt
        : defaults.updatedAt,
  };
}

export async function readPortfolioContent(): Promise<{
  content: PortfolioContent;
  storageMode: StorageMode;
  error?: string;
}> {
  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return {
      content: createDefaultPortfolioContent(),
      storageMode: "unconfigured",
      error: "Environment Supabase belum dikonfigurasi.",
    };
  }

  try {
    const { data, error } = await supabase
      .from("portfolio_cms")
      .select("content, updated_at")
      .eq("id", "main")
      .maybeSingle();

    if (error) {
      return {
        content: createDefaultPortfolioContent(),
        storageMode: "unconfigured",
        error: formatSupabaseError(
          error,
          "Gagal membaca data CMS dari Supabase."
        ),
      };
    }

    if (!data?.content) {
      const defaults = createDefaultPortfolioContent();
      defaults.updatedAt = new Date().toISOString();

      const { error: seedError } = await supabase.from("portfolio_cms").upsert(
        {
          id: "main",
          content: defaults,
          updated_at: defaults.updatedAt,
        },
        { onConflict: "id" }
      );

      if (seedError) {
        return {
          content: defaults,
          storageMode: "unconfigured",
          error: formatSupabaseError(
            seedError,
            "Gagal menginisialisasi data awal ke Supabase."
          ),
        };
      }

      return { content: defaults, storageMode: "supabase" };
    }

    const normalized = normalizePortfolioContent(data.content);
    if (!normalized.updatedAt && typeof data.updated_at === "string") {
      normalized.updatedAt = data.updated_at;
    }

    return { content: normalized, storageMode: "supabase" };
  } catch (err) {
    return {
      content: createDefaultPortfolioContent(),
      storageMode: "unconfigured",
      error:
        err instanceof Error ? err.message : "Gagal terhubung ke Supabase.",
    };
  }
}

export async function writePortfolioContent(nextContent: unknown): Promise<{
  content: PortfolioContent;
  storageMode: StorageMode;
}> {
  const normalized = normalizePortfolioContent(nextContent);
  normalized.updatedAt = new Date().toISOString();

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    throw new Error(
      "Environment Supabase belum dikonfigurasi. Lengkapi .env.local terlebih dahulu."
    );
  }

  const { error } = await supabase.from("portfolio_cms").upsert(
    {
      id: "main",
      content: normalized,
      updated_at: normalized.updatedAt,
    },
    { onConflict: "id" }
  );

  if (error) {
    throw new Error(
      formatSupabaseError(error, "Gagal menyimpan konten portofolio ke Supabase.")
    );
  }

  return { content: normalized, storageMode: "supabase" };
}

export async function resetPortfolioContent(): Promise<{
  content: PortfolioContent;
  storageMode: StorageMode;
}> {
  const defaults = createDefaultPortfolioContent();
  defaults.updatedAt = new Date().toISOString();

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    throw new Error(
      "Environment Supabase belum dikonfigurasi. Lengkapi .env.local terlebih dahulu."
    );
  }

  const { error } = await supabase.from("portfolio_cms").upsert(
    {
      id: "main",
      content: defaults,
      updated_at: defaults.updatedAt,
    },
    { onConflict: "id" }
  );

  if (error) {
    throw new Error(
      formatSupabaseError(error, "Gagal mereset data portofolio di Supabase.")
    );
  }

  return { content: defaults, storageMode: "supabase" };
}
