"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap";

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const EASE = "expo.out";
const CREAM = "#fcf7e8";

export default function ContactsCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = sectionRef.current?.querySelectorAll(".cta-reveal");
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: EASE,
            scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const renderTitle = useCallback(() => {
    return "Contact".split("").map((c, i) => (
      <span key={i} style={{ display: "inline-block", clipPath: "inset(-20% 0)", lineHeight: "inherit" }}>
        <span className="char" style={{ display: "inline-block", willChange: "transform" }}>{c}</span>
      </span>
    ));
  }, []);

  return (
    <article ref={sectionRef} style={{ background: "#212121", color: CREAM }}>
      {/* Hero section */}
      <section style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "clamp(5rem, 10vh, 10rem) 3vw clamp(3rem, 6vh, 6rem)",
      }}>
        {/* Logo */}
        <div className="cta-reveal" style={{ marginBottom: "1.5rem" }}>
          <img
            src="/logo-white.png"
            alt="Pernod Ricard India"
            style={{ height: "clamp(40px, 6vh, 70px)", width: "auto", objectFit: "contain" }}
          />
        </div>

        {/* Title */}
        <h3 className="cta-reveal" style={{
          fontFamily: SERIF,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 400,
          textTransform: "uppercase",
          letterSpacing: "normal",
          lineHeight: 0.95,
          margin: "1rem 0",
        }}>
          {renderTitle()}
        </h3>

        {/* Description */}
        <p className="cta-reveal" style={{
          fontFamily: SANS,
          fontSize: "clamp(0.6rem, 0.8vw, 0.75rem)",
          fontWeight: 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: "rgba(252,247,232,0.6)",
          textAlign: "center",
          maxWidth: "560px",
          lineHeight: 1.7,
          marginBottom: "clamp(2rem, 4vh, 4rem)",
        }}>
          We are here for every conversation — media, partners, talent, and trade. Our team is at your disposal.
        </p>

        {/* Image */}
        <div className="cta-reveal" style={{ overflow: "hidden", width: "clamp(280px, 35vw, 450px)" }}>
          <img
            src="/images/india/territory-gurugram.jpg"
            alt="Gurugram, India"
            style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block" }}
          />
        </div>

        {/* Address */}
        <p className="cta-reveal" style={{
          fontFamily: SANS,
          fontSize: "clamp(0.55rem, 0.7vw, 0.68rem)",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "rgba(252,247,232,0.5)",
          marginTop: "clamp(2rem, 4vh, 4rem)",
        }}>
          Where we are
        </p>

        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="cta-reveal" style={{
          fontFamily: SERIF,
          fontSize: "clamp(1.5rem, 4vw, 3rem)",
          fontWeight: 400,
          lineHeight: 1.3,
          textTransform: "uppercase",
          color: CREAM,
          textAlign: "center",
          textDecoration: "none",
          marginTop: "1rem",
          display: "block",
        }}>
          12th Floor, Tower B, DLF Cyber Park<br />
          Sector 20, Udyog Vihar, Phase III<br />
          Gurugram 122016, Haryana, India
        </a>
      </section>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(252,247,232,0.1)", margin: "0 3vw" }} />

      {/* Contact info */}
      <section style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "clamp(3rem, 6vh, 6rem) 3vw",
        gap: "clamp(0.5rem, 1vh, 1rem)",
      }}>
        <p className="cta-reveal" style={{
          fontFamily: SANS,
          fontSize: "clamp(0.55rem, 0.7vw, 0.68rem)",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "rgba(252,247,232,0.5)",
          marginBottom: "1rem",
        }}>
          How to reach us
        </p>

        {[
          { prefix: "T.", value: "+91 124 235 8001", href: "tel:+911242358001" },
          { prefix: "", value: "info.india@pernod-ricard.com", href: "mailto:info.india@pernod-ricard.com" },
          { prefix: "LI:", value: "Pernod Ricard India", href: "https://in.linkedin.com/company/pernodricardindia" },
          { prefix: "IG:", value: "@pernodricardindia", href: "https://www.instagram.com/pernodricardindia/" },
        ].map((item, i) => (
          <a
            key={i}
            href={item.href}
            className="cta-reveal"
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.2rem, 3.5vw, 2.5rem)",
              fontWeight: 400,
              textTransform: "uppercase",
              color: CREAM,
              textDecoration: "none",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            {item.prefix && <span style={{ fontFamily: SANS, fontSize: "0.6em", marginRight: "0.3em" }}>{item.prefix}</span>}
            {item.value}
          </a>
        ))}
      </section>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(252,247,232,0.1)", margin: "0 3vw" }} />

      {/* Footer */}
      <div style={{
        padding: "clamp(1.5rem, 3vh, 2.5rem) 3vw",
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "2rem",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          <p style={{ fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: CREAM }}>
            Pernod Ricard India Pvt. Ltd.
          </p>
          <p style={{ fontFamily: SANS, fontSize: "0.55rem", color: "rgba(252,247,232,0.45)", lineHeight: 1.6, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            12th Floor, Tower B, DLF Cyber Park<br />Gurugram 122016, Haryana<br />
            T. +91 124 235 8001<br />
            info.india@pernod-ricard.com
          </p>
        </div>

        <div className="hidden md:flex" style={{ flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ fontFamily: SANS, fontSize: "0.55rem", color: "rgba(252,247,232,0.4)", lineHeight: 1.75, textAlign: "center", letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 600 }}>
            We are a maker of premium spirits, an Indian business with a global parent, and a long-term builder of brands, livelihoods and trust.
          </p>
          <p style={{ fontFamily: SANS, fontSize: "0.5rem", color: "rgba(252,247,232,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginTop: "0.75rem" }}>
            Credits &copy; {new Date().getFullYear()}
          </p>
        </div>

        <div className="hidden md:flex" style={{ flexDirection: "column", alignItems: "flex-end", gap: "0.15rem" }}>
          {["Privacy Settings", "LinkedIn", "Instagram"].map((l) => (
            <a key={l} href="#" style={{ fontFamily: SANS, fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase", color: CREAM, textDecoration: "none", fontWeight: 600 }}>{l}</a>
          ))}
          <div style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.1rem" }}>
            <span style={{ fontFamily: SANS, fontSize: "0.5rem", color: "rgba(252,247,232,0.3)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Languages</span>
            {["English", "हिन्दी"].map((l) => (
              <a key={l} href="#" style={{ fontFamily: SANS, fontSize: "0.55rem", letterSpacing: "0.08em", textTransform: "uppercase", color: CREAM, textDecoration: "none" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
