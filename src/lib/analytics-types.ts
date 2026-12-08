export type AnalyticsEventType =
  | "page_view"
  | "project_open"
  | "certificate_open"
  | "social_click"
  | "contact_submit";

export type AnalyticsDevice = "desktop" | "tablet" | "mobile";

export type AnalyticsRangeDays = 7 | 14 | 30;

export interface AnalyticsEvent {
  id: string;
  eventType: AnalyticsEventType;
  path: string;
  targetId?: string;
  targetLabel?: string;
  device: AnalyticsDevice;
  referrer: string;
  visitorId: string;
  createdAt: string;
}

export interface DailyAnalyticsPoint {
  dateKey: string;
  label: string;
  pageViews: number;
  interactions: number;
}

export interface RankedAnalyticsItem {
  key: string;
  label: string;
  count: number;
  pct: number;
}

export interface DeviceBreakdownItem {
  device: AnalyticsDevice;
  label: string;
  count: number;
  pct: number;
}

export interface AnalyticsSummary {
  rangeDays: AnalyticsRangeDays;
  totalPageViews: number;
  uniqueVisitors: number;
  totalInteractions: number;
  contactSubmits: number;
  prevPageViews: number;
  dailySeries: DailyAnalyticsPoint[];
  topProjects: RankedAnalyticsItem[];
  topPages: RankedAnalyticsItem[];
  deviceBreakdown: DeviceBreakdownItem[];
  referrerBreakdown: RankedAnalyticsItem[];
  socialClicks: RankedAnalyticsItem[];
  recentEvents: AnalyticsEvent[];
}

export const VALID_ANALYTICS_EVENT_TYPES: AnalyticsEventType[] = [
  "page_view",
  "project_open",
  "certificate_open",
  "social_click",
  "contact_submit",
];

const ID_MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function toIndonesianShortLabel(date: Date): string {
  return `${date.getDate()} ${ID_MONTHS_SHORT[date.getMonth()]}`;
}

function isInteractionEvent(type: AnalyticsEventType): boolean {
  return (
    type === "project_open" ||
    type === "certificate_open" ||
    type === "social_click"
  );
}

export function computeAnalyticsSummary(
  events: AnalyticsEvent[],
  rangeDays: AnalyticsRangeDays = 7
): AnalyticsSummary {
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const rangeStart = new Date(startOfToday);
  rangeStart.setDate(rangeStart.getDate() - (rangeDays - 1));

  const prevStart = new Date(rangeStart);
  prevStart.setDate(prevStart.getDate() - rangeDays);

  const dayMap = new Map<string, DailyAnalyticsPoint>();
  const dailySeries: DailyAnalyticsPoint[] = [];

  for (let i = 0; i < rangeDays; i++) {
    const d = new Date(rangeStart);
    d.setDate(rangeStart.getDate() + i);
    const key = toLocalDateKey(d);
    const point: DailyAnalyticsPoint = {
      dateKey: key,
      label: toIndonesianShortLabel(d),
      pageViews: 0,
      interactions: 0,
    };
    dayMap.set(key, point);
    dailySeries.push(point);
  }

  let totalPageViews = 0;
  let totalInteractions = 0;
  let contactSubmits = 0;
  let prevPageViews = 0;

  const visitorSet = new Set<string>();
  const projectMap = new Map<string, { label: string; count: number }>();
  const pageMap = new Map<string, number>();
  const deviceCounts: Record<AnalyticsDevice, number> = {
    desktop: 0,
    mobile: 0,
    tablet: 0,
  };
  const referrerMap = new Map<string, number>();
  const socialMap = new Map<string, number>();
  const inRangeEvents: AnalyticsEvent[] = [];

  for (const event of events) {
    const parsed = new Date(event.createdAt);
    if (Number.isNaN(parsed.getTime())) continue;

    if (parsed >= prevStart && parsed < rangeStart) {
      if (event.eventType === "page_view") {
        prevPageViews += 1;
      }
      continue;
    }

    if (parsed < rangeStart) continue;

    inRangeEvents.push(event);
    visitorSet.add(event.visitorId);

    const dayKey = toLocalDateKey(parsed);
    const dayBucket = dayMap.get(dayKey);

    if (event.eventType === "page_view") {
      totalPageViews += 1;
      if (dayBucket) dayBucket.pageViews += 1;

      const cleanPath = event.path || "/";
      pageMap.set(cleanPath, (pageMap.get(cleanPath) ?? 0) + 1);

      const dev = event.device in deviceCounts ? event.device : "desktop";
      deviceCounts[dev] += 1;

      const ref = event.referrer || "Direct";
      referrerMap.set(ref, (referrerMap.get(ref) ?? 0) + 1);
    } else if (isInteractionEvent(event.eventType)) {
      totalInteractions += 1;
      if (dayBucket) dayBucket.interactions += 1;

      if (event.eventType === "project_open") {
        const key = event.targetId || event.targetLabel || "unknown";
        const label = event.targetLabel || event.targetId || "Proyek";
        const existing = projectMap.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          projectMap.set(key, { label, count: 1 });
        }
      } else if (event.eventType === "social_click") {
        const label = event.targetLabel || event.targetId || "Sosial Media";
        socialMap.set(label, (socialMap.get(label) ?? 0) + 1);
      }
    } else if (event.eventType === "contact_submit") {
      contactSubmits += 1;
    }
  }

  // Top projects
  const sortedProjects = Array.from(projectMap.entries())
    .map(([key, val]) => ({ key, label: val.label, count: val.count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const maxProj = sortedProjects[0]?.count || 1;
  const topProjects: RankedAnalyticsItem[] = sortedProjects.map((p) => ({
    ...p,
    pct: Math.round((p.count / maxProj) * 100),
  }));

  // Top pages
  const sortedPages = Array.from(pageMap.entries())
    .map(([key, count]) => ({
      key,
      label: key === "/" ? "Beranda (/)" : key,
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const topPages: RankedAnalyticsItem[] = sortedPages.map((p) => ({
    ...p,
    pct: totalPageViews > 0 ? Math.round((p.count / totalPageViews) * 100) : 0,
  }));

  // Device breakdown (based on page_view events, or all in-range events if no page_view yet)
  const totalDeviceViews =
    deviceCounts.desktop + deviceCounts.mobile + deviceCounts.tablet;
  const deviceBreakdown: DeviceBreakdownItem[] = (
    [
      { device: "desktop", label: "Desktop" },
      { device: "mobile", label: "Mobile" },
      { device: "tablet", label: "Tablet" },
    ] as const
  ).map((d) => ({
    device: d.device,
    label: d.label,
    count: deviceCounts[d.device],
    pct:
      totalDeviceViews > 0
        ? Math.round((deviceCounts[d.device] / totalDeviceViews) * 100)
        : 0,
  }));

  // Referrer breakdown
  const sortedReferrers = Array.from(referrerMap.entries())
    .map(([key, count]) => ({ key, label: key, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const referrerBreakdown: RankedAnalyticsItem[] = sortedReferrers.map((r) => ({
    ...r,
    pct: totalPageViews > 0 ? Math.round((r.count / totalPageViews) * 100) : 0,
  }));

  // Social clicks
  const totalSocialClicks = Array.from(socialMap.values()).reduce(
    (acc, n) => acc + n,
    0
  );
  const socialClicks: RankedAnalyticsItem[] = Array.from(socialMap.entries())
    .map(([key, count]) => ({
      key,
      label: key,
      count,
      pct:
        totalSocialClicks > 0
          ? Math.round((count / totalSocialClicks) * 100)
          : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const recentEvents = [...inRangeEvents]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 15);

  return {
    rangeDays,
    totalPageViews,
    uniqueVisitors: visitorSet.size,
    totalInteractions,
    contactSubmits,
    prevPageViews,
    dailySeries,
    topProjects,
    topPages,
    deviceBreakdown,
    referrerBreakdown,
    socialClicks,
    recentEvents,
  };
}
