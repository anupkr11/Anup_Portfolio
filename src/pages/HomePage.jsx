import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  RECRUITER_METRICS,
} from "../data/portfolioData";
import portraitImg from "../assets/anup-portrait.jpg";
import SystemsInspector from "../components/SystemsInspector";
import SkillMatrix from "../components/SkillMatrix";
import GitHubStrip from "../components/GitHubStrip";
import SpotlightCard from "../components/SpotlightCard";

const METRIC_ACCENTS = [
  "bg-emerald-500",
  "bg-sky-400",
  "bg-amber-400",
  "bg-violet-400",
];

export default function HomePage({ onCopyEmail, emailCopied }) {
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sentNotice, setSentNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio] Opportunity / Inquiry from ${contactForm.name}`
    );
    const body = encodeURIComponent(
      `From: ${contactForm.name} (${contactForm.email})\n\n${contactForm.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3000);
    setContactForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* HERO DOSSIER */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Pitch & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Software Engineer @ {PROFILE.currentCompany} · {PROFILE.location}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[var(--text-primary)]">
              Building distributed backends, healthcare integrations &amp; full-stack systems.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.summary} Currently engineering zero-touch hospital device pipelines
              (<strong className="font-semibold text-[var(--text-primary)]">zBox</strong>) and{" "}
              <strong className="font-semibold text-[var(--text-primary)]">
                HL7 over TCP/IP
              </strong>{" "}
              microservices on AWS with Docker and Nginx.
            </p>

            {/* Primary CTA Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={`${import.meta.env.BASE_URL}Anup_Kumar_Resume_Updated.pdf`}
                download="Anup_Kumar_Resume_Updated.pdf"
                className="group inline-flex items-center gap-2 rounded-md bg-[var(--invert-bg)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--invert-fg)] transition hover:opacity-90"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Resume
              </motion.a>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/resume"
                  className="group inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
                >
                  View Resume Sheet
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </motion.button>
            </div>

            {/* Verified External Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-[var(--text-secondary)]">
              {[
                { label: "GitHub", href: PROFILE.links.github },
                { label: "LinkedIn", href: PROFILE.links.linkedin },
                { label: "LeetCode", href: PROFILE.links.leetcode },
                { label: "HackerRank", href: PROFILE.links.hackerrank },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  whileHover={{ y: -1 }}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 underline decoration-[var(--border-hairline)] underline-offset-4 transition hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)]"
                >
                  {link.label}{" "}
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Recruiter Dossier Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-3"
          >
            {/* Compact Identity Card with B&W -> Color Portrait Hover */}
            <SpotlightCard className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-neutral-900">
                  <img
                    src={portraitImg}
                    alt="Anup Kumar"
                    className="h-full w-full object-cover grayscale contrast-125 transition-all duration-500 group-hover:grayscale-0 group-hover:contrast-105 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {PROFILE.name}
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Live
                    </span>
                  </div>
                  <div className="font-mono text-xs text-[var(--text-secondary)]">
                    {PROFILE.role} · {PROFILE.currentCompany}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {PROFILE.location}
                    </span>
                    <span>B.Tech CSE · 8.49 CGPA</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* 2x2 Quantified Impact Bento */}
            <div className="grid grid-cols-2 gap-3">
              {RECRUITER_METRICS.map((item, idx) => (
                <SpotlightCard
                  key={item.label}
                  delay={0.08 + idx * 0.05}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-lg font-bold tracking-tight text-[var(--text-primary)]">
                      {item.value}
                    </div>
                    <span
                      className={`h-2 w-2 rounded-full ${METRIC_ACCENTS[idx]} opacity-80 transition-transform duration-300 group-hover:scale-125`}
                    />
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                    {item.label}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYSTEMS & ARCHITECTURE INSPECTOR */}
      <section id="systems" className="scroll-mt-20 border-t border-[var(--border-hairline)] py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              ARCHITECTURE WORKBENCH
            </div>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Production Systems &amp; Projects
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
              Select any system on the left to inspect its service blueprint, technical
              decisions, performance impact, and live repository links.
            </p>
          </div>
        </motion.div>

        <SystemsInspector />
      </section>

      {/* EXPERIENCE & CREDENTIALS */}
      <section id="experience" className="scroll-mt-20 border-t border-[var(--border-hairline)] py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Summary + Education + Certifications */}
          <div className="space-y-6 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                CAREER &amp; ACADEMIC RECORD
              </div>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Experience
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Shipping cloud-hosted healthcare microservices in Bengaluru alongside
                full-stack MERN &amp; distributed systems delivery.
              </p>
            </motion.div>

            {/* Education Card */}
            <SpotlightCard
              animateInView
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                  Education
                </span>
                <span>{EDUCATION.period}</span>
              </div>
              <div className="font-display text-base font-bold text-[var(--text-primary)]">
                {EDUCATION.institution}
              </div>
              <div className="mt-0.5 text-sm text-[var(--text-secondary)]">
                {EDUCATION.degree}
              </div>
              <div className="mt-3 inline-block rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)]">
                {EDUCATION.score}
              </div>
            </SpotlightCard>

            {/* Certifications */}
            <SpotlightCard
              animateInView
              delay={0.06}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                <Award className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                Certifications
              </div>
              <div className="space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <motion.a
                    key={c.title}
                    whileHover={{ x: 3 }}
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 transition hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-start justify-between gap-2 text-xs font-semibold text-[var(--text-primary)]">
                      <span>{c.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                      {c.issuer} · {c.year}
                    </div>
                  </motion.a>
                ))}
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Detailed Experience Timeline */}
          <div className="space-y-5 lg:col-span-8">
            {EXPERIENCES.map((exp, idx) => (
              <SpotlightCard
                key={exp.id}
                animateInView
                delay={idx * 0.08}
                className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          exp.badge === "Current"
                            ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-[var(--invert-bg)] text-[var(--invert-fg)]"
                        }`}
                      >
                        {exp.badge === "Current" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        )}
                        {exp.badge}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                      {exp.company} · {exp.location}
                    </div>
                  </div>
                  <div className="font-mono text-xs font-medium text-[var(--text-primary)]">
                    {exp.period}
                  </div>
                </div>

                <p className="mt-4 text-sm text-[var(--text-secondary)]">{exp.summary}</p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono text-xs text-[var(--text-muted)] pt-0.5">
                        ▸
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                  {exp.stack.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS MATRIX */}
      <section id="skills" className="scroll-mt-20 border-t border-[var(--border-hairline)] py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-8"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            TECHNICAL INVENTORY
          </div>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Skills &amp; Infrastructure
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Filter by layer to inspect frontend frameworks, event-driven backends,
            databases, and AWS container orchestration tools.
          </p>
        </motion.div>

        <SkillMatrix />
      </section>

      {/* PROOF OF WORK: GITHUB & CODING PROFILES */}
      <section className="border-t border-[var(--border-hairline)] py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-6 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              OPEN-SOURCE &amp; PROBLEM SOLVING
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              GitHub Activity &amp; Coding Profiles
            </h2>
          </div>
        </motion.div>

        <GitHubStrip />
      </section>

      {/* DIRECT CONTACT DECK */}
      <section id="contact" className="scroll-mt-20 border-t border-[var(--border-hairline)] pt-14 sm:pt-16">
        <SpotlightCard
          lift={false}
          animateInView
          className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                CONTACT &amp; HIRING
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s build reliable systems together.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Looking for a Software Engineer experienced across React, Node.js, AWS,
                Docker, and scalable APIs? Reach out directly by email or phone.
              </p>

              <div className="space-y-2.5 pt-2 font-mono text-xs">
                <motion.button
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={onCopyEmail}
                  className="flex w-full items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-left transition hover:border-[var(--border-strong)]"
                >
                  <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
                    <Mail className="h-4 w-4" />
                    {PROFILE.email}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    {emailCopied ? "COPIED" : "COPY"}
                  </span>
                </motion.button>

                <motion.a
                  whileHover={{ x: 3 }}
                  href={`tel:${PROFILE.phone}`}
                  className="flex w-full items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 transition hover:border-[var(--border-strong)]"
                >
                  <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
                    <Phone className="h-4 w-4" />
                    {PROFILE.phone}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">CALL</span>
                </motion.a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    placeholder="Recruiter or Engineer Name"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Message / Role Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                  placeholder="Share role details, interview availability, or project scope..."
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {sentNotice
                    ? "Opening your default mail client..."
                    : "Opens a pre-filled email draft directly to anup94622@gmail.com"}
                </span>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--invert-bg)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--invert-fg)] transition hover:opacity-90"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Message
                </motion.button>
              </div>
            </form>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
