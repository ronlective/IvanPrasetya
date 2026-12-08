import fs from "node:fs/promises";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  createDefaultPortfolioContent,
  type PortfolioContent,
  type SiteProfile,
} from "@/data/portfolio";

export type StorageMode = "supabase" | "local-file" | "default";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_DATA_FILE = path.join(LOCAL_DATA_DIR, "portfolio-content.json");

export function getServerSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("your-project-id")) {
    return null;
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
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
}> {
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("portfolio_cms")
        .select("content, updated_at")
        .eq("id", "main")
        .maybeSingle();

      if (!error && data?.content) {
        const normalized = normalizePortfolioContent(data.content);
        if (!normalized.updatedAt && typeof data.updated_at === "string") {
          normalized.updatedAt = data.updated_at;
        }
        return { content: normalized, storageMode: "supabase" };
      }
    } catch {
      // Fall through to local file or default content
    }
  }

  try {
    const fileText = await fs.readFile(LOCAL_DATA_FILE, "utf8");
    const parsed = JSON.parse(fileText) as unknown;
    return {
      content: normalizePortfolioContent(parsed),
      storageMode: "local-file",
    };
  } catch {
    // Fall back to default portfolio data
  }

  return {
    content: createDefaultPortfolioContent(),
    storageMode: "default",
  };
}

export async function writePortfolioContent(nextContent: unknown): Promise<{
  content: PortfolioContent;
  storageMode: StorageMode;
  warning?: string;
}> {
  const normalized = normalizePortfolioContent(nextContent);
  normalized.updatedAt = new Date().toISOString();

  let supabaseSaved = false;
  let localSaved = false;

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("portfolio_cms").upsert(
        {
          id: "main",
          content: normalized,
          updated_at: normalized.updatedAt,
        },
        { onConflict: "id" }
      );
      if (!error) {
        supabaseSaved = true;
      }
    } catch {
      supabaseSaved = false;
    }
  }

  try {
    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(
      LOCAL_DATA_FILE,
      JSON.stringify(normalized, null, 2),
      "utf8"
    );
    localSaved = true;
  } catch {
    localSaved = false;
  }

  if (supabaseSaved) {
    return { content: normalized, storageMode: "supabase" };
  }

  if (localSaved) {
    return { content: normalized, storageMode: "local-file" };
  }

  return {
    content: normalized,
    storageMode: "default",
    warning:
      "Filesystem server bersifat read-only dan Supabase belum aktif. Perubahan disimpan di browser lokal; gunakan Export JSON atau hubungkan Supabase untuk persistensi permanen.",
  };
}

export async function resetPortfolioContent(): Promise<{
  content: PortfolioContent;
  storageMode: StorageMode;
}> {
  const defaults = createDefaultPortfolioContent();
  defaults.updatedAt = new Date().toISOString();

  let supabaseReset = false;
  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("portfolio_cms").upsert(
        {
          id: "main",
          content: defaults,
          updated_at: defaults.updatedAt,
        },
        { onConflict: "id" }
      );
      if (!error) {
        supabaseReset = true;
      }
    } catch {
      supabaseReset = false;
    }
  }

  try {
    await fs.unlink(LOCAL_DATA_FILE);
  } catch {
    // Ignore when local file does not exist
  }

  return {
    content: defaults,
    storageMode: supabaseReset ? "supabase" : "default",
  };
}
