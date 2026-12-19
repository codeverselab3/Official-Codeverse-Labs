import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost" | "inverted" | "danger";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink-950 text-canvas shadow-[0_1px_0_rgb(255_255_255/0.14)_inset,0_10px_24px_-14px_rgb(20_17_13/0.55)] hover:bg-brand-900 hover:shadow-[0_1px_0_rgb(255_255_255/0.14)_inset,0_16px_30px_-14px_rgb(53_28_46/0.6)]",
  secondary:
    "border border-ink-300 bg-transparent text-ink-900 hover:border-ink-900 hover:bg-ink-950 hover:text-canvas",
  ghost: "text-ink-700 hover:bg-ink-100 hover:text-ink-950",
  inverted: "bg-canvas text-ink-950 hover:bg-white",
  danger: "border border-danger-600/30 bg-transparent text-danger-600 hover:bg-danger-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 gap-1.5 px-4 text-[13px]",
  md: "h-11 gap-2 px-5 text-sm",
  lg: "h-12 gap-2.5 px-6 text-[15px]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold tracking-tight whitespace-nowrap transition-[background-color,box-shadow,transform,color,border-color] duration-300 select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
