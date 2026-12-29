"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const subscribeNoop = () => () => {};
const getClientEnabled = () =>
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerEnabled = () => false;

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    getClientEnabled,
    getServerEnabled
  );
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 36, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest<HTMLElement>("[data-cursor]");
      if (labeledEl) {
        setLabel(labeledEl.dataset.cursor || null);
        setInteractive(true);
        return;
      }

      const clickable = target.closest("a, button, [role='button'], input, textarea, select");
      setLabel(null);
      setInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = label ? 76 : interactive ? 34 : 10;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[150] hidden items-center justify-center rounded-full lg:flex"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: label
          ? "#A5F36B"
          : interactive
            ? "rgba(165, 243, 107, 0.14)"
            : "#A5F36B",
        borderWidth: interactive && !label ? 1 : 0,
        borderColor: "rgba(165, 243, 107, 0.7)",
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#0B0B0E]">
          {label}
        </span>
      )}
    </motion.div>
  );
}
