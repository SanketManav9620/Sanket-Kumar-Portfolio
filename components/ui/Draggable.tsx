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
import { animate, motion, useMotionValue } from "framer-motion";
import { Hand, RotateCcw } from "lucide-react";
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
}

export function Draggable({
  id,
  children,
  className,
  style,
  snapBack = false,
  finePointerOnly = false,
  tilt = -3,
  bounds = "playground",
}: DraggableProps) {
  const ctx = useContext(PlaygroundContext);
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = !finePointerOnly || finePointer;

  const selfRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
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
      style={{ x, y, ...style }}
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
    </motion.div>
  );
}
