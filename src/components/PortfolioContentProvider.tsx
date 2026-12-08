"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import PortfolioAnalyticsTracker from "@/components/PortfolioAnalyticsTracker";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  type PortfolioContent,
} from "@/data/portfolio";
import type { StorageMode } from "@/lib/portfolio-storage";

const CMS_BROADCAST_CHANNEL = "ivan-portfolio-cms";

interface PortfolioContentContextValue {
  content: PortfolioContent;
  storageMode: StorageMode;
  storageError?: string;
  isLoading: boolean;
  refresh: () => Promise<void>;
  setContentAndBroadcast: (
    nextContent: PortfolioContent,
    nextStorageMode: StorageMode
  ) => void;
}

const PortfolioContentContext = createContext<PortfolioContentContextValue>({
  content: DEFAULT_PORTFOLIO_CONTENT,
  storageMode: "supabase",
  storageError: undefined,
  isLoading: true,
  refresh: async () => {},
  setContentAndBroadcast: () => {},
});

function mergeWithDefaults(raw: unknown): PortfolioContent {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_PORTFOLIO_CONTENT;
  }
  const candidate = raw as Partial<PortfolioContent>;
  return {
    profile: {
      ...DEFAULT_PORTFOLIO_CONTENT.profile,
      ...(candidate.profile ?? {}),
      socials: Array.isArray(candidate.profile?.socials)
        ? candidate.profile.socials
        : DEFAULT_PORTFOLIO_CONTENT.profile.socials,
    },
    projects: Array.isArray(candidate.projects)
      ? candidate.projects
      : DEFAULT_PORTFOLIO_CONTENT.projects,
    certificates: Array.isArray(candidate.certificates)
      ? candidate.certificates
      : DEFAULT_PORTFOLIO_CONTENT.certificates,
    internships: Array.isArray(candidate.internships)
      ? candidate.internships
      : DEFAULT_PORTFOLIO_CONTENT.internships,
    organizations: Array.isArray(candidate.organizations)
      ? candidate.organizations
      : DEFAULT_PORTFOLIO_CONTENT.organizations,
    explorations: Array.isArray(candidate.explorations)
      ? candidate.explorations
      : DEFAULT_PORTFOLIO_CONTENT.explorations,
    timelinePhases: Array.isArray(candidate.timelinePhases)
      ? candidate.timelinePhases
      : DEFAULT_PORTFOLIO_CONTENT.timelinePhases,
    principles: Array.isArray(candidate.principles)
      ? candidate.principles
      : DEFAULT_PORTFOLIO_CONTENT.principles,
    skillGroups: Array.isArray(candidate.skillGroups)
      ? candidate.skillGroups
      : DEFAULT_PORTFOLIO_CONTENT.skillGroups,
    updatedAt: candidate.updatedAt ?? DEFAULT_PORTFOLIO_CONTENT.updatedAt,
  };
}

export function PortfolioContentProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [content, setContent] = useState<PortfolioContent>(
    DEFAULT_PORTFOLIO_CONTENT
  );
  const [storageMode, setStorageMode] = useState<StorageMode>("supabase");
  const [storageError, setStorageError] = useState<string | undefined>(
    undefined
  );
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/portfolio", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Failed to fetch portfolio content");
      }
      const data = (await response.json()) as {
        content?: PortfolioContent;
        storageMode?: StorageMode;
        error?: string;
      };
      setStorageMode(data.storageMode ?? "unconfigured");
      setStorageError(data.error);

      if (data.content) {
        setContent(mergeWithDefaults(data.content));
      }
    } catch {
      setStorageMode("unconfigured");
      setStorageError("Gagal memuat data portofolio dari server.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel(CMS_BROADCAST_CHANNEL);
    channel.onmessage = (event) => {
      const payload = event.data as {
        content?: PortfolioContent;
        storageMode?: StorageMode;
      } | null;
      if (payload?.content) {
        setContent(mergeWithDefaults(payload.content));
        if (payload.storageMode) {
          setStorageMode(payload.storageMode);
        }
        setStorageError(undefined);
      } else {
        void refresh();
      }
    };
    return () => {
      channel.close();
    };
  }, [refresh]);

  const setContentAndBroadcast = useCallback(
    (nextContent: PortfolioContent, nextStorageMode: StorageMode) => {
      const merged = mergeWithDefaults(nextContent);
      setContent(merged);
      setStorageMode(nextStorageMode);
      setStorageError(undefined);

      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel(CMS_BROADCAST_CHANNEL);
        channel.postMessage({ content: merged, storageMode: nextStorageMode });
        channel.close();
      }
    },
    []
  );

  return (
    <PortfolioContentContext.Provider
      value={{
        content,
        storageMode,
        storageError,
        isLoading,
        refresh,
        setContentAndBroadcast,
      }}
    >
      <PortfolioAnalyticsTracker />
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
