"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { useHeroAnimation } from "@/hooks/useHeroAnimation";
import SplitText from "@/components/SplitText";

interface HeroProps {
  heroContentRef: React.RefObject<HTMLDivElement | null>;
}

export default function Hero({ heroContentRef }: HeroProps) {
  const {
    sectionRef,
    videoRef,
    overlayRef,
    title1Ref,
    title2Ref,
    subtitleRef,
    descriptionRef,
    play,
  } = useHeroAnimation();

  useEffect(() => {
    const ctx = gsap.context(() => { play(); }, sectionRef);
    return () => ctx.revert();
  }, [play]);

  return (
    <section ref={sectionRef} className="fixed inset-0 z-[5] overflow-hidden">
      {/* Video background */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-bg.mp4"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark cinematic overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-black/75 will-change-[opacity]" />

      {/* Content */}
      <div
        ref={heroContentRef}
        className="hero-content relative z-10 flex h-full w-full flex-col items-center justify-center will-change-transform"
        style={{ paddingTop: "10vh" }}
      >
        {/* Title line 1 */}
        <SplitText
          ref={title1Ref}
          text="Crafted"
          as="h1"
          className="hero-title font-display uppercase text-cream text-center"
        />

        {/* Subtitle row */}
        <div
          ref={subtitleRef}
          className="flex items-center justify-center"
          style={{ gap: "clamp(4rem, 18vw, 14rem)", padding: "0.15em 0" }}
        >
          <span className="word inline-block font-body text-[14px] uppercase text-cream/50" style={{ letterSpacing: "normal" }}>
            since 1993
          </span>
          <span className="word inline-block font-body text-[14px] uppercase text-cream/50" style={{ letterSpacing: "normal" }}>
            India
          </span>
        </div>

        {/* Title line 2 */}
        <SplitText
          ref={title2Ref}
          text="Legacy"
          as="h1"
          className="hero-title font-display uppercase text-cream text-center"
        />

        {/* Description */}
        <p
          ref={descriptionRef}
          className="absolute bottom-[15vh] left-1/2 -translate-x-1/2 w-full max-w-[560px] text-center font-body text-[11px] md:text-[13px] uppercase tracking-[0.08em] leading-[1.7] text-cream/30 opacity-0 px-6"
        >
          A maker of premium spirits, an Indian business with a global
          parent, and a long-term builder of brands, livelihoods and trust.
        </p>
      </div>
    </section>
  );
}
