import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-hairline)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <div>
          <span className="text-[var(--text-primary)] font-semibold">{PROFILE.name}</span>
          {" · "}
          {PROFILE.role} · {PROFILE.location}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link to="/resume" className="hover:text-[var(--text-primary)]">
            Resume
          </Link>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            GitHub <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            LinkedIn <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            Portfolio Repo <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
