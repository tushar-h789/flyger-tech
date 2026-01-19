"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { sectionContentItemVariants } from "@/lib/animation/section-animation";
import { type VariantProps } from "class-variance-authority";
import { type ButtonHTMLAttributes } from "react";

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

interface AnimatedButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
  ButtonVariantProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  asChild?: boolean;
}

export default function AnimatedButton({
  children,
  className = "",
  delay = 0,
  ...buttonProps
}: AnimatedButtonProps) {
  const buttonClassPrefixes = [
    "bg-gradient-primary",
    "bg-",
    "text-",
    "border-",
    "hover:",
    "focus:",
    "w-",
    "h-",
    "min-w-",
    "max-w-",
    "width-",
    "height-",
  ];

  const isButtonClass = (cls: string) =>
    buttonClassPrefixes.some((prefix) => cls.includes(prefix));

  const classList = className.split(" ").filter(Boolean);
  const wrapperClasses = classList.filter((cls) => !isButtonClass(cls));
  const buttonClassNames = classList.filter((cls) => isButtonClass(cls));

  // If width classes are present, also apply to wrapper for proper layout
  const hasWidthClass = buttonClassNames.some((cls) => cls.includes("w-") || cls.includes("width-"));
  const finalWrapperClasses = hasWidthClass
    ? [...wrapperClasses, "w-full"].join(" ")
    : wrapperClasses.length > 0 ? wrapperClasses.join(" ") : undefined;

  // Extract className from buttonProps if it exists
  const existingButtonClassName =
    "className" in buttonProps
      ? (buttonProps as { className?: string }).className
      : undefined;

  // Remove className from buttonProps to avoid conflicts
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { className: _, ...restButtonProps } = buttonProps as {
    className?: string;
  } & typeof buttonProps;

  return (
    <motion.div
      variants={sectionContentItemVariants}
      className={finalWrapperClasses}
      transition={{
        delay,
      }}
    >
      <Button
        {...restButtonProps}
        className={
          buttonClassNames.length > 0
            ? `${existingButtonClassName || ""} ${buttonClassNames.join(
              " "
            )}`.trim()
            : existingButtonClassName
        }
      >
        {children}
      </Button>
    </motion.div>
  );
}
