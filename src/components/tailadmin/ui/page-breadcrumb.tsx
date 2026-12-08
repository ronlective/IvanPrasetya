"use client";

import type { ReactNode } from "react";
import { ChevronRightIcon } from "@/components/tailadmin/icons";

interface TaPageBreadcrumbProps {
  pageTitle: string;
  subtitle?: string;
  onHomeClick?: () => void;
  actions?: ReactNode;
}

export default function TaPageBreadcrumb({
  pageTitle,
  subtitle,
  onHomeClick,
  actions,
}: TaPageBreadcrumbProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          {pageTitle}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5">
            <li>
              {onHomeClick ? (
                <button
                  type="button"
                  onClick={onHomeClick}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <span>Dashboard</span>
                  <ChevronRightIcon className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                  <span>Dashboard</span>
                  <ChevronRightIcon className="size-4" aria-hidden="true" />
                </span>
              )}
            </li>
            <li className="text-sm font-medium text-gray-800 dark:text-white/90">
              {pageTitle}
            </li>
          </ol>
        </nav>

        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
