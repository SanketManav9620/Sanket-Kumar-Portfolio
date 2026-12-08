"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

/* ------------------------------------------------------------------
   On-site motion switch
   Visitors who never touched their system's "reduce motion" setting can
   still calm the page down from the footer. The choice is stored, and
   mirrored onto <html data-motion="reduced"> so CSS animations stop too.
   ------------------------------------------------------------------ */

export const MOTION_STORAGE_KEY = "motion-preference";

let userReduced = false;
let initialised = false;
const listeners = new Set<() => void>();

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  try {
    userReduced = window.localStorage.getItem(MOTION_STORAGE_KEY) === "reduced";
  } catch {
    userReduced = false;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setUserReducedMotion(reduced: boolean) {
  init();
  userReduced = reduced;
  try {
    window.localStorage.setItem(MOTION_STORAGE_KEY, reduced ? "reduced" : "full");
  } catch {
    // Private mode etc.: the switch still works for this visit.
  }
  document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  listeners.forEach((listener) => listener());
}

/** True when the visitor turned motion down with the on-site switch. */
export function useUserReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      init();
      return userReduced;
    },
    () => false
  );
}

/** True when the operating system asks for reduced motion. */
export function useSystemReducedMotion(): boolean {
  const framerReduced = useFramerReducedMotion();
  const [prefersReduced, setPrefersReduced] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return Boolean(framerReduced || prefersReduced);
}

/** True when motion should be kept to a minimum, for either reason. */
export function useReducedMotion(): boolean {
  const system = useSystemReducedMotion();
  const user = useUserReducedMotion();
  return system || user;
}
