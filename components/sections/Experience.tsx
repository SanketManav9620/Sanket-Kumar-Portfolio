"use client";

import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CountUp } from "@/components/ui/CountUp";
import { GithubIcon } from "@/components/ui/Icons";
import { EASE } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import {
  experienceData,
  strengthsData,
  type TimelineEntry,
  type TimelineKind,
} from "@/data/experience";
import {
  Calendar,
  Building2,
  BrainCircuit,
  GraduationCap,
  Rocket,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

const KIND_META: Record<
  TimelineKind,
  { icon: React.ElementType; tag: string; dot: string }
> = {
  now: { icon: Rocket, tag: "NOW", dot: "bg-emerald-400" },
  role: { icon: Building2, tag: "EXPERIENCE", dot: "bg-[#B23A5B]" },
  training: { icon: BrainCircuit, tag: "TRAINING", dot: "bg-[#E8D5C4]/70" },
  education: { icon: GraduationCap, tag: "EDUCATION", dot: "bg-[#E8D5C4]/70" },
};

function EntryLinks({ entry }: { entry: TimelineEntry }) {
  if (!entry.links?.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-4">
      {entry.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-white transition-colors"
        >
          {link.kind === "github" ? (
            <GithubIcon className="w-3.5 h-3.5 text-muted group-hover:text-white transition-colors" />
          ) : (
            <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-white transition-colors" />
          )}
          <span className="link-draw-underline pb-0.5">{link.label}</span>
          <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </a>
      ))}
    </div>
  );
}

/** The main role: full detail, metrics, skills and links. */
function FeaturedEntry({ entry }: { entry: TimelineEntry }) {
  const Icon = KIND_META[entry.kind].icon;
  return (
    <SpotlightCard
      spotlightColor="rgba(178, 58, 91, 0.25)"
      className="p-6 sm:p-8 bg-[#4E3F33] border border-[#F5EBE0]/[0.16] hover:border-[#B23A5B] hover:shadow-[0_18px_36px_-16px_rgba(58,40,26,0.6)] transition-all duration-300 text-left shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="btn-funky-tactile -rotate-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#4A0E17] border-2 border-[#D45476] text-[#F28EA9] font-mono text-[10px] font-black uppercase mb-3 shadow-[3px_3px_0px_#000000]">
            ★ Industry Experience
          </div>
          <h3 className="text-[1.75rem] sm:text-[2.1rem] font-editorial font-normal text-[#F5EBE0] leading-tight">
            {entry.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <Icon className="w-4 h-4 text-[#E8D5C4]" />
            <span className="font-heading text-base font-bold text-[#E8D5C4]">
              {entry.org}
            </span>
          </div>
          {entry.orgNote && (
            <p className="font-mono text-[11px] text-muted mt-1">{entry.orgNote}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#B23A5B] bg-[#3F3227] text-[#F5EBE0] shadow-brutal-black text-xs font-mono shrink-0">
          <Calendar className="w-3.5 h-3.5" />
          <span>{entry.period}</span>
        </div>
      </div>

      {/* One-line impact summary */}
      <p className="text-sm sm:text-[15px] text-[#F5EBE0] leading-relaxed font-sans font-medium mb-5 pl-3 border-l-2 border-[#B23A5B]">
        {entry.summary}
      </p>

      {/* Metrics */}
      {entry.metrics && (
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-5">
          {entry.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-3 rounded-lg bg-[#3F3227] border-2 border-[#E8D5C4]/15 text-center"
            >
              <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#F28EA9] tracking-tight">
                <CountUp
                  to={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <p className="font-mono text-[10px] sm:text-[11px] text-[#C4B4A5] leading-snug mt-1">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* What I did */}
      {entry.bullets && (
        <ul className="flex flex-col gap-2.5 mb-5 text-sm text-[#D8C3B0] leading-relaxed font-sans">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-sm bg-[#B23A5B] mt-2 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Skills + links */}
      <div className="flex flex-col gap-3 pt-4 border-t border-white/[0.06]">
        {entry.skills && (
          <div className="flex flex-wrap gap-1.5">
            {entry.skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded text-[11px] font-mono border border-white/10 bg-white/[0.04] text-[#EFE3D6]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
        <EntryLinks entry={entry} />
      </div>
    </SpotlightCard>
  );
}

/** Secondary entries such as training: about half a featured card, visibly quieter. */
function StandardEntry({ entry }: { entry: TimelineEntry }) {
  const Icon = KIND_META[entry.kind].icon;
  return (
    <div className="p-5 sm:p-6 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] text-[#F5EBE0] hover:border-[#E8D5C4]/40 transition-colors text-left shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="font-editorial text-xl sm:text-2xl font-normal text-[#F5EBE0] leading-snug">
            {entry.title}
          </h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Icon className="w-3.5 h-3.5 text-muted" />
            <span className="font-mono text-xs text-[#C4B4A5]">
              {entry.org}
              {entry.orgNote && <span className="text-muted"> · {entry.orgNote}</span>}
            </span>
          </div>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-white/15 text-[11px] font-mono text-[#E8D5C4] shrink-0">
          <Calendar className="w-3 h-3" />
          {entry.period}
        </span>
      </div>

      <p className="text-[13px] sm:text-sm text-[#D9C9B8] leading-relaxed font-sans mb-3">
        {entry.summary}
      </p>

      {entry.bullets && (
        <ul className="flex flex-col gap-2 mb-4 text-xs sm:text-[13px] text-[#C9B8A8] leading-relaxed font-sans">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#E8D5C4]/60 mt-2 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Metrics, skills and link in one quiet row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-3 border-t border-white/[0.06]">
        {entry.metrics?.map((metric) => (
          <span key={metric.label} className="font-mono text-[11px] text-muted">
            <span className="font-bold text-sm text-[#E8D5C4] mr-1">
              <CountUp
                to={metric.value}
                decimals={metric.decimals}
                prefix={metric.prefix}
                suffix={metric.suffix}
              />
            </span>
            {metric.label}
          </span>
        ))}
        {entry.skills && (
          <div className="flex flex-wrap gap-1.5 w-full">
            {entry.skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded text-[10.5px] font-mono border border-white/[0.08] text-[#D9C9B8]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
        <EntryLinks entry={entry} />
      </div>
    </div>
  );
}

/** Supporting milestones: current status and education. Deliberately low-key. */
function CompactEntry({ entry }: { entry: TimelineEntry }) {
  const Icon = KIND_META[entry.kind].icon;
  const isNow = entry.kind === "now";
  return (
    <div
      className={cn(
        "p-4 sm:p-5 rounded-xl border text-left transition-colors",
        isNow
          ? "border border-emerald-400/40 bg-[#4E3F33] text-[#F5EBE0] hover:border-emerald-400/70 shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
          : "border border-[#F5EBE0]/[0.16] bg-[#4E3F33] text-[#F5EBE0] hover:border-[#E8D5C4]/35 shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <Icon className={cn("w-4 h-4 shrink-0", isNow ? "text-emerald-300" : "text-muted")} />
          <h3 className="font-editorial italic text-lg sm:text-xl font-normal text-[#F5EBE0] leading-snug">
            {entry.title}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-muted shrink-0">{entry.period}</span>
      </div>
      <p className="font-mono text-[11px] text-[#C4B4A5] mb-2">
        {entry.org}
        {entry.orgNote && <span className="text-muted"> · {entry.orgNote}</span>}
      </p>
      <p className="text-xs sm:text-[13px] text-[#D9C9B8] leading-relaxed font-sans">
        {entry.summary}
      </p>
      {entry.links && (
        <div className="mt-3">
          <EntryLinks entry={entry} />
        </div>
      )}
    </div>
  );
}

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Timeline line draws itself as the user scrolls through the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative py-24 sm:py-28 px-4 sm:px-6 md:px-12 overflow-hidden bg-[#DCC9AE]"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#B23A5B]/[0.04] rounded-full glow-soft pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[#4E3F33]/30 rounded-full glow-soft pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="// EXPERIENCE"
          title="Career Progression"
          subtitle="From learning the fundamentals to shipping a live store for a real client, and what I'm working on now."
          align="center"
          titleClassName="font-editorial !font-normal !text-5xl sm:!text-6xl md:!text-[5.25rem] tracking-[-0.01em] leading-[0.95]"
        />

        {/* Timeline */}
        <div className="relative mt-14 sm:mt-20">
          {/* Track */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-[#4E3F33]/25" />
          {/* Animated fill */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] -translate-x-1/2 overflow-hidden pointer-events-none">
            <motion.div
              style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress, transformOrigin: "top" }}
              className="w-full h-full bg-gradient-to-b from-emerald-400/70 via-[#B23A5B] to-[#4A0E17] will-change-transform"
            />
          </div>

          <ol className="flex flex-col gap-8 sm:gap-10">
            {experienceData.map((entry) => {
              const meta = KIND_META[entry.kind];
              const featured = entry.emphasis === "featured";
              return (
                <li key={entry.id} className="relative pl-10 sm:pl-16">
                  {/* Node */}
                  <div
                    className={cn(
                      "absolute left-4 sm:left-6 -translate-x-1/2 z-10 flex items-center justify-center rounded-full bg-[#3F3227]",
                      featured
                        ? "top-6 w-9 h-9 border-2 border-[#B23A5B] shadow-glow"
                        : "top-5 w-5 h-5 border-2 border-white/20"
                    )}
                    aria-hidden="true"
                  >
                    <span
                      className={cn(
                        "rounded-full",
                        meta.dot,
                        featured ? "w-3 h-3" : "w-2 h-2",
                        entry.kind === "now" && !shouldReduceMotion && "animate-pulse"
                      )}
                    />
                  </div>

                  {/* Kind tag */}
                  <span className="block font-mono text-[10px] font-bold tracking-[0.2em] text-[#5C4636] mb-2">
                    {meta.tag}
                  </span>

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    {featured ? (
                      <FeaturedEntry entry={entry} />
                    ) : entry.emphasis === "standard" ? (
                      <StandardEntry entry={entry} />
                    ) : (
                      <CompactEntry entry={entry} />
                    )}
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* What I bring */}
        <div className="mt-16 sm:mt-20">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#5C4636] font-semibold mb-4 text-center">
            What I bring to a team
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {strengthsData.map((strength) => (
              <div
                key={strength.title}
                className="p-4 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D45476]" />
                  <h4 className="font-heading text-sm font-bold text-[#F5EBE0]">
                    {strength.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-[13px] text-[#D9C9B8] leading-relaxed font-sans">
                  {strength.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
