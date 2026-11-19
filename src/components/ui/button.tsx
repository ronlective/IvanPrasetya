"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_10px_24px_rgba(0,65,232,0.2)] hover:bg-[#0035BF]",
        outline:
          "border-[#383838]/55 bg-background text-[#383838] hover:border-primary hover:bg-primary hover:text-primary-foreground",
        subtle:
          "border-border bg-background text-foreground hover:border-primary hover:text-primary",
        inverse:
          "rounded-xl bg-white font-bold text-[#1752E9] hover:bg-accent",
        "dark-outline":
          "border-white/65 bg-black/35 text-white hover:border-white hover:bg-white hover:text-[#202020]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground",
        ghost:
          "hover:bg-accent hover:text-accent-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-[44px] gap-2 px-6 text-[14.5px]",
        sm: "min-h-[38px] gap-1.5 px-4 text-[13.5px]",
        lg: "min-h-[48px] gap-2 px-8 text-[15px]",
        xl: "min-h-[50px] gap-2 px-9 text-[15.5px]",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
