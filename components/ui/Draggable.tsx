"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "framer-motion";
import { Hand, RotateCcw, Sparkles } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Moved-box store
   Every free (not snap-back) box registers here, wherever it is on the
   page, so one "Put stickers back" button can return them all.
   ------------------------------------------------------------------ */

const resetters = new Map<string, () => void>();
let movedIds = new Set<string>();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function markMoved(id: string) {
  if (movedIds.has(id)) return;
  movedIds = new Set(movedIds).add(id);
  emit();
}

function putEverythingBack() {
  resetters.forEach((reset) => reset());
  movedIds = new Set();
  emit();
}

function useMovedCount() {
  return useSyncExternalStore(
    subscribe,
    () => movedIds.size,
    () => 0
  );
}

/** Fixed button that appears once any box has been moved. */
export function DragResetButton() {
  const movedCount = useMovedCount();
  if (movedCount === 0) return null;
  return (
    <button
      type="button"
      onClick={putEverythingBack}
      className="fixed bottom-5 left-5 z-[90] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#4E3F33] text-[#F5EBE0] border-2 border-[#F5EBE0]/80 shadow-[4px_4px_0px_#4A0E17] font-mono text-xs font-bold hover:bg-[#4A0E17] transition-colors"
    >
      <RotateCcw className="w-3.5 h-3.5" />
      Put stickers back
    </button>
  );
}

/* ------------------------------------------------------------------
   Reward toast
   A one-time pat on the back once three different boxes have been moved.
   ------------------------------------------------------------------ */

const REWARD_AT = 3;
let rewardShown = false;

export function DragRewardToast() {
  const movedCount = useMovedCount();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (rewardShown || movedCount < REWARD_AT) return;
    rewardShown = true;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 5000);
    return () => window.clearTimeout(timer);
  }, [movedCount]);

  return (
    <div
      aria-live="polite"
      className="fixed inset-x-0 bottom-20 sm:bottom-6 z-[95] flex justify-center px-4 pointer-events-none"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="pointer-events-auto flex items-center gap-3 max-w-sm px-4 py-3 rounded-lg bg-[#F5EBE0] text-[#2B1E16] border-2 border-black shadow-[5px_5px_0px_#B23A5B]"
          >
            <span className="shrink-0 grid place-items-center w-9 h-9 rounded-md bg-[#B23A5B] border-2 border-black text-white">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-sm leading-snug">
              <strong className="font-heading font-black">You found the playground.</strong>{" "}
              <span className="text-[#5C4636]">
                Most visitors never drag a thing. Put them back with the button in the corner.
              </span>
            </span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Dismiss"
              className="shrink-0 self-start -mr-1 -mt-1 px-1.5 font-mono text-xs text-[#5C4636] hover:text-black"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------
   Drag playground
   A region (e.g. the hero) whose stickers can be left anywhere inside it.
   ------------------------------------------------------------------ */

interface PlaygroundContextValue {
  constraintsRef: React.RefObject<HTMLElement>;
}

const PlaygroundContext = createContext<PlaygroundContextValue | null>(null);

export function DragPlayground({
  constraintsRef,
  children,
}: {
  constraintsRef: React.RefObject<HTMLElement>;
  children: React.ReactNode;
}) {
  return (
    <PlaygroundContext.Provider value={{ constraintsRef }}>{children}</PlaygroundContext.Provider>
  );
}

/** A one-line hint that disappears once something has been moved. */
export function DragPlaygroundControls({ className }: { className?: string }) {
  const movedCount = useMovedCount();
  if (movedCount > 0) return null;
  return (
    <p
      className={cn(
        "hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#5C4636] select-none",
        className
      )}
    >
      <Hand className="w-3.5 h-3.5 text-[#D45476]" />
      The stickers and burgundy tags peel off. Drag them around.
    </p>
  );
}

/* ------------------------------------------------------------------
   Draggable
   ------------------------------------------------------------------ */

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER);
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

const RETURN_SPRING = { type: "spring", stiffness: 380, damping: 26 } as const;

type Bounds = "playground" | "section" | "viewport";
type BoxConstraints = { top: number; left: number; right: number; bottom: number };

interface DraggableProps {
  /** Unique on the page; needed for "Put stickers back". */
  id?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Spring back to its slot on release instead of staying where dropped. */
  snapBack?: boolean;
  /**
   * Only draggable with a mouse or trackpad. Use for links, buttons and
   * large cards, so a swipe on a phone still scrolls the page.
   */
  finePointerOnly?: boolean;
  /** Tilt while held, in degrees. */
  tilt?: number;
  /**
   * Where a free (not snap-back) box may go. "playground" (default) uses the
   * surrounding DragPlayground; "section" the nearest <section>; "viewport"
   * the visible screen, for boxes in the fixed navbar.
   */
  bounds?: Bounds;
  /**
   * Wiggle once, with a "drag me" tag, after the visitor has been idle for a
   * few seconds and nothing has been moved yet. Use on one box per page.
   */
  nudge?: boolean;
}

const NUDGE_IDLE_MS = 3000;
const ACTIVITY_EVENTS = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;

export function Draggable({
  id,
  children,
  className,
  style,
  snapBack = false,
  finePointerOnly = false,
  tilt = -3,
  bounds = "playground",
  nudge = false,
}: DraggableProps) {
  const ctx = useContext(PlaygroundContext);
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = !finePointerOnly || finePointer;

  const selfRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const [showNudge, setShowNudge] = useState(false);
  const didDrag = useRef(false);
  const [boxConstraints, setBoxConstraints] = useState<BoxConstraints | undefined>(undefined);

  const usesPlayground = bounds === "playground" && !!ctx;
  const free = !snapBack;

  const returnHome = useCallback(() => {
    animate(x, 0, RETURN_SPRING);
    animate(y, 0, RETURN_SPRING);
  }, [x, y]);

  // Free boxes register so "Put stickers back" can return them.
  useEffect(() => {
    if (!free || !id) return;
    resetters.set(id, returnHome);
    return () => {
      resetters.delete(id);
    };
  }, [free, id, returnHome]);

  // Idle nudge: once per page load, only while the box is on screen and the
  // visitor hasn't discovered dragging yet.
  useEffect(() => {
    if (!nudge || !enabled || reduceMotion) return;
    let idleTimer: number | undefined;
    let hideTimer: number | undefined;
    let done = false;

    const stop = () => {
      done = true;
      window.clearTimeout(idleTimer);
      ACTIVITY_EVENTS.forEach((ev) => window.removeEventListener(ev, onActivity));
    };
    const fire = () => {
      if (done) return;
      if (movedIds.size > 0) return stop();
      const r = selfRef.current?.getBoundingClientRect();
      const onScreen = !!r && r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
      if (!onScreen) return; // try again after the next bit of activity
      stop();
      setShowNudge(true);
      animate(rotate, [0, -14, 11, -8, 5, -2, 0], { duration: 1.1, ease: "easeInOut" });
      hideTimer = window.setTimeout(() => setShowNudge(false), 3200);
    };
    function onActivity() {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(fire, NUDGE_IDLE_MS);
    }

    ACTIVITY_EVENTS.forEach((ev) => window.addEventListener(ev, onActivity, { passive: true }));
    onActivity();
    return () => {
      stop();
      window.clearTimeout(hideTimer);
    };
  }, [nudge, enabled, reduceMotion, rotate]);

  // Section / viewport bounds are measured when the pointer goes down, as
  // offsets from the box's resting slot.
  const measureBounds = () => {
    if (!free || usesPlayground || !selfRef.current) return;
    const area =
      bounds === "section"
        ? selfRef.current.closest("section")?.getBoundingClientRect()
        : { top: 0, left: 0, right: window.innerWidth, bottom: window.innerHeight };
    if (!area) return;
    const r = selfRef.current.getBoundingClientRect();
    const slot = { top: r.top - y.get(), left: r.left - x.get(), right: r.right - x.get(), bottom: r.bottom - y.get() };
    setBoxConstraints({
      top: area.top - slot.top,
      left: area.left - slot.left,
      right: area.right - slot.right,
      bottom: area.bottom - slot.bottom,
    });
  };

  const positioned = /(absolute|fixed|sticky)/.test(className ?? "");

  return (
    <motion.div
      ref={selfRef}
      className={cn(
        !positioned && "relative",
        enabled && "cursor-grab active:cursor-grabbing touch-none",
        className
      )}
      style={{ x, y, rotate, ...style }}
      drag={enabled}
      dragConstraints={snapBack ? undefined : usesPlayground ? ctx?.constraintsRef : boxConstraints}
      dragSnapToOrigin={snapBack}
      dragElastic={snapBack ? 0.6 : 0.12}
      dragMomentum={free}
      dragTransition={{ power: 0.2, timeConstant: 180, bounceStiffness: 420, bounceDamping: 24 }}
      whileDrag={
        reduceMotion
          ? { zIndex: 60 }
          : { scale: 1.07, rotate: tilt, zIndex: 60, filter: "drop-shadow(6px 10px 0 rgba(0,0,0,0.45))" }
      }
      onPointerDownCapture={() => {
        didDrag.current = false;
        setShowNudge(false);
        measureBounds();
      }}
      onDragStart={() => {
        didDrag.current = true;
      }}
      onDragEnd={() => {
        if (id && free) markMoved(id);
      }}
      // A drag that ends over a link or button must not also click it.
      onClickCapture={(e) => {
        if (didDrag.current) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      {children}
      <AnimatePresence>
        {showNudge && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: 6, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 500, damping: 26 }}
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap px-2 py-1 rounded bg-[#2B1E16] text-[#F5EBE0] font-mono text-[10px] font-bold shadow-[2px_2px_0px_#B23A5B] before:absolute before:left-1/2 before:-translate-x-1/2 before:-top-1 before:w-2 before:h-2 before:rotate-45 before:bg-[#2B1E16] before:content-['']"
          >
            psst, drag me
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
