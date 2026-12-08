"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChartIcon,
  BellIcon,
  ChevronDownIcon,
  FolderIcon,
  GearIcon,
  HorizontalDotsIcon,
  LayerIcon,
  LayoutGridIcon,
  LogOutIcon,
  MenuTwoIcon,
  MoonIcon,
  PageIcon,
  SearchIcon,
  StarIcon,
  SunIcon,
  TargetIcon,
  TaskIcon,
  UserCircleIcon,
  UsersIcon,
  XIcon,
} from "@/components/tailadmin/icons";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import AdminCertificatesManager from "@/components/admin/AdminCertificatesManager";
import AdminExperienceManager from "@/components/admin/AdminExperienceManager";
import AdminExplorationsManager from "@/components/admin/AdminExplorationsManager";
import AdminInquiriesPanel, {
  type InquiryRecord,
} from "@/components/admin/AdminInquiriesPanel";
import AdminAnalyticsPanel from "@/components/admin/AdminAnalyticsPanel";
import AdminOverview, {
  type AdminSection,
} from "@/components/admin/AdminOverview";
import AdminProfileManager from "@/components/admin/AdminProfileManager";
import AdminProjectsManager from "@/components/admin/AdminProjectsManager";
import AdminSettingsPanel from "@/components/admin/AdminSettingsPanel";
import AdminWorkflowManager from "@/components/admin/AdminWorkflowManager";
import type { PortfolioContent } from "@/data/portfolio";
import type { StorageMode } from "@/lib/portfolio-storage";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  content: PortfolioContent;
  storageMode: StorageMode;
  isSaving: boolean;
  statusBanner: { type: "success" | "error" | "info"; text: string } | null;
  onDismissBanner: () => void;
  onSaveContent: (next: PortfolioContent, message: string) => Promise<void>;
  onResetContent: () => Promise<void>;
  onLogout: () => Promise<void>;
}

const ADMIN_THEME_KEY = "ivan_admin_theme";

export default function AdminShell({
  content,
  storageMode,
  isSaving,
  statusBanner,
  onDismissBanner,
  onSaveContent,
  onResetContent,
  onLogout,
}: AdminShellProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [quickProjectTrigger, setQuickProjectTrigger] = useState(0);
  const [quickCertTrigger, setQuickCertTrigger] = useState(0);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const notifRef = useRef<HTMLDivElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(ADMIN_THEME_KEY) === "dark") {
        setDarkMode(true);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(ADMIN_THEME_KEY, darkMode ? "dark" : "light");
    } catch {
      // Ignore storage error
    }
    return () => {
      root.classList.remove("dark");
    };
  }, [darkMode]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setNotifOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let active = true;
    const loadInquiries = async () => {
      const combined: InquiryRecord[] = [];
      try {
        const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            items?: Array<{
              id: string;
              sender_name: string;
              sender_email: string;
              inquiry_type: string;
              project_brief: string;
              created_at: string;
            }>;
          };
          if (Array.isArray(data.items)) {
            for (const row of data.items) {
              combined.push({ ...row, source: "supabase" });
            }
          }
        }
      } catch {
        // Ignore network error
      }
      try {
        const raw = window.localStorage.getItem("portfolio_inquiries");
        if (raw) {
          const parsed = JSON.parse(raw) as Array<{
            name?: string;
            email?: string;
            topic?: string;
            message?: string;
            createdAt?: string;
          }>;
          if (Array.isArray(parsed)) {
            for (let idx = parsed.length - 1; idx >= 0; idx--) {
              const row = parsed[idx];
              combined.push({
                id: `local-${idx}-${row.createdAt ?? idx}`,
                sender_name: row.name || "Pengirim",
                sender_email: row.email || "-",
                inquiry_type: row.topic || "Umum",
                project_brief: row.message || "",
                created_at: row.createdAt || new Date().toISOString(),
                source: "local",
              });
            }
          }
        }
      } catch {
        // Ignore localStorage error
      }
      if (active) setInquiries(combined);
    };
    void loadInquiries();
    return () => {
      active = false;
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      title: string;
      group: string;
      section: AdminSection;
    }> = [];

    for (const p of content.projects) {
      if (p.title.toLowerCase().includes(q)) {
        results.push({
          id: p.id,
          title: p.title,
          group: "Proyek",
          section: "projects",
        });
      }
    }
    for (const c of content.certificates) {
      if (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q)
      ) {
        results.push({
          id: c.id,
          title: c.title,
          group: "Sertifikat",
          section: "certificates",
        });
      }
    }
    for (const i of content.internships) {
      if (
        i.role.toLowerCase().includes(q) ||
        i.company.toLowerCase().includes(q)
      ) {
        results.push({
          id: i.id,
          title: `${i.role} (${i.company})`,
          group: "Magang",
          section: "experience",
        });
      }
    }
    for (const e of content.explorations) {
      if (e.title.toLowerCase().includes(q)) {
        results.push({
          id: e.id,
          title: e.title,
          group: "Eksplorasi UI",
          section: "explorations",
        });
      }
    }
    return results.slice(0, 6);
  }, [globalQuery, content]);

  const showDesktopContent = sidebarOpen || isHovered;

  const menuNav: Array<{
    id: AdminSection;
    label: string;
    icon: typeof LayoutGridIcon;
    badge?: number;
  }> = [
    { id: "overview", label: "Dashboard", icon: LayoutGridIcon },
    { id: "analytics", label: "Analytics", icon: BarChartIcon },
    {
      id: "projects",
      label: "Proyek",
      icon: FolderIcon,
      badge: content.projects.length,
    },
    {
      id: "certificates",
      label: "Sertifikat",
      icon: StarIcon,
      badge: content.certificates.length,
    },
    { id: "profile", label: "Profil & Hero", icon: UserCircleIcon },
    { id: "experience", label: "Magang & Organisasi", icon: UsersIcon },
    { id: "explorations", label: "Eksplorasi UI", icon: LayerIcon },
    { id: "workflow", label: "Workflow & Prinsip", icon: TargetIcon },
  ];

  const othersNav: Array<{
    id: AdminSection;
    label: string;
    icon: typeof GearIcon;
    badge?: number;
  }> = [
    {
      id: "inquiries",
      label: "Pesan Kontak",
      icon: TaskIcon,
      badge: inquiries.length,
    },
    { id: "settings", label: "Pengaturan & Backup", icon: GearIcon },
  ];

  const navigateTo = (section: AdminSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    setNotifOpen(false);
    setUserMenuOpen(false);
  };

  const renderSidebarNav = (expanded: boolean) => (
    <div className="flex h-full flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-white/90">
      {/* Official TailAdmin Sidebar Header */}
      <div className="px-5 pt-5 pb-8">
        <button
          type="button"
          onClick={() => navigateTo("overview")}
          className={cn(
            "flex w-full cursor-pointer items-center",
            expanded ? "justify-start" : "justify-center"
          )}
          aria-label="Ke Ringkasan Dashboard"
        >
          {expanded ? (
            <>
              <img
                className="h-8 w-auto dark:hidden"
                src="/images/tailadmin/logo.svg"
                alt="TailAdmin"
                width={150}
                height={40}
              />
              <img
                className="hidden h-8 w-auto dark:block"
                src="/images/tailadmin/logo-dark.svg"
                alt="TailAdmin"
                width={150}
                height={40}
              />
            </>
          ) : (
            <img
              src="/images/tailadmin/logo-icon.svg"
              alt="TailAdmin"
              width={32}
              height={32}
              className="size-8"
            />
          )}
        </button>
      </div>

      {/* Scrollable Navigation Groups */}
      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-5">
        <nav aria-label="Navigasi CMS" className="mb-6">
          <div className="flex flex-col gap-6">
            <div>
              <h2
                className={cn(
                  "mb-4 flex text-xs leading-5 text-gray-400 uppercase",
                  expanded ? "justify-start" : "xl:justify-center"
                )}
              >
                {expanded ? (
                  "Menu"
                ) : (
                  <HorizontalDotsIcon className="size-5" aria-hidden="true" />
                )}
              </h2>
              <ul className="flex flex-col gap-1">
                {menuNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        aria-current={isActive ? "page" : undefined}
                        title={!expanded ? item.label : undefined}
                        className={cn(
                          "group menu-item cursor-pointer",
                          isActive ? "menu-item-active" : "menu-item-inactive",
                          expanded ? "justify-start" : "xl:justify-center"
                        )}
                      >
                        <span
                          className={cn(
                            "shrink-0 [&>svg]:size-5",
                            isActive
                              ? "menu-item-icon-active"
                              : "menu-item-icon-inactive"
                          )}
                        >
                          <Icon aria-hidden="true" />
                        </span>
                        {expanded && (
                          <>
                            <span className="truncate">{item.label}</span>
                            {typeof item.badge === "number" && (
                              <span
                                className={cn(
                                  "ms-auto rounded-full px-2 py-0.5 text-xs font-medium",
                                  isActive
                                    ? "bg-brand-100 text-brand-600 dark:bg-brand-500/25 dark:text-brand-300"
                                    : "bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-300"
                                )}
                              >
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h2
                className={cn(
                  "mb-4 flex text-xs leading-5 text-gray-400 uppercase",
                  expanded ? "justify-start" : "xl:justify-center"
                )}
              >
                {expanded ? (
                  "Lainnya"
                ) : (
                  <HorizontalDotsIcon className="size-5" aria-hidden="true" />
                )}
              </h2>
              <ul className="flex flex-col gap-1">
                {othersNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        aria-current={isActive ? "page" : undefined}
                        title={!expanded ? item.label : undefined}
                        className={cn(
                          "group menu-item cursor-pointer",
                          isActive ? "menu-item-active" : "menu-item-inactive",
                          expanded ? "justify-start" : "xl:justify-center"
                        )}
                      >
                        <span
                          className={cn(
                            "shrink-0 [&>svg]:size-5",
                            isActive
                              ? "menu-item-icon-active"
                              : "menu-item-icon-inactive"
                          )}
                        >
                          <Icon aria-hidden="true" />
                        </span>
                        {expanded && (
                          <>
                            <span className="truncate">{item.label}</span>
                            {typeof item.badge === "number" && (
                              <span
                                className={cn(
                                  "ms-auto rounded-full px-2 py-0.5 text-xs font-medium",
                                  isActive
                                    ? "bg-brand-100 text-brand-600 dark:bg-brand-500/25 dark:text-brand-300"
                                    : "bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-300"
                                )}
                              >
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </nav>

        {/* Official TailAdmin Sidebar Widget Card */}
        {expanded && (
          <div className="mx-auto mt-auto mb-8 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/[0.03]">
            <h3 className="mb-1.5 font-semibold text-gray-900 dark:text-white">
              Portfolio Live CMS
            </h3>
            <p className="mb-4 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              Mode:{" "}
              {storageMode === "supabase"
                ? "Supabase Cloud"
                : storageMode === "local-file"
                  ? "JSON Lokal"
                  : "Browser Lokal"}
            </p>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] w-full items-center justify-center rounded-lg bg-brand-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600"
            >
              Buka Website
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-svh w-full overflow-x-clip bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-white/90">
      {/* Desktop Collapsible TailAdmin Sidebar (xl+) */}
      <aside
        aria-label="Sidebar Admin"
        className={cn(
          "hidden shrink-0 border-e border-gray-200 bg-white transition-[width] duration-300 ease-in-out xl:block dark:border-gray-800 dark:bg-gray-900",
          showDesktopContent ? "w-[290px]" : "w-[90px]"
        )}
        onMouseEnter={() => {
          if (!sidebarOpen) setIsHovered(true);
        }}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="sticky top-0 h-svh">
          {renderSidebarNav(showDesktopContent)}
        </div>
      </aside>

      {/* Mobile Drawer Sidebar (< xl) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Sidebar"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-[290px] max-w-[85vw] border-e border-gray-200 bg-white shadow-theme-lg dark:border-gray-800 dark:bg-gray-900">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu sidebar"
              className="absolute inset-e-3 top-4 z-20 inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5"
            >
              <XIcon className="size-5" aria-hidden="true" />
            </button>
            {renderSidebarNav(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area (SidebarInset) */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Official TailAdmin AppHeader */}
        <header className="sticky top-0 z-40 flex w-full shrink-0 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="flex grow items-center justify-between gap-3 px-4 py-3 xl:px-6 xl:py-4">
            {/* Left side: Sidebar Toggle + Mobile Logo + Global Search */}
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => {
                  if (window.innerWidth >= 1280) {
                    setSidebarOpen((prev) => !prev);
                  } else {
                    setMobileMenuOpen((prev) => !prev);
                  }
                }}
                aria-label="Toggle Sidebar"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-gray-200 bg-white px-2.5 text-gray-500 shadow-theme-xs transition-colors hover:bg-gray-50 hover:text-gray-700 lg:h-11 lg:px-3 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {mobileMenuOpen ? (
                  <XIcon className="size-5" aria-hidden="true" />
                ) : (
                  <MenuTwoIcon className="size-4" aria-hidden="true" />
                )}
                <span className="text-xs font-medium sm:hidden">Menu</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo("overview")}
                className="cursor-pointer xl:hidden"
                aria-label="Beranda Admin"
              >
                <img
                  width={136}
                  height={30}
                  className="h-7 w-auto dark:hidden"
                  src="/images/tailadmin/logo.svg"
                  alt="TailAdmin"
                />
                <img
                  width={136}
                  height={30}
                  className="hidden h-7 w-auto dark:block"
                  src="/images/tailadmin/logo-dark.svg"
                  alt="TailAdmin"
                />
              </button>

              {/* Desktop TailAdmin Global Search InputGroup */}
              <div className="relative hidden w-full max-w-[430px] xl:block">
                <label htmlFor="tailadmin-global-search" className="sr-only">
                  Cari proyek, sertifikat, atau pengalaman
                </label>
                <div className="relative flex h-11 w-full items-center rounded-[10px] border border-gray-200 bg-transparent shadow-theme-xs focus-within:border-brand-300 focus-within:ring-3 focus-within:ring-brand-500/20 dark:border-gray-800 dark:bg-white/[0.03]">
                  <span className="pointer-events-none ps-3.5 text-gray-500 dark:text-gray-400">
                    <SearchIcon className="size-5" aria-hidden="true" />
                  </span>
                  <input
                    id="tailadmin-global-search"
                    ref={searchInputRef}
                    type="search"
                    value={globalQuery}
                    onChange={(e) => setGlobalQuery(e.target.value)}
                    placeholder="Cari proyek, sertifikat, atau ketik perintah..."
                    className="h-full flex-1 bg-transparent px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white/90 dark:placeholder:text-white/30"
                  />
                  <span className="pe-2.5">
                    <kbd className="inline-flex items-center gap-0.5 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
                      <span>⌘</span>
                      <span>K</span>
                    </kbd>
                  </span>
                </div>

                {searchResults.length > 0 && (
                  <div className="absolute inset-x-0 top-12 z-50 rounded-2xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900">
                    {searchResults.map((res) => (
                      <button
                        key={`${res.section}-${res.id}`}
                        type="button"
                        onClick={() => {
                          navigateTo(res.section);
                          setGlobalQuery("");
                        }}
                        className="flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5"
                      >
                        <span className="truncate font-medium">{res.title}</span>
                        <TaBadge size="sm" color="primary" className="ms-2">
                          {res.group}
                        </TaBadge>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right side: Save status + Theme Toggle + Notifications + User Dropdown */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden sm:block">
                <TaBadge
                  color={isSaving ? "warning" : "success"}
                  variant="light"
                  size="default"
                >
                  {isSaving ? "Menyimpan..." : "Tersimpan"}
                </TaBadge>
              </div>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={
                  darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
                }
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 sm:size-11 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
              >
                {darkMode ? (
                  <SunIcon className="size-5" aria-hidden="true" />
                ) : (
                  <MoonIcon className="size-5" aria-hidden="true" />
                )}
              </button>

              {/* TailAdmin Notification Dropdown */}
              <div ref={notifRef} className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label="Lihat pesan masuk"
                  aria-expanded={notifOpen}
                  className="relative inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 sm:size-11 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                >
                  {inquiries.length > 0 && (
                    <span className="absolute end-0.5 top-0.5 z-10 h-2 w-2 rounded-full bg-orange-500" />
                  )}
                  <BellIcon className="size-5" aria-hidden="true" />
                </button>

                {notifOpen && (
                  <div className="absolute inset-e-0 top-13 z-50 w-80 rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-[#1E2635]">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 dark:border-gray-800">
                      <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
                        Pesan Kontak ({inquiries.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => navigateTo("inquiries")}
                        className="cursor-pointer text-xs font-medium text-brand-500 hover:underline dark:text-brand-400"
                      >
                        Lihat Semua
                      </button>
                    </div>
                    <div className="mt-2 max-h-64 space-y-1 overflow-y-auto">
                      {inquiries.length === 0 ? (
                        <p className="py-5 text-center text-xs text-gray-500 dark:text-gray-400">
                          Belum ada pesan kontak masuk.
                        </p>
                      ) : (
                        inquiries.slice(0, 4).map((inq) => (
                          <button
                            key={inq.id}
                            type="button"
                            onClick={() => navigateTo("inquiries")}
                            className="flex w-full cursor-pointer flex-col rounded-lg px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-white/5"
                          >
                            <span className="text-xs font-semibold text-gray-800 dark:text-white/90">
                              {inq.sender_name}
                            </span>
                            <span className="line-clamp-1 text-xs text-gray-500 dark:text-gray-400">
                              {inq.inquiry_type}: {inq.project_brief}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* TailAdmin User Dropdown */}
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  aria-expanded={userMenuOpen}
                  className="flex cursor-pointer items-center gap-2 text-gray-700 dark:text-gray-300"
                >
                  <span className="size-10 overflow-hidden rounded-full border border-gray-200 bg-gray-100 sm:size-11 dark:border-gray-700 dark:bg-gray-800">
                    <img
                      width={44}
                      height={44}
                      src={
                        content.profile.portraitUrl ||
                        "/images/hero-portrait.png"
                      }
                      alt={content.profile.fullName}
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                  <span className="hidden text-sm font-medium sm:block">
                    {content.profile.fullName}
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      "hidden size-4 text-gray-500 transition-transform duration-200 sm:block dark:text-gray-400",
                      userMenuOpen ? "rotate-180" : "rotate-0"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute inset-e-0 top-13 z-50 w-64 rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-[#1E2635]">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                        {content.profile.fullName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-gray-500 dark:text-gray-400">
                        {content.profile.email}
                      </p>
                    </div>
                    <div className="my-1.5 h-px bg-gray-100 dark:bg-gray-700" />
                    <button
                      type="button"
                      onClick={() => navigateTo("profile")}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                    >
                      <UserCircleIcon className="size-5 text-gray-500 dark:text-gray-400" />
                      <span>Edit Profil</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo("settings")}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                    >
                      <GearIcon className="size-5 text-gray-500 dark:text-gray-400" />
                      <span>Pengaturan &amp; Backup</span>
                    </button>
                    <Link
                      href="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                    >
                      <PageIcon className="size-5 text-gray-500 dark:text-gray-400" />
                      <span>Lihat Website</span>
                    </Link>
                    <div className="my-1.5 h-px bg-gray-100 dark:bg-gray-700" />
                    <button
                      type="button"
                      onClick={() => void onLogout()}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                    >
                      <LogOutIcon className="size-5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Status Toast Banner */}
        {statusBanner && (
          <div className="mx-auto w-full max-w-[1536px] px-4 pt-4 md:px-6">
            <div
              role={statusBanner.type === "error" ? "alert" : "status"}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium",
                statusBanner.type === "error"
                  ? "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
                  : statusBanner.type === "info"
                    ? "border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/15 dark:text-brand-300"
                    : "border-green-200 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/15 dark:text-green-300"
              )}
            >
              <span>{statusBanner.text}</span>
              <button
                type="button"
                onClick={onDismissBanner}
                aria-label="Tutup notifikasi"
                className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                <XIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Main TailAdmin Content Canvas */}
        <main className="mx-auto w-full max-w-[1536px] flex-1 p-4 md:p-6">
          {activeSection === "overview" && (
            <AdminOverview
              content={content}
              storageMode={storageMode}
              inquiryCount={inquiries.length}
              onNavigate={navigateTo}
              onQuickAddProject={() => {
                setActiveSection("projects");
                setQuickProjectTrigger((c) => c + 1);
              }}
              onQuickAddCertificate={() => {
                setActiveSection("certificates");
                setQuickCertTrigger((c) => c + 1);
              }}
            />
          )}

          {activeSection === "analytics" && (
            <AdminAnalyticsPanel onHomeClick={() => navigateTo("overview")} />
          )}

          {activeSection === "projects" && (
            <AdminProjectsManager
              projects={content.projects}
              isSaving={isSaving}
              openCreateTrigger={quickProjectTrigger}
              onHomeClick={() => navigateTo("overview")}
              onSaveProjects={(nextProjects) =>
                onSaveContent(
                  { ...content, projects: nextProjects },
                  "Daftar proyek berhasil diperbarui."
                )
              }
            />
          )}

          {activeSection === "certificates" && (
            <AdminCertificatesManager
              certificates={content.certificates}
              isSaving={isSaving}
              openCreateTrigger={quickCertTrigger}
              onHomeClick={() => navigateTo("overview")}
              onSaveCertificates={(nextCertificates) =>
                onSaveContent(
                  { ...content, certificates: nextCertificates },
                  "Daftar sertifikat berhasil diperbarui."
                )
              }
            />
          )}

          {activeSection === "profile" && (
            <AdminProfileManager
              profile={content.profile}
              isSaving={isSaving}
              onHomeClick={() => navigateTo("overview")}
              onSaveProfile={(nextProfile) =>
                onSaveContent(
                  { ...content, profile: nextProfile },
                  "Profil dan teks Hero berhasil diperbarui."
                )
              }
            />
          )}

          {activeSection === "experience" && (
            <AdminExperienceManager
              internships={content.internships}
              organizations={content.organizations}
              isSaving={isSaving}
              onHomeClick={() => navigateTo("overview")}
              onSaveInternships={(nextInternships) =>
                onSaveContent(
                  { ...content, internships: nextInternships },
                  "Pengalaman magang berhasil diperbarui."
                )
              }
              onSaveOrganizations={(nextOrganizations) =>
                onSaveContent(
                  { ...content, organizations: nextOrganizations },
                  "Data organisasi berhasil diperbarui."
                )
              }
            />
          )}

          {activeSection === "explorations" && (
            <AdminExplorationsManager
              explorations={content.explorations}
              isSaving={isSaving}
              onHomeClick={() => navigateTo("overview")}
              onSaveExplorations={(nextExplorations) =>
                onSaveContent(
                  { ...content, explorations: nextExplorations },
                  "Galeri eksplorasi UI berhasil diperbarui."
                )
              }
            />
          )}

          {activeSection === "workflow" && (
            <AdminWorkflowManager
              timelinePhases={content.timelinePhases}
              principles={content.principles}
              skillGroups={content.skillGroups}
              isSaving={isSaving}
              onHomeClick={() => navigateTo("overview")}
              onSaveTimeline={(nextTimeline) =>
                onSaveContent(
                  { ...content, timelinePhases: nextTimeline },
                  "Timeline cara kerja berhasil diperbarui."
                )
              }
              onSavePrinciples={(nextPrinciples) =>
                onSaveContent(
                  { ...content, principles: nextPrinciples },
                  "Prinsip kerja berhasil diperbarui."
                )
              }
              onSaveSkillGroups={(nextSkills) =>
                onSaveContent(
                  { ...content, skillGroups: nextSkills },
                  "Grup skill berhasil diperbarui."
                )
              }
            />
          )}

          {activeSection === "inquiries" && (
            <AdminInquiriesPanel
              onHomeClick={() => navigateTo("overview")}
              onItemsChange={setInquiries}
            />
          )}

          {activeSection === "settings" && (
            <AdminSettingsPanel
              content={content}
              storageMode={storageMode}
              isSaving={isSaving}
              onHomeClick={() => navigateTo("overview")}
              onImportContent={(imported) =>
                onSaveContent(imported, "Data backup JSON berhasil diimpor.")
              }
              onResetContent={onResetContent}
            />
          )}
        </main>
      </div>
    </div>
  );
}
