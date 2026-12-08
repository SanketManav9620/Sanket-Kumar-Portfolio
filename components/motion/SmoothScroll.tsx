"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { useReducedMotion, useUserReducedMotion } from "@/hooks/useReducedMotion";

interface LenisContextType {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextType>({ lenis: null });

export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const userReducedMotion = useUserReducedMotion();

  useEffect(() => {
    // If reduced motion is preferred, do not enable smooth inertial scrolling
    if (shouldReduceMotion) {
      return;
    }

    let isDestroyed = false;
    let localLenis: Lenis | null = null;
    let cleanupAnchor: (() => void) | null = null;

    // Load Lenis lazily so it never blocks the first paint.
    import("lenis").then((LenisModule) => {
      if (isDestroyed) return;

      const LenisClass = LenisModule.default;
      const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

      // lerp-based smoothing follows the wheel closely (no floaty lag), and
      // autoRaf lets Lenis run its own single animation loop.
      const lenis = new LenisClass({
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
        autoRaf: true,
      });

      localLenis = lenis;
      setLenisInstance(lenis);

      // Support smooth scrolling for in-page anchor links (e.g., #projects, #experience)
      const handleAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
        if (!anchor) return;

        const href = anchor.getAttribute("href");
        if (!href) return;

        // Check if it's an on-page hash link
        if (href.startsWith("#") && href.length > 1) {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            e.preventDefault();
            // Lenis may be paused while an overlay (mobile menu / modal) is open;
            // resume it so the in-page jump still glides smoothly.
            lenis.start();
            lenis.scrollTo(targetElement as HTMLElement, {
              offset: -80,
              duration: 1,
              easing: easeOutQuart,
              force: true,
            });
          }
        }
      };

      document.addEventListener("click", handleAnchorClick);
      cleanupAnchor = () => document.removeEventListener("click", handleAnchorClick);
    });

    return () => {
      isDestroyed = true;
      if (cleanupAnchor) cleanupAnchor();
      if (localLenis) {
        localLenis.destroy();
        setLenisInstance(null);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance }}>
      {/* Honour the OS "reduce motion" setting for every framer-motion animation:
          transform/layout animations become instant, opacity fades are kept. */}
      <MotionConfig reducedMotion={userReducedMotion ? "always" : "user"}>{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
