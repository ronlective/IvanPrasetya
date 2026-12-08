"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TaMetricCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  badge?: ReactNode;
  subtitle?: string;
  onClick?: () => void;
  className?: string;
}

export default function TaMetricCard({
  icon,
  title,
  value,
  badge,
  subtitle,
  onClick,
  className,
}: TaMetricCardProps) {
  const content = (
    <>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-white/90 [&>svg]:size-6">
        {icon}
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {title}
          </span>
          <h4 className="mt-2 text-title-sm font-bold text-gray-800 dark:text-white/90">
            {value}
          </h4>
          {subtitle && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {subtitle}
            </p>
          )}
        </div>

        {badge && <div className="shrink-0">{badge}</div>}
      </div>
    </>
  );

  const cardClasses = cn(
    "rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/[0.03]",
    onClick &&
      "w-full cursor-pointer text-left transition-colors hover:border-brand-300 dark:hover:border-brand-500/40",
    className
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cardClasses}>
        {content}
      </button>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}
