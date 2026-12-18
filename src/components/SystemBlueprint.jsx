import React from "react";
import { motion } from "framer-motion";

function BlueprintShell({ tagLeft, tagRight, accentClass = "bg-emerald-500", children }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] bg-arch-grid p-4">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${accentClass} animate-pulse`} />
          <span>{tagLeft}</span>
        </span>
        <span>{tagRight}</span>
      </div>

      {/* Animated data stream bar along top pipeline */}
      <div className="relative mb-3 h-[1px] w-full overflow-hidden bg-[var(--border-hairline)]">
        <motion.div
          animate={{ x: ["-30%", "130%"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          className="h-full w-1/4 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
        />
      </div>

      {children}
    </div>
  );
}

function BlueprintNode({ step, title, sub, inverted = false, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -3 }}
      className={`rounded-lg p-3 transition-shadow ${
        inverted
          ? "bg-[var(--invert-bg)] text-[var(--invert-fg)] shadow-md"
          : "border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:shadow-sm"
      }`}
    >
      <div
        className={`text-[9px] ${
          inverted ? "opacity-70" : "text-[var(--text-muted)]"
        }`}
      >
        {step}
      </div>
      <div className="mt-1 font-semibold">{title}</div>
      <div
        className={`mt-1 text-[10px] ${
          inverted ? "opacity-80" : "text-[var(--text-secondary)]"
        }`}
      >
        {sub}
      </div>
    </motion.div>
  );
}

export default function SystemBlueprint({ type }) {
  if (type === "zmed") {
    return (
      <BlueprintShell
        tagLeft="HEALTHCARE TELEMETRY // HL7 OVER TCP/IP"
        tagRight="AWS PROD · UAT · DEV"
        accentClass="bg-emerald-500"
      >
        <div className="grid gap-2.5 sm:grid-cols-4 font-mono text-[11px]">
          <BlueprintNode step="01 DEVICE" title="Blood Gas Analyzer" sub="zBox Zero-Touch" delay={0} />
          <BlueprintNode step="02 INGESTION" title="HL7 Microservice" sub="TCP/IP Socket Sync" delay={0.05} />
          <BlueprintNode step="03 RUNTIME" title="Docker + Nginx" sub="EC2 · S3 · CloudWatch" delay={0.1} />
          <BlueprintNode step="04 PLATFORM" title="zMed Hospital Core" sub="Diagnostic Sync" inverted delay={0.15} />
        </div>
      </BlueprintShell>
    );
  }

  if (type === "edulearn") {
    return (
      <BlueprintShell
        tagLeft="DISTRIBUTED LMS // EVENT-DRIVEN + SANDBOX"
        tagRight="KAFKA · REDIS · WEBRTC"
        accentClass="bg-sky-400"
      >
        <div className="grid gap-2.5 sm:grid-cols-3 font-mono text-[11px]">
          <BlueprintNode step="REALTIME COLLAB" title="WebRTC + Yjs Rooms" sub="4-Peer Calls & Whiteboard" delay={0} />
          <BlueprintNode step="EVENT STREAM" title="Kafka → Redis → WS" sub="Deduplicated Mongo Rewards" delay={0.06} />
          <BlueprintNode step="CODE RUNNER" title="Isolated Docker" sub="Prometheus Latency" inverted delay={0.12} />
        </div>
      </BlueprintShell>
    );
  }

  if (type === "wildlifeguard") {
    return (
      <BlueprintShell
        tagLeft="CIVIC RBAC + RIDGE REGRESSION FORECASTER"
        tagRight="3.62 MAE (-9.5%)"
        accentClass="bg-amber-400"
      >
        <div className="grid gap-2.5 sm:grid-cols-3 font-mono text-[11px]">
          <BlueprintNode step="STAFF RBAC" title="Reviewer → Admin" sub="Evidence Verify & Resolve" delay={0} />
          <BlueprintNode step="TRAINING CORPUS" title="5,310 Reports + Weather" sub="NYC Parks × Open-Meteo" delay={0.06} />
          <BlueprintNode step="51-WEEK BENCHMARK" title="3.62 vs 4.00 MAE" sub="9.5% Error Reduction" inverted delay={0.12} />
        </div>
      </BlueprintShell>
    );
  }

  if (type === "auratrip") {
    return (
      <BlueprintShell
        tagLeft="LANGGRAPH // 4-NODE AUTONOMOUS ORCHESTRATOR"
        tagRight="REST + SSE + CYPRESS"
        accentClass="bg-violet-400"
      >
        <div className="grid gap-2.5 sm:grid-cols-4 font-mono text-[11px]">
          <BlueprintNode step="NODE 01" title="Flight Agent" sub="AviationStack" delay={0} />
          <BlueprintNode step="NODE 02" title="Hotel Agent" sub="Tavily Search" delay={0.05} />
          <BlueprintNode step="NODE 03" title="Planner" sub="Groq LLaMA 70B" delay={0.1} />
          <BlueprintNode step="NODE 04" title="SSE Stream" sub="MongoDB Chats" inverted delay={0.15} />
        </div>
      </BlueprintShell>
    );
  }

  return (
    <BlueprintShell
      tagLeft="REALTIME ROOMS + 3-TIER RBAC"
      tagRight="FIREBASE + MERN"
      accentClass="bg-emerald-500"
    >
      <div className="grid gap-2.5 sm:grid-cols-3 font-mono text-[11px]">
        <BlueprintNode step="PRESENCE LOCKS" title="2–4 Peer Rooms" sub="-50% Join Conflicts" delay={0} />
        <BlueprintNode step="PLACEMENT RBAC" title="Student · Mentor · Admin" sub="JWT Protected Routes" delay={0.06} />
        <BlueprintNode step="SYNC ENGINE" title="Realtime DB + API" sub="Live Room State" inverted delay={0.12} />
      </div>
    </BlueprintShell>
  );
}
