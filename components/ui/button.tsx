import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        primary:
          "bg-gradient-primary text-white shadow-md hover:shadow-lg transition-all duration-500 ease-in-out hover:scale-105 group relative overflow-hidden cursor-pointer",
        primaryOutline:
          "text-primary border border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-105 group button-primary-ghost-hover cursor-pointer",
        primaryGhost:
          "text-primary border border-primary hover:bg-primary hover:text-white transition-all duration-500 hover:scale-105 group button-primary-ghost-hover cursor-pointer",
        primaryLink:
          "text-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-105 group button-primary-link-hover cursor-pointer underline-offset-4 hover:underline",
        primarySecondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all duration-300 hover:scale-105 group button-primary-secondary-hover cursor-pointer",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  const isPrimary =
    variant === "primary" ||
    variant === "primaryOutline" ||
    variant === "primaryGhost" ||
    variant === "primaryLink" ||
    variant === "primarySecondary";
  const isPrimaryGradient = variant === "primary";

  // For all primary variants, create animated text with character-by-character effect
  const buttonContent = isPrimary ? (
    <span className="relative inline-flex items-center justify-center overflow-hidden w-full h-full">
      {/* Original text - slides down on hover */}
      <span className="button-text-animate inline-flex items-center justify-center w-full h-full">
        {typeof children === "string"
          ? children.split("").map((char, index) => (
              <span
                key={`original-${index}`}
                className="inline-block transition-all duration-500 ease-in-out group-hover:-translate-y-full group-hover:opacity-0"
                style={{
                  transitionDelay: `${index * 40}ms`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))
          : children}
      </span>
      {/* New text - slides up from bottom on hover */}
      <span className="button-text-animate absolute inset-0 inline-flex items-center justify-center w-full h-full">
        {typeof children === "string"
          ? children.split("").map((char, index) => (
              <span
                key={`new-${index}`}
                className="inline-block translate-y-full opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:opacity-100"
                style={{
                  transitionDelay: `${index * 40}ms`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))
          : children}
      </span>
    </span>
  ) : (
    children
  );

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size, className }),
        isPrimary && "group",
        isPrimaryGradient && "button-primary-hover"
      )}
      {...props}
    >
      <span className={isPrimary ? "relative z-10" : ""}>{buttonContent}</span>
    </Comp>
  );
}

export { Button, buttonVariants };
