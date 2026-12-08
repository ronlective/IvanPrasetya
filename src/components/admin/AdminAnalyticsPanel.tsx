"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BarChartIcon,
  EnvelopeIcon,
  EyeIcon,
  FolderIcon,
  LinkIcon,
  PieChartIcon,
  RegenerateIcon,
  TrashBinIcon,
  UsersIcon,
} from "@/components/tailadmin/icons";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import TaComponentCard from "@/components/tailadmin/ui/component-card";
import TaMetricCard from "@/components/tailadmin/ui/metric-card";
import TaModal from "@/components/tailadmin/ui/modal";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import {
  TaTable,
  TaTableBody,
  TaTableCell,
  TaTableHeader,
  TaTableRow,
} from "@/components/tailadmin/ui/table";
import { LOCAL_ANALYTICS_STORAGE_KEY } from "@/lib/analytics-client";
import {
  type AnalyticsEvent,
  type AnalyticsEventType,
  type AnalyticsRangeDays,
  type AnalyticsSummary,
  computeAnalyticsSummary,
} from "@/lib/analytics-types";
import type { StorageMode } from "@/lib/portfolio-storage";
import { cn } from "@/lib/utils";

interface AdminAnalyticsPanelProps {
  onHomeClick: () => void;
}

type ChartSeriesTab = "overview" | "views" | "interactions";

const RANGE_OPTIONS: { value: AnalyticsRangeDays; label: string }[] = [
  { value: 7, label: "7 Hari" },
  { value: 14, label: "14 Hari" },
  { value: 30, label: "30 Hari" },
];

const EVENT_BADGE_MAP: Record<
  AnalyticsEventType,
  {
    label: string;
    color: "primary" | "success" | "info" | "warning" | "gray";
  }
> = {
  page_view: { label: "Page View", color: "primary" },
  project_open: { label: "Buka Proyek", color: "info" },
  certificate_open: { label: "Buka Sertifikat", color: "success" },
  social_click: { label: "Klik Sosial", color: "warning" },
  contact_submit: { label: "Kirim Pesan", color: "success" },
};

const DEVICE_COLORS: Record<string, string> = {
  desktop: "#465FFF",
  mobile: "#9CB9FF",
  tablet: "#3641F5",
};

function formatTimeShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminAnalyticsPanel({
  onHomeClick,
}: AdminAnalyticsPanelProps) {
  const [rangeDays, setRangeDays] = useState<AnalyticsRangeDays>(7);
  const [chartTab, setChartTab] = useState<ChartSeriesTab>("overview");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [storageMode, setStorageMode] = useState<StorageMode>("local-file");
  const [rawEvents, setRawEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  const loadAnalytics = useCallback(async (days: AnalyticsRangeDays) => {
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch(`/api/admin/analytics?days=${days}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error("Failed to fetch analytics");
      }
      const data = (await response.json()) as {
        ok?: boolean;
        storageMode?: StorageMode;
        events?: AnalyticsEvent[];
      };

      const mode = data.storageMode ?? "default";
      setStorageMode(mode);

      let serverEvents = Array.isArray(data.events) ? data.events : [];
      if (mode === "default") {
        try {
          const localRaw = window.localStorage.getItem(
            LOCAL_ANALYTICS_STORAGE_KEY
          );
          if (localRaw) {
            const localParsed = JSON.parse(localRaw) as AnalyticsEvent[];
            if (Array.isArray(localParsed) && localParsed.length > 0) {
              const seen = new Set(serverEvents.map((e) => e.id));
              serverEvents = [
                ...serverEvents,
                ...localParsed.filter((e) => !seen.has(e.id)),
              ];
            }
          }
        } catch {
          // Ignore malformed localStorage
        }
      }

      setRawEvents(serverEvents);
    } catch {
      setErrorMsg("Gagal memuat data analytics. Coba muat ulang.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalytics(rangeDays);
  }, [rangeDays, loadAnalytics]);

  const summary: AnalyticsSummary = useMemo(
    () => computeAnalyticsSummary(rawEvents, rangeDays),
    [rawEvents, rangeDays]
  );

  const handleClearAnalytics = async () => {
    setClearing(true);
    try {
      const response = await fetch("/api/admin/analytics", {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Delete failed");
      }
      try {
        window.localStorage.removeItem(LOCAL_ANALYTICS_STORAGE_KEY);
      } catch {
        // Ignore storage error
      }
      setRawEvents([]);
      setConfirmClearOpen(false);
    } catch {
      setErrorMsg("Gagal mereset data analytics.");
    } finally {
      setClearing(false);
    }
  };

  // Compute real delta vs previous period only when prevPageViews > 0
  const hasPrevDelta = summary.prevPageViews > 0;
  const deltaPct = hasPrevDelta
    ? Math.round(
        ((summary.totalPageViews - summary.prevPageViews) /
          summary.prevPageViews) *
          100
      )
    : 0;

  // Area chart SVG geometry
  const chartW = 720;
  const chartH = 240;
  const padL = 34;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const seriesPoints = summary.dailySeries;
  const maxY = Math.max(
    4,
    ...seriesPoints.map((d) => {
      if (chartTab === "views") return d.pageViews;
      if (chartTab === "interactions") return d.interactions;
      return Math.max(d.pageViews, d.interactions);
    })
  );
  // Round maxY up to a clean multiple of 4 for 4 horizontal gridlines
  const yCeiling = Math.ceil(maxY / 4) * 4;

  const coords = seriesPoints.map((pt, i) => {
    const x =
      seriesPoints.length > 1
        ? padL + (i / (seriesPoints.length - 1)) * plotW
        : padL + plotW / 2;
    const yViews = padT + plotH - (pt.pageViews / yCeiling) * plotH;
    const yInter = padT + plotH - (pt.interactions / yCeiling) * plotH;
    return { x, yViews, yInter, ...pt };
  });

  const buildLinePath = (pts: Array<{ x: number; y: number }>) =>
    pts
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");

  const buildAreaPath = (pts: Array<{ x: number; y: number }>) => {
    if (pts.length === 0) return "";
    const baseline = padT + plotH;
    const line = buildLinePath(pts);
    return `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${baseline} L ${pts[0].x.toFixed(1)} ${baseline} Z`;
  };

  const viewsLinePath = buildLinePath(
    coords.map((c) => ({ x: c.x, y: c.yViews }))
  );
  const viewsAreaPath = buildAreaPath(
    coords.map((c) => ({ x: c.x, y: c.yViews }))
  );
  const interLinePath = buildLinePath(
    coords.map((c) => ({ x: c.x, y: c.yInter }))
  );
  const interAreaPath = buildAreaPath(
    coords.map((c) => ({ x: c.x, y: c.yInter }))
  );

  const labelStep = rangeDays === 30 ? 5 : rangeDays === 14 ? 2 : 1;
  const activePoint =
    hoveredIdx !== null && coords[hoveredIdx] ? coords[hoveredIdx] : null;

  // Device Donut SVG geometry
  const totalDeviceCount = summary.deviceBreakdown.reduce(
    (sum, d) => sum + d.count,
    0
  );
  const donutRadius = 42;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let accumulatedFraction = 0;
  const donutSegments = summary.deviceBreakdown.map((item) => {
    const fraction = totalDeviceCount > 0 ? item.count / totalDeviceCount : 0;
    const dashLength = fraction * donutCircumference;
    const dashOffset = -accumulatedFraction * donutCircumference;
    accumulatedFraction += fraction;
    return {
      ...item,
      color: DEVICE_COLORS[item.device] || "#465FFF",
      dashArray: `${dashLength} ${donutCircumference}`,
      dashOffset,
    };
  });

  const hasAnyEvents =
    summary.totalPageViews > 0 ||
    summary.totalInteractions > 0 ||
    summary.contactSubmits > 0;

  return (
    <div className="space-y-6">
      <TaPageBreadcrumb
        pageTitle="Analytics"
        subtitle={`Statistik kunjungan dan interaksi portofolio (${
          storageMode === "supabase"
            ? "Supabase Cloud"
            : storageMode === "local-file"
              ? "File JSON Lokal"
              : "Browser Lokal"
        })`}
        onHomeClick={onHomeClick}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <TaButton
              variant="outline"
              size="sm"
              disabled={loading}
              onClick={() => void loadAnalytics(rangeDays)}
            >
              <RegenerateIcon className="size-4" aria-hidden="true" />
              <span>{loading ? "Memuat..." : "Muat Ulang"}</span>
            </TaButton>
            <TaButton
              variant="outline"
              size="sm"
              disabled={rawEvents.length === 0}
              onClick={() => setConfirmClearOpen(true)}
              className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              <TrashBinIcon className="size-4" aria-hidden="true" />
              <span>Reset Data</span>
            </TaButton>
          </div>
        }
      />

      {/* Range Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <BarChartIcon
            className="size-5 text-brand-500 dark:text-brand-400"
            aria-hidden="true"
          />
          <span className="font-medium">Rentang Waktu Statistik</span>
        </div>

        <div
          role="group"
          aria-label="Pilih rentang hari analytics"
          className="inline-flex items-center gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-900"
        >
          {RANGE_OPTIONS.map((opt) => {
            const active = rangeDays === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setRangeDays(opt.value)}
                className={cn(
                  "min-h-[34px] cursor-pointer rounded-md px-3 text-xs font-medium transition-colors",
                  active
                    ? "bg-white text-gray-900 shadow-theme-xs dark:bg-gray-800 dark:text-white"
                    : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300"
        >
          <span>{errorMsg}</span>
          <TaButton
            variant="outline"
            size="xs"
            onClick={() => void loadAnalytics(rangeDays)}
          >
            Coba Lagi
          </TaButton>
        </div>
      )}

      {/* 4 Official TailAdmin KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        <TaMetricCard
          icon={<EyeIcon aria-hidden="true" />}
          title="Total Page Views"
          value={loading ? "..." : summary.totalPageViews}
          subtitle={`${rangeDays} hari terakhir`}
          badge={
            hasPrevDelta ? (
              <TaBadge
                color={deltaPct >= 0 ? "success" : "error"}
                size="sm"
              >
                {deltaPct >= 0 ? (
                  <ArrowUpIcon className="size-3" aria-hidden="true" />
                ) : (
                  <ArrowDownIcon className="size-3" aria-hidden="true" />
                )}
                {deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`}
              </TaBadge>
            ) : (
              <TaBadge color="primary" size="sm">
                Real-time
              </TaBadge>
            )
          }
        />

        <TaMetricCard
          icon={<UsersIcon aria-hidden="true" />}
          title="Pengunjung Unik"
          value={loading ? "..." : summary.uniqueVisitors}
          subtitle="Sesi browser unik"
          badge={
            <TaBadge color="info" size="sm">
              Anonim
            </TaBadge>
          }
        />

        <TaMetricCard
          icon={<FolderIcon aria-hidden="true" />}
          title="Interaksi Konten"
          value={loading ? "..." : summary.totalInteractions}
          subtitle="Proyek, sertifikat & sosial"
          badge={
            <TaBadge color="primary" size="sm">
              Klik Aktif
            </TaBadge>
          }
        />

        <TaMetricCard
          icon={<EnvelopeIcon aria-hidden="true" />}
          title="Pesan Terkirim"
          value={loading ? "..." : summary.contactSubmits}
          subtitle="Konversi form kontak"
          badge={
            <TaBadge
              color={summary.contactSubmits > 0 ? "success" : "gray"}
              size="sm"
            >
              Konversi
            </TaBadge>
          }
        />
      </div>

      {/* Honest Empty State Prompt when zero visits recorded */}
      {!loading && !hasAnyEvents && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-base font-semibold text-gray-800 dark:text-white/90">
            Belum ada aktivitas pengunjung tercatat pada rentang {rangeDays} hari
          </p>
          <p className="mx-auto mt-1.5 max-w-lg text-sm text-gray-500 dark:text-gray-400">
            Kunjungi halaman portofolio utama atau klik proyek dan sertifikat di
            sana untuk melihat metrik real-time masuk secara otomatis di sini.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs transition-colors hover:bg-brand-600"
            >
              <span>Kunjungi Portofolio</span>
              <LinkIcon className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Official TailAdmin Statistics Area Chart */}
      <div className="rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Tren Kunjungan &amp; Interaksi Harian
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Perbandingan page view dan interaksi pengguna dalam {rangeDays}{" "}
              hari terakhir
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih seri grafik"
            className="inline-flex w-fit items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900"
          >
            {(
              [
                { id: "overview", label: "Ringkasan" },
                { id: "views", label: "Page Views" },
                { id: "interactions", label: "Interaksi" },
              ] as const
            ).map((tab) => {
              const active = chartTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChartTab(tab.id)}
                  className={cn(
                    "min-h-[34px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-white text-gray-900 shadow-theme-xs dark:bg-gray-800 dark:text-white"
                      : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive SVG Area Chart */}
        <div className="relative w-full overflow-x-auto">
          <div className="min-w-[540px]">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="h-[240px] w-full overflow-visible"
              role="img"
              aria-label="Grafik area page views dan interaksi harian"
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <defs>
                <linearGradient id="taAreaViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#465FFF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#465FFF" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="taAreaInter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9CB9FF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#9CB9FF" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-Axis Ticks */}
              {[0, 1, 2, 3, 4].map((step) => {
                const value = Math.round((yCeiling / 4) * (4 - step));
                const y = padT + (step / 4) * plotH;
                return (
                  <g key={step}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-gray-100 dark:text-gray-800"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-gray-400 text-[11px]"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              {/* Area + Line: Page Views */}
              {(chartTab === "overview" || chartTab === "views") && (
                <>
                  <path d={viewsAreaPath} fill="url(#taAreaViews)" />
                  <path
                    d={viewsLinePath}
                    fill="none"
                    stroke="#465FFF"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Area + Line: Interactions */}
              {(chartTab === "overview" || chartTab === "interactions") && (
                <>
                  <path d={interAreaPath} fill="url(#taAreaInter)" />
                  <path
                    d={interLinePath}
                    fill="none"
                    stroke="#9CB9FF"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Hover Vertical Line & Dots */}
              {activePoint && (
                <g>
                  <line
                    x1={activePoint.x}
                    y1={padT}
                    x2={activePoint.x}
                    y2={padT + plotH}
                    stroke="#9CB9FF"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {(chartTab === "overview" || chartTab === "views") && (
                    <circle
                      cx={activePoint.x}
                      cy={activePoint.yViews}
                      r="5"
                      fill="#465FFF"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  )}
                  {(chartTab === "overview" ||
                    chartTab === "interactions") && (
                    <circle
                      cx={activePoint.x}
                      cy={activePoint.yInter}
                      r="5"
                      fill="#9CB9FF"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  )}
                </g>
              )}

              {/* X-Axis Labels + Invisible Hover Hit Zones */}
              {coords.map((c, idx) => {
                const showLabel =
                  idx % labelStep === 0 || idx === coords.length - 1;
                const sliceW =
                  coords.length > 1 ? plotW / (coords.length - 1) : plotW;
                return (
                  <g key={c.dateKey}>
                    {showLabel && (
                      <text
                        x={c.x}
                        y={chartH - 6}
                        textAnchor="middle"
                        className="fill-gray-500 text-[11px] dark:fill-gray-400"
                      >
                        {c.label}
                      </text>
                    )}
                    <rect
                      x={c.x - sliceW / 2}
                      y={padT}
                      width={sliceW}
                      height={plotH + padB}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      tabIndex={0}
                      aria-label={`${c.label}: ${c.pageViews} page views, ${c.interactions} interaksi`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Legend & Active Tooltip Summary */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3 text-xs dark:border-gray-800">
              <div className="flex items-center gap-4">
                {(chartTab === "overview" || chartTab === "views") && (
                  <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                    <span className="size-2.5 rounded-full bg-brand-500" />
                    Page Views
                  </span>
                )}
                {(chartTab === "overview" || chartTab === "interactions") && (
                  <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                    <span className="size-2.5 rounded-full bg-brand-300" />
                    Interaksi
                  </span>
                )}
              </div>

              {activePoint ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 font-medium text-gray-800 shadow-theme-xs dark:border-gray-700 dark:bg-gray-900 dark:text-white/90">
                  {activePoint.label}:{" "}
                  <span className="text-brand-500 dark:text-brand-400">
                    {activePoint.pageViews} views
                  </span>{" "}
                  &middot; {activePoint.interactions} interaksi
                </div>
              ) : (
                <span className="text-gray-400 dark:text-gray-500">
                  Arahkan kursor ke grafik untuk melihat angka harian
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Middle 12-Column Grid: Top Projects/Pages + Device/Referrers/Social */}
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 xl:col-span-7">
          <TaComponentCard
            title="Proyek & Halaman Terpopuler"
            desc="Konten yang paling sering dibuka oleh pengunjung"
          >
            <div className="space-y-6">
              {/* Top Projects */}
              <div>
                <h4 className="mb-3 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Proyek Paling Sering Dibuka
                </h4>
                {summary.topProjects.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Belum ada klik detail proyek dalam {rangeDays} hari
                    terakhir.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {summary.topProjects.map((proj) => (
                      <div key={proj.key} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-medium">
                          <span className="truncate text-gray-800 dark:text-white/90">
                            {proj.label}
                          </span>
                          <span className="shrink-0 text-gray-500 dark:text-gray-400">
                            {proj.count} klik
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                          <div
                            className="h-full rounded-full bg-brand-500"
                            style={{ width: `${proj.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Top Pages */}
              <div className="border-t border-gray-100 pt-5 dark:border-gray-800">
                <h4 className="mb-3 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Halaman Dikunjungi
                </h4>
                {summary.topPages.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Belum ada data kunjungan halaman.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {summary.topPages.map((pg) => (
                      <div
                        key={pg.key}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-gray-800 dark:text-white/90">
                            {pg.label}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {pg.count} views
                          </p>
                        </div>
                        <div className="flex w-36 items-center gap-2.5">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                            <div
                              className="h-full rounded-full bg-brand-500"
                              style={{ width: `${pg.pct}%` }}
                            />
                          </div>
                          <span className="w-9 text-end text-xs font-semibold text-gray-700 dark:text-gray-300">
                            {pg.pct}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TaComponentCard>
        </div>

        <div className="col-span-12 xl:col-span-5">
          <TaComponentCard
            title="Perangkat, Sumber & Sosial"
            desc="Distribusi perangkat, asal kunjungan, dan klik tautan sosial"
            action={
              <PieChartIcon
                className="size-5 text-brand-500 dark:text-brand-400"
                aria-hidden="true"
              />
            }
          >
            <div className="space-y-6">
              {/* Donut + Device Breakdown */}
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="relative size-28 shrink-0">
                  <svg
                    viewBox="0 0 110 110"
                    className="size-full -rotate-90"
                    aria-label="Distribusi perangkat pengunjung"
                  >
                    <circle
                      cx="55"
                      cy="55"
                      r={donutRadius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="14"
                      className="text-gray-100 dark:text-gray-800"
                    />
                    {totalDeviceCount > 0 &&
                      donutSegments.map(
                        (seg) =>
                          seg.count > 0 && (
                            <circle
                              key={seg.device}
                              cx="55"
                              cy="55"
                              r={donutRadius}
                              fill="none"
                              stroke={seg.color}
                              strokeWidth="14"
                              strokeDasharray={seg.dashArray}
                              strokeDashoffset={seg.dashOffset}
                            />
                          )
                      )}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-base font-bold text-gray-800 dark:text-white/90">
                      {totalDeviceCount}
                    </span>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400">
                      Views
                    </span>
                  </div>
                </div>

                <div className="w-full flex-1 space-y-2.5">
                  {summary.deviceBreakdown.map((dev) => (
                    <div
                      key={dev.device}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-gray-700 dark:text-gray-300">
                        <span
                          className="size-2.5 rounded-full"
                          style={{
                            backgroundColor:
                              DEVICE_COLORS[dev.device] || "#465FFF",
                          }}
                        />
                        {dev.label}
                      </span>
                      <span className="font-semibold text-gray-800 dark:text-white/90">
                        {dev.count} ({dev.pct}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Referrer Breakdown */}
              <div className="border-t border-gray-100 pt-4 dark:border-gray-800">
                <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Sumber Kunjungan
                </h4>
                {summary.referrerBreakdown.length === 0 ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Belum ada data referrer.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {summary.referrerBreakdown.map((ref) => (
                      <TaBadge key={ref.key} color="gray" size="default">
                        {ref.label}: {ref.count} ({ref.pct}%)
                      </TaBadge>
                    ))}
                  </div>
                )}
              </div>

              {/* Social Clicks */}
              <div className="border-t border-gray-100 pt-4 dark:border-gray-800">
                <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Klik Tautan Sosial
                </h4>
                {summary.socialClicks.length === 0 ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Belum ada klik tautan sosial media.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {summary.socialClicks.map((soc) => (
                      <TaBadge key={soc.key} color="primary" size="default">
                        {soc.label}: {soc.count}
                      </TaBadge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TaComponentCard>
        </div>
      </div>

      {/* Bottom Full-Width TailAdmin Table: Recent Events */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pt-4 pb-3 sm:px-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Log Aktivitas Pengunjung Terbaru
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              15 aktivitas nyata terakhir pada portofolio publik
            </p>
          </div>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Total tersimpan: {rawEvents.length} event
          </span>
        </div>

        {summary.recentEvents.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Belum ada aktivitas tercatat dalam {rangeDays} hari terakhir.
          </p>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <TaTable>
              <TaTableHeader className="border-y border-gray-100 dark:border-gray-800">
                <TaTableRow>
                  <TaTableCell
                    isHeader
                    className="py-3 pe-4 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Waktu
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 pe-4 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Tipe Event
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 pe-4 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Halaman / Target
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 pe-4 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Perangkat
                  </TaTableCell>
                  <TaTableCell
                    isHeader
                    className="py-3 text-end text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    Sumber
                  </TaTableCell>
                </TaTableRow>
              </TaTableHeader>
              <TaTableBody className="divide-y divide-gray-100 dark:divide-gray-800">
                {summary.recentEvents.map((ev) => {
                  const badgeMeta = EVENT_BADGE_MAP[ev.eventType] ?? {
                    label: ev.eventType,
                    color: "gray" as const,
                  };
                  return (
                    <TaTableRow key={ev.id}>
                      <TaTableCell className="py-3 pe-4 text-xs whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {formatTimeShort(ev.createdAt)}
                      </TaTableCell>
                      <TaTableCell className="py-3 pe-4">
                        <TaBadge color={badgeMeta.color} size="sm">
                          {badgeMeta.label}
                        </TaBadge>
                      </TaTableCell>
                      <TaTableCell className="py-3 pe-4 text-sm text-gray-800 dark:text-white/90">
                        {ev.targetLabel ? (
                          <span>
                            {ev.targetLabel}{" "}
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              ({ev.path})
                            </span>
                          </span>
                        ) : (
                          ev.path
                        )}
                      </TaTableCell>
                      <TaTableCell className="py-3 pe-4 text-xs capitalize text-gray-600 dark:text-gray-300">
                        {ev.device}
                      </TaTableCell>
                      <TaTableCell className="py-3 text-end text-xs text-gray-500 dark:text-gray-400">
                        {ev.referrer}
                      </TaTableCell>
                    </TaTableRow>
                  );
                })}
              </TaTableBody>
            </TaTable>
          </div>
        )}
      </div>

      {/* Confirm Reset Analytics Modal */}
      <TaModal
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        title="Reset Data Analytics?"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Seluruh log kunjungan dan interaksi yang tercatat akan dihapus
          permanen. Tindakan ini tidak memengaruhi data proyek atau sertifikat.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <TaButton
            variant="outline"
            onClick={() => setConfirmClearOpen(false)}
          >
            Batal
          </TaButton>
          <TaButton
            variant="destructive"
            disabled={clearing}
            onClick={() => void handleClearAnalytics()}
          >
            {clearing ? "Mereset..." : "Ya, Reset"}
          </TaButton>
        </div>
      </TaModal>
    </div>
  );
}
