import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Architectural card with subtle pointer-tracking spotlight and spring hover lift.
 */
export default function SpotlightCard({
  children,
  className = "",
  lift = true,
  delay = 0,
  animateInView = false,
}) {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const motionProps = animateInView
    ? {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] },
      }
    : {};

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      whileHover={lift ? { y: -3 } : undefined}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      {...motionProps}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Pointer-following subtle spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, var(--spotlight-glow), transparent 72%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
