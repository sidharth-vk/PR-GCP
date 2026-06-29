"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Maps cursor X position to horizontal translation of a container.
 *
 * When cursor is at the left edge → container translates right (shows first cards)
 * When cursor is at the right edge → container translates left (shows last cards)
 * When cursor is at center → container at midpoint
 *
 * Uses GSAP for smooth interpolation (no jitter).
 */
export function useMouseDrivenScroll(
  containerRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean
) {
  const targetX = useRef(0);
  const currentX = useRef(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const container = containerRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const vw = window.innerWidth;
      // Normalize mouse position: 0 (left edge) to 1 (right edge)
      const ratio = e.clientX / vw;

      // Calculate how much the container overflows
      const containerWidth = container.scrollWidth;
      const viewportWidth = vw;
      const overflow = containerWidth - viewportWidth;

      if (overflow <= 0) return;

      // Map ratio to translation: 0 at left edge → -overflow at right edge
      targetX.current = -(ratio * overflow);
    };

    // Smooth interpolation with GSAP
    const tick = () => {
      if (!containerRef.current) return;
      gsap.to(containerRef.current, {
        x: targetX.current,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true,
      });
    };

    // Set up GSAP ticker for smooth updates
    const onMouseMove = (e: MouseEvent) => {
      handleMouseMove(e);
      tick();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Set initial position to center
    const overflow = container.scrollWidth - window.innerWidth;
    if (overflow > 0) {
      targetX.current = -(overflow * 0.15); // Start slightly left-of-center to show 001
      gsap.set(container, { x: targetX.current });
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [containerRef, enabled]);
}
