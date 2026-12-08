"use client";

import React from "react";
import { Draggable } from "@/components/ui/Draggable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { MARQUEE_ROW_1, MARQUEE_ROW_2, TechItem } from "@/components/ui/TechIcons";
import { skillsData, type SkillIconName } from "@/data/skills";
import {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  Wrench,
  CheckCircle2,
  FolderGit2,
} from "lucide-react";

const CATEGORY_ICONS: Record<SkillIconName, React.ComponentType<{ className?: string }>> = {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  Wrench,
};

function MarqueeCard({ item }: { item: TechItem }) {
  const IconComponent = item.icon;

  return (
    <div
      style={
        {
          "--glow-color": item.glow,
          "--brand-color": item.color,
        } as React.CSSProperties
      }
      className="group relative flex items-center gap-3 px-4 py-2.5 rounded-xl text-[#F5EBE0] btn-funky-tactile border border-[#F5EBE0]/[0.16] bg-[#4E3F33] hover:shadow-[0_18px_36px_-16px_rgba(58,40,26,0.6)] hover:border-[#D45476] shrink-0 shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
    >
      <div className="w-6 h-6 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
        <IconComponent className="w-5 h-5" />
      </div>

      <div className="flex flex-col text-left">
        <span className="text-xs font-semibold text-[#F5EBE0] tracking-tight font-black group-hover:text-white transition-colors">
          {item.name}
        </span>
        <span className="text-[9px] font-mono uppercase tracking-wider text-muted/70">
          {item.category}
        </span>
      </div>
    </div>
  );
}

export function TechStack() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 overflow-hidden bg-[#DCC9AE]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#B23A5B]/[0.05] rounded-full glow-soft pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <SectionHeading
          label="// SKILLS"
          title="Tools of the Craft"
          subtitle="What I use day to day, grouped by area, with the projects where each one is used."
          align="center"
          titleClassName="font-sign !font-normal uppercase !text-[2rem] sm:!text-[2.75rem] md:!text-[3.25rem] tracking-[0.01em] leading-none"
        />

        {/* Infinite Marquee Rows with Edge Fade Masks */}
        <div className="relative my-12 flex flex-col gap-5 marquee-mask overflow-hidden py-3">
          {/* Row 1: Leftward Marquee */}
          <div className="group overflow-hidden flex">
            <div
              className="animate-marquee-left flex gap-4 shrink-0 group-hover:[animation-play-state:paused]"
            >
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
                <MarqueeCard key={`row1-${item.name}-${idx}`} item={item} />
              ))}
            </div>
          </div>

          {/* Row 2: Rightward Marquee */}
          <div className="group overflow-hidden flex">
            <div
              className="animate-marquee-right flex gap-4 shrink-0 group-hover:[animation-play-state:paused]"
            >
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
                <MarqueeCard key={`row2-${item.name}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Categorized Skills Grid with SpotlightCard */}
        <div className="mt-20">
          <Reveal delay={0.1} width="100%">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#3a3229]/15">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <h3 className="font-heading text-xl font-bold text-[#2B1E16] tracking-tight font-black">
                  By Area
                </h3>
              </div>
              <span className="font-mono text-xs text-[#5C4636] uppercase tracking-wider">
                {skillsData.length} areas · ✓ = used most
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.map((cat, index) => {
              const IconComp = CATEGORY_ICONS[cat.iconName];

              return (
                <Reveal
                  key={cat.id}
                  delay={0.1 + index * 0.08}
                  width="100%"
                  className="h-full"
                >
                  <SpotlightCard
                    spotlightColor={cat.spotlightColor}
                    className="h-full flex flex-col p-6 text-[#F5EBE0] bg-[#4E3F33] border border-[#F5EBE0]/[0.16] hover:border-[#B23A5B] rounded-2xl hover:shadow-[0_18px_36px_-16px_rgba(58,40,26,0.6)] transition-all duration-300 card-hover-lift group shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 icon-hover-lift"
                          style={{
                            backgroundColor: `${cat.accentColor}18`,
                            color: cat.accentColor,
                          }}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>

                        <span
                          className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border"
                          style={{
                            borderColor: `${cat.accentColor}55`,
                            color: "#F5EBE0",
                            backgroundColor: `${cat.accentColor}1f`,
                          }}
                        >
                          {cat.skills.length} skills
                        </span>
                      </div>

                      <h4 className="font-sign text-[15px] font-normal uppercase text-[#F5EBE0] tracking-[0.02em] leading-tight mb-1.5">
                        {cat.title}
                      </h4>
                      <p className="text-xs text-[#C4B4A5] leading-relaxed mb-6 font-sans">
                        {cat.description}
                      </p>
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2 pt-2 mb-4 border-t border-white/[0.05]">
                      {cat.skills.map((skill) => (
                        <Draggable key={skill.name} snapBack tilt={-4}>
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium border transition-all duration-200 btn-funky-tactile bg-[#3F3227] border border-[#E8D5C4]/25 text-[#E8D5C4] hover:border-[#D45476] hover:text-[#F28EA9] shadow-[2px_2px_0px_#4A0E17] select-none"
                        >
                          {skill.highlight && (
                            <CheckCircle2
                              className="w-3 h-3 shrink-0"
                              style={{ color: cat.accentColor }}
                            />
                          )}
                          <span>{skill.name}</span>
                        </span>
                        </Draggable>
                      ))}
                    </div>

                    {/* Where it is used */}
                    <div className="flex items-start gap-1.5 mt-auto pt-3 border-t border-white/[0.05] text-[11px] font-mono text-muted">
                      <FolderGit2 className="w-3.5 h-3.5 shrink-0 mt-px" style={{ color: cat.accentColor }} />
                      <span>
                        <span className="text-[#E8D5C4]">Used in:</span> {cat.usedIn.join(" · ")}
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
