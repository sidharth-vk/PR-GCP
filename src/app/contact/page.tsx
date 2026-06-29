"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import { CONTACT_CHANNELS } from "@/content/india";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const CREAM = "#fcf7e8";

export default function ContactPage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = mainRef.current?.querySelectorAll(".ct-reveal");
      if (els?.length) {
        gsap.fromTo(els, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: "expo.out",
          scrollTrigger: { trigger: mainRef.current, start: "top 80%", toggleActions: "play none none none" },
        });
      }
    }, mainRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <PageWrapper pageName="Contact">
      <InnerPageHeader />
      <main ref={mainRef} style={{ background: "#212121", color: CREAM, minHeight: "100vh" }}>

        {/* Hero — logo + title */}
        <section style={{
          position: "relative",
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "clamp(8rem, 15vh, 14rem) 3vw clamp(3rem, 5vh, 5rem)",
          overflow: "hidden",
        }}>
          {/* Video background */}
          <video
            autoPlay muted loop playsInline
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
          >
            <source src="/videos/contact.mp4" type="video/mp4" />
          </video>
          {/* Dark overlay */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 1 }} />
          <div className="ct-reveal" style={{ position: "relative", zIndex: 2 }}>
            <img src="/logo-white.png" alt="Pernod Ricard India" style={{ height: "clamp(60px, 10vh, 100px)", width: "auto", objectFit: "contain" }} />
          </div>

          <h1 className="ct-reveal" style={{
            position: "relative", zIndex: 2,
            fontFamily: SERIF, fontSize: "clamp(3rem, 8vw, 5.5rem)", fontWeight: 400,
            textTransform: "uppercase", letterSpacing: "normal", lineHeight: 0.95,
            marginTop: "1.5rem",
          }}>
            Contact
          </h1>

          <p className="ct-reveal" style={{
            position: "relative", zIndex: 2,
            fontFamily: SANS, fontSize: "clamp(0.65rem, 0.85vw, 0.8rem)", fontWeight: 600,
            letterSpacing: "0.04em", textTransform: "uppercase", color: "rgba(252,247,232,0.55)",
            textAlign: "center", maxWidth: "560px", lineHeight: 1.7, marginTop: "clamp(1.5rem, 3vh, 3rem)",
          }}>
            We are here for every conversation — media, partners, talent, and trade. Our team is at your disposal.
          </p>

          {/* Building image */}
          <div className="ct-reveal" style={{ position: "relative", zIndex: 2, overflow: "hidden", width: "clamp(280px, 35vw, 450px)", marginTop: "clamp(2.5rem, 5vh, 5rem)" }}>
            <img
              src="/images/pages/investors/00-pernod-20ricard-20hq.jpg"
              alt="Corporate office"
              style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block" }}
            />
          </div>
        </section>

        {/* Address */}
        <section style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "clamp(2rem, 4vh, 4rem) 3vw",
        }}>
          <p className="ct-reveal" style={{
            fontFamily: SANS, fontSize: "clamp(0.55rem, 0.7vw, 0.68rem)", fontWeight: 700,
            letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(252,247,232,0.5)",
          }}>
            Where we are
          </p>

          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="ct-reveal" style={{
            fontFamily: SERIF, fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 400,
            lineHeight: 1.3, textTransform: "uppercase", color: CREAM, textAlign: "center",
            textDecoration: "none", marginTop: "1rem", display: "block",
          }}>
            12th Floor, Tower B, DLF Cyber Park<br />
            Sector 20, Udyog Vihar, Phase III<br />
            Gurugram 122016, Haryana, India
          </a>
        </section>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(252,247,232,0.1)", margin: "0 3vw" }} />

        {/* Contact channels — 2-column */}
        <section style={{
          padding: "clamp(3rem, 6vh, 6rem) 3vw",
          maxWidth: "1100px",
          margin: "0 auto",
        }}>
          <h3 className="ct-reveal" style={{
            fontFamily: SANS, fontSize: "clamp(0.55rem, 0.7vw, 0.68rem)", fontWeight: 700,
            letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(252,247,232,0.5)",
            textAlign: "center", marginBottom: "clamp(2rem, 4vh, 4rem)",
          }}>
            How to reach us
          </h3>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "clamp(2rem, 4vw, 4rem)",
          }}>
            {CONTACT_CHANNELS.map((ch, i) => (
              <div key={i} className="ct-reveal" style={{
                borderTop: "1px solid rgba(252,247,232,0.1)",
                paddingTop: "clamp(1.2rem, 2vh, 2rem)",
              }}>
                <h4 style={{
                  fontFamily: SERIF, fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)", fontWeight: 400,
                  textTransform: "uppercase", color: CREAM, marginBottom: "0.5rem",
                }}>
                  {ch.audience}
                </h4>
                <p style={{
                  fontFamily: SANS, fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)", fontWeight: 600,
                  letterSpacing: "0.04em", textTransform: "uppercase",
                  color: "rgba(252,247,232,0.45)", lineHeight: 1.7,
                }}>
                  {ch.detail}
                </p>
                <p style={{
                  fontFamily: SANS, fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)", fontWeight: 700,
                  letterSpacing: "0.04em", textTransform: "uppercase", color: CREAM,
                  marginTop: "0.75rem",
                }}>
                  {ch.action}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(252,247,232,0.1)", margin: "0 3vw" }} />

        {/* Large contact links */}
        <section style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "clamp(3rem, 6vh, 6rem) 3vw", gap: "clamp(0.5rem, 1vh, 1rem)",
        }}>
          {[
            { prefix: "T.", value: "+91 124 235 8001", href: "tel:+911242358001" },
            { prefix: "", value: "info.india@pernod-ricard.com", href: "mailto:info.india@pernod-ricard.com" },
            { prefix: "LI:", value: "Pernod Ricard India", href: "https://in.linkedin.com/company/pernodricardindia" },
            { prefix: "IG:", value: "@pernodricardindia", href: "https://www.instagram.com/pernodricardindia/" },
          ].map((item, i) => (
            <a key={i} href={item.href} className="ct-reveal" style={{
              fontFamily: SERIF, fontSize: "clamp(1.2rem, 3.5vw, 2.5rem)", fontWeight: 400,
              textTransform: "uppercase", color: CREAM, textDecoration: "none", textAlign: "center", lineHeight: 1.3,
            }}>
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
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2rem",
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
            <p style={{ fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: CREAM }}>
              Pernod Ricard India Pvt. Ltd.
            </p>
            <p style={{ fontFamily: SANS, fontSize: "0.55rem", color: "rgba(252,247,232,0.45)", lineHeight: 1.6, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              12th Floor, Tower B, DLF Cyber Park<br />Gurugram 122016, Haryana<br />
              T. +91 124 235 8001<br />info.india@pernod-ricard.com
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
      </main>
    </PageWrapper>
  );
}
