"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  cursorLabel?: string;
  ariaLabel?: string;
}

const variantClasses = {
  primary:
    "bg-[#A5F36B] text-[#0B0B0E] border border-[#A5F36B] hover:bg-[#b8fa85] hover:border-[#b8fa85] font-medium shadow-[0_0_0_0_rgba(165,243,107,0)] hover:shadow-[0_0_28px_-4px_rgba(165,243,107,0.45)]",
  secondary:
    "bg-[#1C1C22]/80 text-[#F2F0EA] border border-[#303038] hover:border-[#A5F36B]/55 hover:bg-[#23232b] font-medium backdrop-blur-sm",
  ghost:
    "bg-transparent text-[#F2F0EA] border border-transparent hover:border-[#303038] hover:bg-[#1C1C22]/60",
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3.5 text-sm md:text-[15px] gap-2.5",
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  external,
  type = "button",
  cursorLabel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.16);
    y.set(dy * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClass = cn(
    "group relative inline-flex items-center justify-center rounded-full transition-colors duration-200 whitespace-nowrap cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const inner = href ? (
    external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
        data-cursor={cursorLabel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    ) : (
      <Link
        href={href}
        className={baseClass}
        data-cursor={cursorLabel}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </Link>
    )
  ) : (
    <button
      type={type}
      onClick={onClick}
      className={baseClass}
      data-cursor={cursorLabel}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {inner}
    </motion.div>
  );
}
