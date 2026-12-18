import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Download, Printer } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

const RESUME_PROJECTS = [
  {
    name: "EduLearn — Full-Stack E-Learning Platform",
    date: "Mar 2026",
    url: "https://github.com/anupkr11/EduTech",
    stack:
      "React.js, Express.js, MongoDB, Node.js, Apache Kafka, Redis, Socket.IO, WebRTC, Docker, Prometheus",
    bullets: [
      "Built a MERN platform for 500+ learners with course enrollment, adaptive interview questions and coding exercises that run in isolated Docker containers.",
      "Prevented duplicate rewards with unique MongoDB records and used Kafka to update Redis leaderboards and send real-time notifications through Socket.IO.",
      "Built four-person study rooms with WebRTC calls, shared whiteboards and collaborative editing using Yjs.",
    ],
  },
  {
    name: "WildlifeGuard — Wildlife Conservation Platform",
    date: "Dec 2025",
    url: "https://github.com/anupkr11/WildlifeGuard_",
    stack:
      "React.js, TypeScript, Redux Toolkit, Express.js, Node.js, MongoDB, Open-Meteo API",
    bullets: [
      "Added incident reporting to a wildlife conservation platform serving 1,000+ monthly users, with a private dashboard for staff to review submitted evidence and track cases.",
      "Implemented role-based access control in Express.js so reviewers can verify or reject evidence and only administrators can resolve verified cases.",
      "Combined 5,310 NYC Parks reports with weather data to forecast weekly volume. Ridge regression reduced mean absolute error by 9.5% versus a four-week moving average over 51 test weeks (3.62 vs. 4.00 reports per week).",
    ],
  },
  {
    name: "Apna Platform — Interview Preparation Platform",
    date: "Apr 2023",
    url: "https://github.com/anupkr11/ApnaPlatform",
    stack: "HTML5, CSS, JavaScript, React.js, React Bootstrap, Firebase API",
    bullets: [
      "Built an interview-prep platform enabling domain-based peer engagement for 2-4 users per room; integrated Firebase Auth and Realtime Database.",
      "Added real-time room status indicators and automated session management, reducing room-joining conflicts by 50%.",
    ],
  },
];

export default function ResumePage() {
  const [viewMode, setViewMode] = useState("sheet");

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      {/* Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 print:hidden">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Resume — Updated Edition
          </h1>
          <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
            Synced directly with Anup_Kumar_Resume_Updated.pdf
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => setViewMode("sheet")}
              className={`rounded px-3 py-1.5 transition ${
                viewMode === "sheet"
                  ? "bg-[var(--invert-bg)] text-[var(--invert-fg)] font-medium"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              Formatted Sheet
            </button>
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`rounded px-3 py-1.5 transition ${
                viewMode === "pdf"
                  ? "bg-[var(--invert-bg)] text-[var(--invert-fg)] font-medium"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              Original PDF
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
          >
            <Printer className="h-3.5 w-3.5" /> Print
          </button>

          <a
            href={`${import.meta.env.BASE_URL}Anup_Kumar_Resume_Updated.pdf`}
            download="Anup_Kumar_Resume_Updated.pdf"
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--invert-bg)] px-4 py-2 font-mono text-xs font-semibold text-[var(--invert-fg)] transition hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" /> Download PDF
          </a>
        </div>
      </div>

      {viewMode === "pdf" ? (
        <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-100 px-4 py-2.5 font-mono text-xs text-neutral-700">
            <span>Anup_Kumar_Resume_Updated.pdf</span>
            <a
              href={`${import.meta.env.BASE_URL}Anup_Kumar_Resume_Updated.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-black hover:underline"
            >
              Open in New Tab <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <iframe
            src={`${import.meta.env.BASE_URL}Anup_Kumar_Resume_Updated.pdf#toolbar=1&navpanes=0`}
            title="Anup Kumar Resume PDF"
            className="h-[880px] w-full bg-white"
          />
        </div>
      ) : (
        /* Crisp White Paper Resume Sheet matching Anup_Kumar_Resume_Updated.pdf */
        <article className="mx-auto max-w-[850px] rounded-xl border border-[var(--border-strong)] bg-white p-7 text-neutral-900 shadow-2xl sm:p-12 print:border-0 print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-b border-neutral-300 pb-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-black">
              {PROFILE.name}
            </h2>
            <div className="mt-1 text-sm font-medium text-neutral-700">
              {PROFILE.role}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-neutral-700">
              <span>{PROFILE.location}</span>
              <span>|</span>
              <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                {PROFILE.email}
              </a>
              <span>|</span>
              <span>{PROFILE.phone}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-black">
              <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="underline">
                LinkedIn
              </a>
              <span>|</span>
              <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="underline">
                GitHub
              </a>
              <span>|</span>
              <a href={PROFILE.links.hackerrank} target="_blank" rel="noreferrer" className="underline">
                HackerRank
              </a>
              <span>|</span>
              <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer" className="underline">
                LeetCode
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-5">
            <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-black">
              Summary
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-800">
              Software Engineer with 1+ year of experience building scalable full-stack
              applications, enterprise healthcare solutions, and AI-powered platforms.
              Experienced in React, TypeScript, Node.js, Express, Python, AWS,
              Microservices, etc. with a strong focus on cloud infrastructure, performance
              and production-ready software with hands-on experience using AI-powered
              tools and prompt engineering to accelerate delivery.
            </p>
          </section>

          {/* Skills */}
          <section className="mt-5">
            <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-black">
              Skills
            </h3>
            <div className="mt-2 space-y-1 text-xs text-neutral-800">
              <div>
                <strong className="text-black">Languages:</strong>{" "}
                {SKILL_CATEGORIES[0].items.join(", ")}
              </div>
              <div>
                <strong className="text-black">Frontend:</strong>{" "}
                {SKILL_CATEGORIES[1].items.join(", ")}
              </div>
              <div>
                <strong className="text-black">Backend:</strong> Node.js, Express.js,
                RESTful API Design, JWT Authentication, Kafka, Socket.IO, Microservices
              </div>
              <div>
                <strong className="text-black">Databases:</strong> MongoDB, Firebase, SQL,
                MariaDB, PostgreSQL, Redis
              </div>
              <div>
                <strong className="text-black">Cloud &amp; DevOps:</strong> AWS (EC2, S3),
                GitHub Actions, Docker, Nginx, CI/CD
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="mt-5">
            <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-black">
              Experience
            </h3>
            <div className="mt-2.5 space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div className="font-bold text-black">
                      {exp.role}, {exp.company}
                    </div>
                    <div className="font-semibold text-neutral-800">{exp.period}</div>
                  </div>
                  <div className="text-[11px] italic text-neutral-600">{exp.location}</div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-neutral-800">
                    {exp.highlights.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5">
            <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-black">
              Projects
            </h3>
            <div className="mt-2.5 space-y-3.5">
              {RESUME_PROJECTS.map((proj) => (
                <div key={proj.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-black hover:underline"
                    >
                      {proj.name}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <span className="font-semibold text-neutral-800">{proj.date}</span>
                  </div>
                  <div className="text-[11px] italic text-neutral-600">{proj.stack}</div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-neutral-800">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-5">
            <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-black">
              Education
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <div>
                <span className="font-bold text-black">{EDUCATION.degree}</span>,{" "}
                {EDUCATION.institution}
              </div>
              <span className="font-semibold text-neutral-800">{EDUCATION.period}</span>
            </div>
            <div className="text-[11px] italic text-neutral-700">{EDUCATION.score}</div>
          </section>

          {/* Certifications */}
          <section className="mt-5">
            <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-black">
              Certifications
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-neutral-800">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-black hover:underline"
                  >
                    {c.title} — {c.issuer} ({c.year}) ↗
                  </a>{" "}
                  : {c.detail}
                </li>
              ))}
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}
