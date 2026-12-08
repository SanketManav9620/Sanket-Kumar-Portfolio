"use client";

import { useEffect } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";

/**
 * Locks page scrolling while an overlay (modal, mobile menu) is open.
 * Pauses Lenis too — otherwise its wheel hijacking keeps moving the page
 * behind the overlay and blocks native scrolling inside it.
 */
export function useScrollLock(active: boolean) {
  const { lenis } = useLenis();

  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [active, lenis]);
}
