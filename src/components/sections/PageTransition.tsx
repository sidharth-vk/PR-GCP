"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface PageTransitionProps {
  pageName: string;
  onComplete: () => void;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const BG = "#2c2c2a";
const CREAM = "#fcf7e8";

export default function PageTransition({ pageName, onComplete }: PageTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const obj = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        // Slide the overlay up after loading completes
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: EASE,
          delay: 0.3,
          onComplete: () => {
            setVisible(false);
            onComplete();
          },
        });
      },
    });

    // Count from 0 to 100
    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(obj.val)),
    });

    return () => { tl.kill(); };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: BG,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        paddingBottom: "clamp(5rem, 12vh, 10rem)",
        willChange: "transform",
      }}
    >
      {/* "Loading" in italic script */}
      <span
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 400,
          color: CREAM,
          lineHeight: 1,
          letterSpacing: "normal",
        }}
      >
        Loading
      </span>

      {/* Percentage counter */}
      <span
        style={{
          fontFamily: SANS,
          fontSize: "clamp(0.6rem, 0.8vw, 0.75rem)",
          fontWeight: 700,
          letterSpacing: "0.15em",
          color: CREAM,
          opacity: 0.6,
          marginTop: "0.75rem",
          marginBottom: "0.75rem",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {progress}%
      </span>

      {/* Page name in large serif uppercase — scaled to always fit one line */}
      <span
        style={{
          fontFamily: SERIF,
          fontSize: `clamp(2rem, ${(82 / Math.max((pageName.replace(/ /g, "").length * 0.65) + (pageName.split(" ").length - 1) * 0.3, 3)).toFixed(1)}vw, 11rem)`,
          fontWeight: 400,
          textTransform: "uppercase",
          color: CREAM,
          lineHeight: 0.85,
          letterSpacing: "normal",
          whiteSpace: "nowrap",
          textAlign: "center",
        }}
      >
        {pageName}
      </span>
    </div>
  );
}
