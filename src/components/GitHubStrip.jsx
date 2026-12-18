import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Terminal } from "lucide-react";
import fallbackContrib from "../data/githubFallback.json";
import { PROFILE } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

/* Calibrated neutral-to-emerald palette: keeps B&W poise while giving real data clarity */
const LEVEL_STYLES = {
  0: "bg-neutral-200 dark:bg-neutral-900 border border-black/5 dark:border-white/5",
  1: "bg-emerald-950/30 dark:bg-emerald-950/80 border border-emerald-500/20",
  2: "bg-emerald-600/55 dark:bg-emerald-700/75",
  3: "bg-emerald-500 dark:bg-emerald-500",
  4: "bg-emerald-600 dark:bg-emerald-300",
};

export default function GitHubStrip() {
  const [contributions, setContributions] = useState(fallbackContrib.contributions || []);
  const [repos, setRepos] = useState(62);
  const [hoverText, setHoverText] = useState("Last 52 weeks of public engineering commits");

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(`https://api.github.com/users/${PROFILE.handle}`).then((r) =>
        r.ok ? r.json() : null
      ),
    ]).then(([cRes, uRes]) => {
      if (!active) return;
      if (cRes.status === "fulfilled" && cRes.value?.contributions?.length) {
        setContributions(cRes.value.contributions);
      }
      if (uRes.status === "fulfilled" && typeof uRes.value?.public_repos === "number") {
        setRepos(uRes.value.public_repos);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const summary = useMemo(() => {
    let total = 0;
    let activeDays = 0;
    for (const d of contributions) {
      total += d.count || 0;
      if ((d.count || 0) > 0) activeDays += 1;
    }
    const weeks = [];
    let col = [];
    if (contributions.length) {
      const pad = new Date(contributions[0].date).getDay();
      for (let i = 0; i < pad; i += 1) col.push(null);
      for (const d of contributions) {
        col.push(d);
        if (col.length === 7) {
          weeks.push(col);
          col = [];
        }
      }
      if (col.length) {
        while (col.length < 7) col.push(null);
        weeks.push(col);
      }
    }
    return { total, activeDays, weeks };
  }, [contributions]);

  return (
    <SpotlightCard
      lift={false}
      animateInView
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 transition-colors hover:border-[var(--border-strong)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <GitBranch className="h-4 w-4" />
            <span>@{PROFILE.handle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
            <span>{summary.total} commits (12m)</span>
            <span>·</span>
            <span>{summary.activeDays} active days</span>
            <span>·</span>
            <span>{repos} public repos</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {[
            { label: "GitHub", href: PROFILE.links.github },
            { label: "LeetCode", href: PROFILE.links.leetcode },
            { label: "HackerRank", href: PROFILE.links.hackerrank },
            { label: "LinkedIn", href: PROFILE.links.linkedin },
          ].map((item) => (
            <motion.a
              key={item.label}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {item.label}{" "}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-emerald-500" />
          {hoverText}
        </span>
        <div className="flex items-center gap-1.5">
          <span>Low</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_STYLES[l]}`} />
          ))}
          <span>High</span>
        </div>
      </div>

      <div className="mt-3 overflow-x-auto pb-1">
        <div className="inline-flex gap-[3px]">
          {summary.weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) =>
                day ? (
                  <button
                    key={day.date}
                    type="button"
                    onMouseEnter={() =>
                      setHoverText(`${day.count} commits on ${day.date}`)
                    }
                    onMouseLeave={() =>
                      setHoverText("Last 52 weeks of public engineering commits")
                    }
                    aria-label={`${day.count} commits on ${day.date}`}
                    className={`h-[11px] w-[11px] rounded-[2px] transition-all duration-150 hover:scale-125 hover:ring-2 hover:ring-emerald-400/60 ${
                      LEVEL_STYLES[day.level] || LEVEL_STYLES[0]
                    }`}
                  />
                ) : (
                  <span key={`e-${wi}-${di}`} className="h-[11px] w-[11px]" />
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}
