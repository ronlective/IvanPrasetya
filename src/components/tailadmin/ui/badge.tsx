import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const taBadgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 font-medium whitespace-nowrap transition-colors select-none [&>svg]:pointer-events-none [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        light: "",
        solid: "",
        ghost: "bg-transparent",
      },
      color: {
        primary: "",
        success: "",
        error: "",
        warning: "",
        info: "",
        gray: "",
      },
      size: {
        sm: "h-5.5 rounded-lg px-2 py-0.5 text-xs [&>svg]:size-3",
        default: "h-6 rounded-lg px-2.5 py-0.5 text-xs [&>svg]:size-3.5",
        lg: "h-7 rounded-[10px] px-3 py-1 text-sm [&>svg]:size-3.5",
      },
    },
    compoundVariants: [
      {
        variant: "ghost",
        className: "px-0 py-0",
      },
      {
        variant: "light",
        color: "primary",
        className:
          "bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400",
      },
      {
        variant: "solid",
        color: "primary",
        className: "bg-brand-500 text-white",
      },
      {
        variant: "ghost",
        color: "primary",
        className: "text-brand-500 dark:text-brand-400",
      },
      {
        variant: "light",
        color: "success",
        className:
          "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-400",
      },
      {
        variant: "solid",
        color: "success",
        className: "bg-green-600 text-white",
      },
      {
        variant: "ghost",
        color: "success",
        className: "text-green-700 dark:text-green-400",
      },
      {
        variant: "light",
        color: "error",
        className:
          "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400",
      },
      {
        variant: "solid",
        color: "error",
        className: "bg-red-600 text-white",
      },
      {
        variant: "ghost",
        color: "error",
        className: "text-red-600 dark:text-red-400",
      },
      {
        variant: "light",
        color: "warning",
        className:
          "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
      },
      {
        variant: "solid",
        color: "warning",
        className: "bg-amber-500 text-white",
      },
      {
        variant: "ghost",
        color: "warning",
        className: "text-amber-700 dark:text-amber-400",
      },
      {
        variant: "light",
        color: "info",
        className:
          "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400",
      },
      {
        variant: "solid",
        color: "info",
        className: "bg-sky-600 text-white",
      },
      {
        variant: "ghost",
        color: "info",
        className: "text-sky-600 dark:text-sky-400",
      },
      {
        variant: "light",
        color: "gray",
        className:
          "bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-white/80",
      },
      {
        variant: "solid",
        color: "gray",
        className: "bg-gray-700 text-white",
      },
      {
        variant: "ghost",
        color: "gray",
        className: "text-gray-700 dark:text-gray-300",
      },
    ],
    defaultVariants: {
      variant: "light",
      color: "primary",
      size: "default",
    },
  }
);

export interface TaBadgeProps
  extends Omit<ComponentProps<"span">, "color">,
    VariantProps<typeof taBadgeVariants> {}

function TaBadge({
  className,
  variant = "light",
  color = "primary",
  size = "default",
  ...props
}: TaBadgeProps) {
  return (
    <span
      data-slot="ta-badge"
      className={cn(taBadgeVariants({ variant, color, size }), className)}
      {...props}
    />
  );
}

export { TaBadge, taBadgeVariants };
