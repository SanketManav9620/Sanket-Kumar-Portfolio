"use client";

import React from "react";
import { Draggable } from "@/components/ui/Draggable";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { CountUp } from "@/components/ui/CountUp";
import {
  GraduationCap,
  Sparkles,
  Calendar,
  MapPin,
  Award,
  Code2,
  Layers,
} from "lucide-react";

const STORY_PARAGRAPHS = [
  "I'm a final-year Computer Science student at BPIT, Delhi, graduating in 2027. I build web applications end to end: React and Next.js on the frontend, Node.js and Express APIs in TypeScript, and PostgreSQL, MongoDB and Redis underneath, with Python for ML work. The part I enjoy most is what users never see: how a request fails, retries and recovers.",
  "My internship at NK Enterprises (Jun–Aug 2026) was my first time building for a real client. I took a local baby-care shop online with nkenterprises.store, which now takes its orders and payments. Owning it from the first commit to production taught me what a demo skips: verifying payments on the server, keeping stock correct, and writing tests so a change never breaks checkout. Before that, an AI/ML training programme at Winovation Services gave me my Python and model-tuning foundations.",
  "On my own, I build projects to learn how systems behave under load and failure. OutSkill is a BullMQ + Redis email queue that survives restarts and enforces per-sender rate limits. ProResume AI turns Gemini's ratings into a rubric-based 100-point resume score. Reel Food is a short-video food discovery app with separate diner and restaurant roles.",
];

/**
 * Story paragraph that fades in once when it enters the viewport.
 * (Replaces a per-word scroll animation that recalculated ~250 elements
 * on every scroll frame and kept text dim until scrolled past.)
 */
function StoryParagraph({ paragraph }: { paragraph: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="font-story text-[15px] sm:text-base text-[#EFE3D6] leading-[1.7] tracking-normal [font-variation-settings:'SOFT'_50]"
    >
      {paragraph}
    </motion.p>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-10 sm:py-14 md:py-14 px-4 sm:px-6 md:px-12 overflow-hidden bg-[#DCC9AE]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-primary/[0.04] rounded-full glow-soft pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-secondary/[0.03] rounded-full glow-soft pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading with 33% reduced title & subtitle */}
        <SectionHeading
          label="// ABOUT ME"
          title="Curiosity, Code & Craft"
          subtitle="Who I am, where I've worked, and what I build on my own."
          className="mb-5 md:mb-6"
          titleClassName="font-story italic !font-semibold !text-4xl sm:!text-5xl md:!text-6xl tracking-tight [font-variation-settings:'SOFT'_100,'WONK'_1]"
          subtitleClassName="!mt-1.5 !text-xs sm:!text-[13px] !text-[#5C4636] max-w-2xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ================= LEFT COLUMN: Compact Photo (Reduced 40%) + Status Chip + Education Card ================= */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 w-full">
            {/* 1. Portrait Photo Card - 40% reduced width/height (max-w-[245px]) */}
            <div className="w-full max-w-[245px] sm:max-w-[250px] mx-auto lg:mx-0 relative">
              {/* Funky Persona Comic Sticker */}
              <div className="absolute -top-3.5 -right-2 z-30 btn-funky-tactile rotate-6 px-2.5 py-0.5 rounded-sm bg-[#4A0E17] text-[#F28EA9] border-2 border-[#D45476] shadow-[3px_3px_0px_#000000] font-mono text-[10px] font-black uppercase tracking-wider">
                ★ BPIT DELHI 2027
              </div>
              <TiltCard
                maxTilt={8}
                perspective={1200}
                className="p-0 border-0 bg-transparent overflow-visible"
              >
                {/* Rotating Glowing Gradient Border Container */}
                <div className="relative p-[2.5px] rounded-2xl overflow-hidden group/portrait shadow-glass">
                  {/* Rotating Conic Gradient Outer Border */}
                  <div
                    className="absolute -inset-[100%] animate-[spin_8s_linear_infinite] motion-reduce:animate-none"
                    style={{
                      background:
                        "conic-gradient(from 0deg at 50% 50%, #B23A5B 0deg, #F5EBE0 120deg, #D45476 240deg, #17110D 300deg, #B23A5B 360deg)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Ambient Glow Halo */}
                  <div
                    className="absolute -inset-2 opacity-40 blur-lg"
                    style={{
                      background:
                        "conic-gradient(from 0deg at 50% 50%, #B23A5B 0deg, #F5EBE0 120deg, #D45476 240deg, #17110D 300deg, #B23A5B 360deg)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Inner Photo Wrapper */}
                  <div className="relative rounded-[14px] overflow-hidden bg-[#17110D] z-10">
                    <div className="relative w-full aspect-[4/5] overflow-hidden">
                      <Image
                        src="/profile.jpg"
                        alt="Portrait of Sanket Kumar"
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 240px, 250px"
                        className="object-cover object-top filter contrast-[1.03] transition-transform duration-700 ease-out group-hover/portrait:scale-105"
                      />

                      {/* Vignette bottom gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4E3F33]/90 via-transparent to-transparent pointer-events-none" />

                      {/* Floating Location & Role Pill */}
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 p-2 rounded-lg bg-[#4E3F33]/95 border border-[#E8D5C4]/30 text-[10px] font-mono shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]">
                        <div className="flex items-center gap-1.5 text-white/90">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse motion-reduce:animate-none" />
                          <span>Rohini, Delhi</span>
                        </div>
                        <span className="text-secondary font-semibold">BPIT CSE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Status & Availability Chip */}
              <div className="mt-2.5 btn-funky-tactile -rotate-1 p-2 rounded-md border-2 border-[#D45476] bg-[#4A0E17] shadow-[4px_4px_0px_#000000] flex items-center justify-between gap-2 text-[11px] font-mono text-[#F28EA9]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping motion-reduce:animate-none" />
                  <span className="text-white/90 font-medium">Open to SDE Roles</span>
                </div>
                <span className="text-primary-light font-semibold">2027 Graduate</span>
              </div>
            </div>

            {/* 2. B.Tech in CSE Education Card (Positioned directly below Image) */}
            <SpotlightCard
              spotlightColor="rgba(178, 58, 91, 0.25)"
              className="p-3.5 sm:p-4 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] hover:border-[#B23A5B] transition-all card-hover-lift group shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
            >
              <div className="flex flex-col gap-2 pb-2.5 mb-2.5 border-b border-white/[0.06]">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#4A0E17] border-2 border-[#D45476] flex items-center justify-center text-[#F28EA9] shadow-[3px_3px_0px_#7A172B] shadow-glow icon-hover-lift shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xs sm:text-[13.5px] font-black text-[#F5EBE0] leading-tight">
                        B.Tech in Computer Science & Engineering
                      </h3>
                      <p className="font-mono text-[11px] text-[#E8D5C4] mt-0.5 font-bold">
                        Bhagwan Parshuram Institute of Technology, Delhi
                      </p>
                    </div>
                  </div>

                  {/* "Current" Badge */}
                  <div className="btn-funky-tactile rotate-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md border-2 border-[#4A0E17] bg-gradient-to-r from-[#7A172B] to-[#D45476] text-white font-mono text-[10px] font-black shrink-0 shadow-[3px_3px_0px_#4A0E17]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-secondary" />
                    </span>
                    <span>Current</span>
                  </div>
                </div>
              </div>

              {/* Education Details Grid */}
              <div className="grid grid-cols-2 gap-2 pt-0.5 text-[11px] font-mono text-[#D9C9B8]">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-muted" />
                  <span>2023 – 2027</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-muted" />
                  <span>Delhi, India</span>
                </div>
                <div className="col-span-2 flex items-center gap-1.5 pt-0.5">
                  <Award className="w-3 h-3 text-primary-light" />
                  <span className="font-bold text-[#F28EA9] bg-[#4A0E17] px-2 py-0.5 rounded border border-[#D45476]">CGPA: 9.05 / 10 (90.07%)</span>
                </div>
              </div>

              {/* Coursework & Focus Pillars */}
              <div className="mt-2.5 pt-2.5 border-t border-white/[0.04] flex flex-wrap gap-1">
                {[
                  "Data Structures & Algorithms",
                  "Object-Oriented Programming",
                  "DBMS & SQL",
                  "Operating Systems",
                  "Computer Networks",
                  "Machine Learning",
                ].map((course) => (
                  <span
                    key={course}
                    className="px-1.5 py-0.5 rounded text-[10px] font-mono border border-white/[0.07] bg-white/[0.02] text-[#D9C9B8] hover:border-white/25 hover:text-white transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>

          {/* ================= RIGHT COLUMN: 3-paragraph Story (33% smaller) & Quantified Metrics ================= */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
            {/* Story Paragraphs with Word-by-Word Scroll Illumination */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {STORY_PARAGRAPHS.map((paragraph, index) => {
                const stepLabels = [
                  "// 01 WHO I AM",
                  "// 02 INDUSTRY EXPERIENCE",
                  "// 03 PROJECTS & PROBLEM SOLVING"
                ];
                const badgeBorders = ["border-[#D45476]", "border-[#B23A5B]", "border-[#7A172B]"];
                const badgeColors = ["text-[#F28EA9]", "text-[#FAF5EE]", "text-[#FBD5DF]"];
                return (
                <div
                  key={index}
                  className="p-3.5 sm:p-4 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] text-[#F5EBE0] relative group hover:border-[#D45476] transition-all shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/[0.06]">
                    <span className={`font-mono text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#4A0E17] border ${badgeBorders[index]} ${badgeColors[index]} shadow-[2px_2px_0px_#000000]`}>
                      {stepLabels[index]}
                    </span>
                  </div>
                  <StoryParagraph paragraph={paragraph} />
                </div>
                );
              })}
            </div>

            {/* Animated CountUp Stats in Glass Cards - Same Font Size as original */}
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-secondary" />
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#5C4636] font-semibold">
                  At a Glance
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1. 400+ DSA Problems */}
                <Draggable snapBack finePointerOnly tilt={-2} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(178, 58, 91, 0.25)"
                  className="p-3.5 sm:p-4 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] hover:border-primary/50 transition-all flex flex-col justify-between card-hover-lift h-full shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Code2 className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-mono text-muted/80">LeetCode/GFG</span>
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#F5EBE0] tracking-tight">
                      <CountUp to={400} suffix="+" duration={2} />
                    </div>
                    <p className="font-mono text-xs text-[#E8D5C4] mt-0.5 font-bold">
                      DSA Problems
                    </p>
                    <p className="text-[11px] text-muted/70 mt-1 leading-snug">
                      On LeetCode & GeeksforGeeks
                    </p>
                  </div>
                </SpotlightCard>
                </Draggable>

                {/* 2. 90.07% Academic Score */}
                <Draggable snapBack finePointerOnly tilt={-2} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(245, 235, 224, 0.2)"
                  className="p-3.5 sm:p-4 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] hover:border-[#B23A5B] transition-all flex flex-col justify-between card-hover-lift h-full shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Award className="w-4 h-4 text-[#E8D5C4]" />
                    <span className="text-[10px] font-mono text-muted/80">9.05 CGPA</span>
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#F5EBE0] tracking-tight">
                      <CountUp to={90.07} decimals={2} suffix="%" duration={2.2} />
                    </div>
                    <p className="font-mono text-xs text-[#E8D5C4] mt-0.5 font-bold">
                      Academic Score
                    </p>
                    <p className="text-[11px] text-muted/70 mt-1 leading-snug">
                      Equivalent of 9.05 / 10 CGPA
                    </p>
                  </div>
                </SpotlightCard>
                </Draggable>

                {/* 3. Order-processing efficiency at NK Enterprises */}
                <Draggable snapBack finePointerOnly tilt={-2} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(212, 84, 118, 0.25)"
                  className="p-3.5 sm:p-4 rounded-xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] hover:border-primary/50 transition-all flex flex-col justify-between card-hover-lift h-full shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Layers className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-mono text-muted/80">NK Enterprises</span>
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#F5EBE0] tracking-tight">
                      <CountUp to={40} suffix="%" duration={1.8} />
                    </div>
                    <p className="font-mono text-xs text-[#F28EA9] mt-0.5 font-bold">
                      Order-Processing Gain
                    </p>
                    <p className="text-[11px] text-muted/70 mt-1 leading-snug">
                      From Razorpay checkout & an admin dashboard
                    </p>
                  </div>
                </SpotlightCard>
                </Draggable>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
