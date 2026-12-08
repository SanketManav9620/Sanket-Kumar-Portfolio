"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLenis } from "@/components/motion/SmoothScroll";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE } from "@/lib/motion";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  setUserReducedMotion,
  useSystemReducedMotion,
  useUserReducedMotion,
} from "@/hooks/useReducedMotion";

/** Lets visitors calm the page down without changing their system settings. */
function MotionToggle() {
  const system = useSystemReducedMotion();
  const user = useUserReducedMotion();
  const reduced = system || user;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={reduced}
      disabled={system}
      onClick={() => setUserReducedMotion(!user)}
      title={system ? "Your device is set to reduce motion" : "Turn animations down across the site"}
      className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#F5EBE0]/20 text-[#E8D5C4] hover:border-[#F5EBE0]/45 hover:text-[#F5EBE0] transition-colors disabled:cursor-not-allowed disabled:hover:border-[#F5EBE0]/20"
    >
      <span
        aria-hidden
        className={cn(
          "relative inline-block w-7 h-4 rounded-full transition-colors",
          reduced ? "bg-[#B23A5B]" : "bg-[#F5EBE0]/25"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-[#F5EBE0] transition-transform",
            reduced && "translate-x-3"
          )}
        />
      </span>
      <span>{system ? "Motion reduced (device setting)" : "Reduce motion"}</span>
    </button>
  );
}

export function Footer() {
  const { lenis } = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.5,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative pt-20 pb-12 px-4 sm:px-6 md:px-12 border-t border-[#E8D5C4]/15 bg-[#4E3F33] border-t border-[#F5EBE0]/10 overflow-hidden">
      {/* Subtle top edge glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#B23A5B]/40 to-transparent" />

      <div className="max-w-6xl mx-auto flex flex-col gap-12 relative z-10">
        {/* Top Tier: Brand, Navigation links, and Back-to-Top Button */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/[0.05]">
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="btn-funky-tactile -rotate-2 w-9 h-9 rounded-md bg-[#4E3F33] border-2 border-[#B23A5B] flex items-center justify-center text-[#F5EBE0] font-mono text-xs font-black shadow-brutal-black">
              SK
            </div>
            <div>
              <p className="font-heading font-black text-[#F5EBE0] text-base tracking-tight">
                Sanket Kumar
              </p>
              <p className="font-mono text-xs text-[#C4B4A5]">
                Full-Stack Developer
              </p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-[#C4B4A5] hover:text-[#F5EBE0] transition-colors font-bold link-draw-underline pb-0.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top Button using Lenis */}
          <div>
            <MagneticButton
              onClick={scrollToTop}
              className="btn-funky-tactile rotate-2 flex items-center gap-2 px-4 py-2.5 rounded-md border-2 border-black bg-[#B23A5B] hover:bg-[#F5EBE0] hover:text-black text-white font-mono text-xs font-black transition-all shadow-brutal-black group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 icon-hover-lift transition-transform" />
            </MagneticButton>
          </div>
        </div>

        {/* Large Faded "SANKET KUMAR" Wordmark that reveals on scroll */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 0.06, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="w-full text-center overflow-hidden py-4 select-none pointer-events-none"
        >
          <span className="font-heading font-black text-[12vw] leading-none tracking-tighter text-white uppercase whitespace-nowrap block drop-shadow-sm">
            SANKET KUMAR
          </span>
        </motion.div>

        {/* Bottom Tier: Copyright, Tech disclaimer, and Timezone */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted/70 pt-2">
          <p>© {new Date().getFullYear()} Sanket Kumar. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span>Built with Next.js 14, Tailwind & Framer Motion</span>
            <MotionToggle />
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
            <span>Rohini, Delhi • UTC +05:30</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
