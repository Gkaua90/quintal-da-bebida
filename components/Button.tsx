import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button"
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7b5a45] focus-visible:ring-offset-2";

  const variants = {
    primary: "bg-[#0f1720] text-[#f7f3ee] hover:bg-[#1d2c36]",
    secondary: "border border-[#d3c3b6] bg-white/70 text-[#1d1a17] hover:bg-[#efe5dc]",
    ghost: "text-[#1d1a17] hover:bg-[#efe5dc]"
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
