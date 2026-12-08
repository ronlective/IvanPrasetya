"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackPortfolioEvent } from "@/lib/analytics-client";

export default function PortfolioAnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    void trackPortfolioEvent({
      eventType: "page_view",
      path: pathname,
    });
  }, [pathname]);

  return null;
}
