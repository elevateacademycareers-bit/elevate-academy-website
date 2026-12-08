"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const scrollSpeed = 36;

export function AchievementRail({
  children,
  label = "Achievement photos",
  compact = false,
}: {
  children: ReactNode;
  label?: string;
  compact?: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [touchPaused, setTouchPaused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const slides = Children.toArray(children);
  const slideClassName = compact
    ? "w-[61.6%] shrink-0 px-2 md:w-[40.6%] md:px-3 lg:w-[32.2%]"
    : "w-[88%] shrink-0 px-2 md:w-[58%] md:px-3 lg:w-[46%]";
  const canScroll = slides.length > 1;
  const paused = touchPaused || touching || hovered || focused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || paused || reducedMotion || !canScroll) return;

    let frame = 0;
    let previousTime: number | undefined;
    let distance = 0;
    const move = (time: number) => {
      const loopWidth = track.scrollWidth / 2;
      if (previousTime !== undefined && loopWidth > viewport.clientWidth) {
        distance += Math.min(time - previousTime, 50) * scrollSpeed / 1000;
        const pixels = Math.floor(distance);
        if (pixels > 0) {
          viewport.scrollLeft = (viewport.scrollLeft + pixels) % loopWidth;
          distance -= pixels;
        }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(move);
    };
    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, [canScroll, paused, reducedMotion]);

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-label={label}
      tabIndex={canScroll ? 0 : undefined}
      className="overflow-x-auto"
      onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "touch" && event.isPrimary) setTouching(true);
      }}
      onPointerUp={(event) => {
        if (event.pointerType !== "touch" || !event.isPrimary) return;
        setTouching(false);
        setTouchPaused((value) => !value);
      }}
      onPointerCancel={(event) => {
        if (event.pointerType !== "touch" || !event.isPrimary) return;
        setTouching(false);
        setTouchPaused(true);
      }}
    >
      <div ref={trackRef} className="flex">
        {slides.map((slide, index) => (
          <div key={index} className={slideClassName}>
            {slide}
          </div>
        ))}
        {canScroll && !reducedMotion && slides.map((slide, index) => (
          <div key={index} aria-hidden="true" inert className={slideClassName}>
            {slide}
          </div>
        ))}
      </div>
    </div>
  );
}
