import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, Layers } from "lucide-react";
import { SYSTEMS } from "../data/portfolioData";
import SystemBlueprint from "./SystemBlueprint";
import SpotlightCard from "./SpotlightCard";

export default function SystemsInspector() {
  const [activeSlug, setActiveSlug] = useState(SYSTEMS[0].slug);
  const [detailTab, setDetailTab] = useState("architecture");

  const active = SYSTEMS.find((s) => s.slug === activeSlug) || SYSTEMS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left System Selector List */}
      <div className="space-y-2.5 lg:col-span-4">
        {SYSTEMS.map((sys) => {
          const isSelected = sys.slug === active.slug;
          return (
            <motion.button
              key={sys.slug}
              type="button"
              onClick={() => setActiveSlug(sys.slug)}
              whileHover={{ x: isSelected ? 0 : 4 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                isSelected
                  ? "border-[var(--text-primary)] bg-[var(--invert-bg)] text-[var(--invert-fg)] shadow-lg"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                <span className={`inline-flex items-center gap-1.5 ${isSelected ? "opacity-75" : "text-[var(--text-muted)]"}`}>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      sys.isCompanyWork || sys.liveUrl ? "bg-emerald-500" : "bg-neutral-400"
                    }`}
                  />
                  {sys.code} · {sys.period}
                </span>
                <span className={isSelected ? "opacity-80" : "text-[var(--text-secondary)]"}>
                  {sys.domain.split("·")[0].trim()}
                </span>
              </div>
              <div className="mt-1.5 font-display text-base font-semibold tracking-tight">
                {sys.title}
              </div>
              <p
                className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                  isSelected ? "opacity-80" : "text-[var(--text-secondary)]"
                }`}
              >
                {sys.tagline}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Right Architecture Inspector Panel */}
      <div className="lg:col-span-8">
        <SpotlightCard
          lift={false}
          className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Header & External Links */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                    <Layers className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                    <span>
                      {active.code} // {active.domain}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                    {active.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  {active.isCompanyWork ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                      <Lock className="h-3 w-3" /> Production / Private
                    </span>
                  ) : (
                    <>
                      {active.liveUrl && (
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={active.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1 rounded-md bg-[var(--invert-bg)] px-3 py-1.5 font-medium text-[var(--invert-fg)] transition hover:opacity-90"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Live App{" "}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      )}
                      {active.repoUrl && (
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={active.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
                        >
                          GitHub{" "}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      )}
                      {active.backendRepoUrl && (
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={active.backendRepoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        >
                          Backend{" "}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Interactive System Schematic */}
              <div className="mt-5">
                <SystemBlueprint type={active.schematicType} />
              </div>

              {/* 4-Column Metric Strip */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {active.metrics.map((m) => (
                  <motion.div
                    key={m.label}
                    whileHover={{ y: -2 }}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {m.label}
                    </div>
                    <div className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {m.value}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Architecture vs Problem Tabs with Animated Pill */}
              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs">
                  {[
                    { id: "architecture", label: "Architecture & Engineering" },
                    { id: "problem", label: "Problem & Tech Stack" },
                  ].map((t) => {
                    const isTab = detailTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setDetailTab(t.id)}
                        className={`relative rounded-md px-3 py-1.5 transition ${
                          isTab
                            ? "text-[var(--invert-fg)] font-medium"
                            : "border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {isTab && (
                          <motion.span
                            layoutId="system-detail-tab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-md bg-[var(--invert-bg)]"
                          />
                        )}
                        <span className="relative z-10">{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {detailTab === "architecture" ? (
                  <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {active.architecture.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="font-mono text-xs text-[var(--text-muted)] pt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                        Engineering Challenge
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {active.problem}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                        Stack Components
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {active.stack.map((tech) => (
                          <motion.span
                            key={tech}
                            whileHover={{ y: -2, scale: 1.04 }}
                            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </div>
  );
}
