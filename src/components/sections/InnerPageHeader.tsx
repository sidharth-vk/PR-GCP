"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SANS = "var(--font-inter), system-ui, sans-serif";

export default function InnerPageHeader() {
  const [logoVisible, setLogoVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current <= 10) {
        setLogoVisible(true);
      } else if (current > lastScrollY.current) {
        setLogoVisible(false);
      } else {
        setLogoVisible(true);
      }
      lastScrollY.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "100px",
          padding: "0 3vw",
          mixBlendMode: "difference",
          color: "#fff",
          pointerEvents: "none",
        }}
      >
        <Link href="/" className="text-label" style={{ pointerEvents: "auto" }}>
          <span
            className="text-label__inner"
            data-label="Home"
            style={{ fontFamily: SANS, fontSize: "14px", fontWeight: 700, letterSpacing: "normal", lineHeight: "105%", textTransform: "uppercase" }}
          >
            Menu
          </span>
        </Link>

        <Link href="/contact" className="text-label" style={{ pointerEvents: "auto" }}>
          <span
            className="text-label__inner"
            data-label="Contacts"
            style={{ fontFamily: SANS, fontSize: "14px", fontWeight: 700, letterSpacing: "normal", lineHeight: "105%", textTransform: "uppercase" }}
          >
            Contacts
          </span>
        </Link>
      </header>

      {/* Logo — outside mix-blend-difference so it stays pure white */}
      <Link
        href="/"
        style={{
          position: "fixed",
          top: "50px",
          left: "50%",
          zIndex: 51,
          pointerEvents: "auto",
          transform: `translate(-50%, ${logoVisible ? "-50%" : "-120%"})`,
          opacity: logoVisible ? 1 : 0,
          transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease",
        }}
      >
        <img
          src="/logo-white.png"
          alt="Pernod Ricard India"
          style={{ height: "clamp(80px, 11vh, 130px)", width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)" }}
        />
      </Link>
    </>
  );
}
