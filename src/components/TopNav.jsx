import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Moon, Sun, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function TopNav({ dark, onToggleTheme, onCopyEmail, emailCopied }) {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Identity */}
        <Link to="/" className="group flex items-center gap-3">
          <motion.span
            whileHover={{ rotate: -6, scale: 0.96 }}
            whileTap={{ scale: 0.92 }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--invert-bg)] font-mono text-xs font-bold tracking-tight text-[var(--invert-fg)] transition"
          >
            {PROFILE.monogram}
          </motion.span>
          <div className="leading-tight">
            <div className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              <span>{PROFILE.name}</span>
              <span
                title="Active"
                className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"
              />
            </div>
            <div className="hidden sm:block font-mono text-[10px] text-[var(--text-muted)]">
              {PROFILE.role} · {PROFILE.currentCompany}
            </div>
          </div>
        </Link>

        {/* Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 font-mono text-xs"
        >
          {[
            { label: "Systems", id: "systems" },
            { label: "Experience", id: "experience" },
            { label: "Skills", id: "skills" },
            { label: "Contact", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToSection(item.id)}
              className="group relative rounded-md px-3 py-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
            >
              {item.label}
              <span className="absolute inset-x-3 bottom-1 h-[1px] origin-left scale-x-0 bg-[var(--text-primary)] transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}
          <Link
            to="/resume"
            className={`rounded-md px-3 py-1.5 transition ${
              location.pathname === "/resume"
                ? "bg-[var(--invert-bg)] text-[var(--invert-fg)] font-medium"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
            }`}
          >
            Resume
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onCopyEmail}
            title="Copy email address"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {emailCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {PROFILE.email}
              </>
            )}
          </motion.button>

          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/resume"
              className="group inline-flex items-center gap-1.5 rounded-md bg-[var(--invert-bg)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--invert-fg)] transition hover:opacity-90"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3 hidden sm:inline transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          <motion.button
            whileHover={{ rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light monochrome theme" : "Switch to dark monochrome theme"}
            title={dark ? "Light B&W Mode" : "Dark B&W Mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </motion.button>
        </div>
      </div>
    </header>
  );
}
