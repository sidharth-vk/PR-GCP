"use client";

import { useCallback, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * GSAP timeline for the hero entrance animation.
 * Sequence:
 *   1. Overlay fades from opaque to semi-transparent (reveal video)
 *   2. Title line 1 characters stagger upward through clip-path masks
 *   3. Subtitle words fade + slide in
 *   4. Title line 2 characters stagger upward
 *   5. Description fades in
 */

const EXPO_OUT = "expo.out";

export interface HeroRefs {
  sectionRef: React.RefObject<HTMLElement | null>;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  title1Ref: React.RefObject<HTMLHeadingElement | null>;
  title2Ref: React.RefObject<HTMLHeadingElement | null>;
  subtitleRef: React.RefObject<HTMLDivElement | null>;
  descriptionRef: React.RefObject<HTMLParagraphElement | null>;
}

export function useHeroAnimation() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const title1Ref = useRef<HTMLHeadingElement | null>(null);
  const title2Ref = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);

  const play = useCallback(() => {
    const tl = gsap.timeline({ defaults: { ease: EXPO_OUT } });

    // 1 — overlay: 75% → 50% (keeps text readable)
    tl.to(overlayRef.current, { opacity: 0.5, duration: 1.8, ease: "power2.out" }, 0);

    // 2 — title line 1 chars
    const c1 = title1Ref.current?.querySelectorAll(".char");
    if (c1?.length) {
      tl.fromTo(c1, { yPercent: 120 }, { yPercent: 0, stagger: 0.035, duration: 1, ease: EXPO_OUT }, 0.3);
    }

    // 3 — subtitle words
    const words = subtitleRef.current?.querySelectorAll(".word");
    if (words?.length) {
      tl.fromTo(words, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.7, ease: EXPO_OUT }, 0.8);
    }

    // 4 — title line 2 chars
    const c2 = title2Ref.current?.querySelectorAll(".char");
    if (c2?.length) {
      tl.fromTo(c2, { yPercent: 120 }, { yPercent: 0, stagger: 0.035, duration: 1, ease: EXPO_OUT }, 0.65);
    }

    // 5 — description
    if (descriptionRef.current) {
      tl.fromTo(descriptionRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 1.4);
    }

    return tl;
  }, []);

  const refs: HeroRefs = { sectionRef, videoRef, overlayRef, title1Ref, title2Ref, subtitleRef, descriptionRef };

  return { ...refs, play };
}
