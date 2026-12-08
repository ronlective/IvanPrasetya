"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const taButtonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:outline-hidden active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 focus-visible:ring-3 focus-visible:ring-brand-500/20 disabled:bg-brand-200 disabled:text-white dark:bg-brand-500 dark:hover:bg-brand-600 dark:disabled:bg-brand-800 dark:disabled:text-brand-400",
        outline:
          "border-gray-300 bg-white text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 focus-visible:ring-3 focus-visible:ring-gray-300/50 disabled:border-gray-200 disabled:bg-white disabled:text-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white dark:disabled:border-gray-800 dark:disabled:bg-gray-900 dark:disabled:text-gray-600",
        ghost:
          "border-none bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-800 focus-visible:ring-3 focus-visible:ring-gray-300/50 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white",
        destructive:
          "bg-red-500 text-white shadow-theme-xs hover:bg-red-600 focus-visible:ring-3 focus-visible:ring-red-500/20 disabled:bg-red-200 disabled:text-white dark:bg-red-500 dark:hover:bg-red-600 dark:disabled:bg-red-950 dark:disabled:text-red-400",
        link: "h-auto! p-0! font-normal text-brand-500 underline-offset-4 hover:underline dark:text-brand-400",
      },
      size: {
        default:
          "h-11 gap-2 rounded-[10px] px-4 py-2.5 [&:has(>svg:first-child)]:ps-3 [&:has(>svg:last-child)]:pe-3",
        xs: "h-8 gap-1.5 rounded-lg px-3 py-1.5 text-xs [&:has(>svg:first-child)]:ps-2.5 [&:has(>svg:last-child)]:pe-2.5",
        sm: "h-10 gap-1.5 rounded-lg px-3.5 py-2 text-xs [&:has(>svg:first-child)]:ps-3 [&:has(>svg:last-child)]:pe-3",
        lg: "h-12 gap-2 rounded-[10px] px-5 py-3 [&:has(>svg:first-child)]:ps-4 [&:has(>svg:last-child)]:pe-4",
        icon: "size-11 rounded-[10px]",
        "icon-sm": "size-9 rounded-lg",
        "icon-lg": "size-11 rounded-[10px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function TaButton({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof taButtonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="ta-button"
      className={cn(taButtonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { TaButton, taButtonVariants };
