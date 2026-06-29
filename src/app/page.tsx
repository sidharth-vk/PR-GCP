"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "@/lib/gsap";
import Hero from "@/components/Hero";
import NavigationPanel from "@/components/NavigationPanel";
import Header from "@/components/Header";
import { useMouseDrivenScroll } from "@/hooks/useMouseDrivenScroll";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const isAnimating = useRef(false);
  const isOpenRef = useRef(false);

  const heroContentRef = useRef<HTMLDivElement>(null);
  const panelInnerRef = useRef<HTMLDivElement>(null);
  const navBarRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const cardRowRef = useRef<HTMLDivElement>(null);

  // Mouse-driven horizontal scroll on card row — only active when panel is open
  useMouseDrivenScroll(cardRowRef, isOpen);

  const open = useCallback(() => {
    if (isAnimating.current || !panelInnerRef.current) return;
    isAnimating.current = true;

    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        isAnimating.current = false;
        isOpenRef.current = true;
        setIsOpen(true);
      },
    });

    // Hero content fades + scales
    if (heroContentRef.current) {
      tl.to(heroContentRef.current, { opacity: 0, scale: 0.95, duration: 0.8, ease: "power2.inOut" }, 0);
    }

    // Dock hides
    if (dockRef.current) {
      tl.to(dockRef.current, { opacity: 0, y: 20, duration: 0.4, ease: "power2.in" }, 0);
    }

    // Panel slides up
    tl.to(panelInnerRef.current, { y: 0, duration: 1, ease: "expo.out" }, 0.15);

    // Cards stagger in
    const cards = panelInnerRef.current.querySelectorAll(".chapter-card");
    if (cards.length) {
      tl.fromTo(cards, { opacity: 0, y: 60 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "expo.out" }, 0.45);
    }

    // Card images scale
    const images = panelInnerRef.current.querySelectorAll(".chapter-card-image");
    if (images.length) {
      tl.fromTo(images, { scale: 1.3 }, { scale: 1, stagger: 0.08, duration: 1.2, ease: "expo.out" }, 0.45);
    }

    // Footer
    if (footerRef.current) {
      tl.fromTo(footerRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.7);
    }
  }, []);

  const close = useCallback(() => {
    if (isAnimating.current || !panelInnerRef.current) return;
    isAnimating.current = true;

    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        isAnimating.current = false;
        isOpenRef.current = false;
        setIsOpen(false);
        // Reset card row position
        if (cardRowRef.current) {
          gsap.set(cardRowRef.current, { x: 0 });
        }
      },
    });

    if (footerRef.current) {
      tl.to(footerRef.current, { opacity: 0, y: 20, duration: 0.3, ease: "power2.in" }, 0);
    }

    const cards = panelInnerRef.current.querySelectorAll(".chapter-card");
    if (cards.length) {
      tl.to(cards, { opacity: 0, y: 40, stagger: 0.03, duration: 0.3, ease: "power2.in" }, 0);
    }

    tl.to(panelInnerRef.current, { y: "102%", duration: 0.8, ease: "expo.inOut" }, 0.2);

    if (heroContentRef.current) {
      tl.to(heroContentRef.current, { opacity: 1, scale: 1, duration: 0.8, ease: "expo.out" }, 0.4);
    }

    if (dockRef.current) {
      tl.to(dockRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" }, 0.6);
    }
  }, []);

  const toggle = useCallback(() => {
    if (isAnimating.current) return;
    if (isOpenRef.current) close();
    else open();
  }, [open, close]);

  // Wheel + touch listeners
  useEffect(() => {
    let cooldown = false;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimating.current || cooldown) return;

      cooldown = true;
      setTimeout(() => { cooldown = false; }, 1200);

      if (e.deltaY > 0 && !isOpenRef.current) open();
      else if (e.deltaY < 0 && isOpenRef.current) close();
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimating.current) return;
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < 30) return;
      if (delta > 0 && !isOpenRef.current) open();
      else if (delta < 0 && isOpenRef.current) close();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [open, close]);

  return (
    <main className="h-dvh w-full overflow-hidden">
      <Hero heroContentRef={heroContentRef} />
      <NavigationPanel
        panelInnerRef={panelInnerRef}
        navBarRef={navBarRef}
        footerRef={footerRef}
        dockRef={dockRef}
        cardRowRef={cardRowRef}
      />
      <Header isMenuOpen={isOpen} onMenuToggle={toggle} />
    </main>
  );
}
