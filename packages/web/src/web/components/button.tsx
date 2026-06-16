import { Link } from "wouter";
import type { ReactNode } from "react";

type Variant = "green" | "gold" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 px-6 py-3.5 text-sm sm:text-base whitespace-nowrap";

const styles: Record<Variant, string> = {
  green: "bg-green-gradient text-ink hover:glow-green hover:-translate-y-0.5",
  gold: "bg-gold-gradient text-ink hover:glow-gold hover:-translate-y-0.5",
  ghost:
    "border border-[#ffd700]/40 text-gold hover:border-gold hover:bg-[#ffd700]/5",
};

export function CTAButton({
  children,
  variant = "green",
  href,
  onClick,
  external,
  className = "",
  type,
}: {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (href && external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  if (href)
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type={type ?? "button"} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
