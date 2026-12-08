"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const baseFieldClass =
  "w-full min-w-0 rounded-[10px] border border-gray-300 bg-white px-4 py-2.5 text-sm font-normal text-gray-800 shadow-theme-xs outline-hidden transition-colors placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/20 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100/50 disabled:text-gray-400 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500 dark:focus:border-brand-500/40";

function TaLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300",
        className
      )}
      {...props}
    />
  );
}

function TaInput({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(baseFieldClass, "h-11", className)}
      {...props}
    />
  );
}

function TaTextarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(baseFieldClass, "min-h-[88px] resize-y", className)}
      {...props}
    />
  );
}

function TaSelect({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(baseFieldClass, "h-11 cursor-pointer", className)}
      {...props}
    />
  );
}

export { TaInput, TaLabel, TaSelect, TaTextarea };
