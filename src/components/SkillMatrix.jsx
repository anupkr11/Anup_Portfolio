import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

const DOT_COLORS = {
  languages: "bg-neutral-400",
  frontend: "bg-sky-400",
  backend: "bg-emerald-400",
  databases: "bg-amber-400",
  cloud: "bg-violet-400",
};

export default function SkillMatrix() {
  const [selected, setSelected] = useState("all");

  const visibleGroups =
    selected === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((g) => g.id === selected);

  const tabs = [{ id: "all", label: "All Skills" }, ...SKILL_CATEGORIES];

  return (
    <div className="space-y-5">
      {/* Animated Filter Bar */}
      <div className="flex flex-wrap gap-2 font-mono text-xs">
        {tabs.map((tab) => {
          const active = selected === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelected(tab.id)}
              className={`relative rounded-md border px-3 py-1.5 transition ${
                active
                  ? "border-transparent text-[var(--invert-fg)] font-medium"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-md bg-[var(--invert-bg)]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {tab.id !== "all" && (
                  <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLORS[tab.id]}`} />
                )}
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Categorized Cards */}
      <div
        className={`grid gap-4 ${
          visibleGroups.length === 1 ? "grid-cols-1" : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {visibleGroups.map((group, idx) => (
          <SpotlightCard
            key={group.id}
            animateInView
            delay={idx * 0.05}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${DOT_COLORS[group.id]}`} />
                {group.label}
              </span>
              <span>{group.items.length}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -2, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 450, damping: 24 }}
                  className="cursor-default rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
