import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-theme font-semibold transition will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-primary text-bg hover:opacity-90 hover:-translate-y-0.5",
        accent: "bg-accent text-white hover:opacity-90 hover:-translate-y-0.5",
        outline: "border border-line text-ink hover:bg-surface",
        ghost: "text-ink hover:bg-surface",
        link: "text-accent underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(button({ variant, size }), className)} {...props} />
  )
);
Button.displayName = "Button";

export { button as buttonVariants };
