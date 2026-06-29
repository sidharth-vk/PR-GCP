"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";
import { INDIA_BRANDS } from "@/content/india";
import { BRAND_DETAILS } from "@/content/brands-detail";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS  = "var(--font-inter), system-ui, sans-serif";
const INK   = "#1a1814";
const GOLD  = "#b8955a";

const SLUG_MAP: Record<string, string> = {
  "Royal Stag":    "royal-stag",
  "Blenders Pride":"blenders-pride",
  "100 Pipers":    "100-pipers",
  "Seagram's":     "seagrams-gin",
  "Chivas Regal":  "chivas",
  "The Glenlivet": "the-glenlivet",
  "Ballantine's":  "ballantines",
  "Jameson":       "jameson",
  "Absolut":       "absolut",
  "Beefeater":     "beefeater",
  "Jacob's Creek": "kenwood",
};

const LOGO_MAP: Record<string, string> = {
  "100-pipers":         "/images/pernod/85-100-pipers_240.png",
  "aberlour":           "/images/pernod/49-aberlour_logo_240.png",
  "absolut":            "/images/pernod/35-brand-absolut-logo-240px_1.png",
  "altos":              "/images/pernod/50-brand-altos-logo-240px_0.png",
  "ararat":             "/images/pernod/86-brand-ararat-logo-240px.png",
  "augier":             "/images/pernod/51-brand-augier-logo-blue-240px.png",
  "avion":              "/images/pernod/52-brand-avion-logo-240px.png",
  "ballantines":        "/images/pernod/36-ballantines_logo_240.png",
  "beefeater":          "/images/pernod/37-beefeater-logo_240.png",
  "belaire":            "/images/pernod/69-belaire.png",
  "blenders-pride":     "/images/pernod/87-blenders-pride_240.png",
  "bumbu":              "/images/pernod/62-bumbu.png",
  "chivas":             "/images/pernod/38-chivas_logo_blue_240.png",
  "codigo-1530":        "/images/pernod/64-codigo_logo_blue.png",
  "del-maguey":         "/images/pernod/53-brand-delmaguey-logo-240px.png",
  "havana-club":        "/images/pernod/39-havana_club_logo-resize_blue.png",
  "imperial":           "/images/pernod/88-imperial_logo_240.png",
  "italicus":           "/images/pernod/55-brand-italicus-logo-240px_0.png",
  "jp-wisers":          "/images/pernod/89-brand_jpwiser_logo_blue.png",
  "jameson":            "/images/pernod/40-brand-jameson-logo-240px.png",
  "jeffersons":         "/images/pernod/56-jeffersons-bourbon-blue.png",
  "kahlua":             "/images/pernod/90-kahlua-logo_240.png",
  "kenwood":            "/images/pernod/100-brand-kenwood-logo-240px_0.png",
  "kinobi":             "/images/pernod/82-knb_logo_250.png",
  "la-hechicera":       "/images/pernod/67-la-20hechicera-202.png",
  "lillet":             "/images/pernod/57-logo_lillet_blue_240.png",
  "long-john":          "/images/pernod/91-brand-long-john-logo-240px.png",
  "longitude-77":       "/images/pernod/68-logo_longitude_blue.png",
  "malibu":             "/images/pernod/41-malibu_logo_240.png",
  "malfy":              "/images/pernod/59-malfy_blue_240.png",
  "martell":            "/images/pernod/43-martell_logo_240.png",
  "method-and-madness": "/images/pernod/60-brand-method-and-madness-logo-240px.png",
  "midleton-very-rare": "/images/pernod/61-brand-midleton-very-rare-logo-240px.png",
  "monkey-47":          "/images/pernod/70-brand-monkey-47-logo-240px.png",
  "mumm":               "/images/pernod/44-brand-mumm-logo-240px.png",
  "ojo-de-tigre":       "/images/pernod/42-ojo-de-tigre-logo_bleu.png",
  "olmeca":             "/images/pernod/92-brand-olmeca-logo-240px.png",
  "ostoya":             "/images/pernod/73-ostoya-logo_240.png",
  "passport-scotch":    "/images/pernod/93-brand-passport-scotch-logo-240px.png",
  "pastis-51":          "/images/pernod/94-pastis_51_logo_240.png",
  "pernod":             "/images/pernod/74-brand-pernod-logo-240px.png",
  "perrier-jouet":      "/images/pernod/45-brand-perrier-jouet-logo-240px.png",
  "plymouth-gin":       "/images/pernod/75-brand-plymouth-gin-logo-240px.png",
  "powers":             "/images/pernod/76-brand-powers-logo-240px.png",
  "rabbit-hole":        "/images/pernod/77-brand-rabbit-hole-logo-240px.png",
  "ramazzotti":         "/images/pernod/95-logo-ramazzotti_240.png",
  "redbreast":          "/images/pernod/78-brand-redbreast-logo-240px.png",
  "ricard":             "/images/pernod/46-brand-ricard-logo-240px.png",
  "royal-salute":       "/images/pernod/47-brand-royal-salute-logo-240px.png",
  "royal-stag":         "/images/pernod/96-royal-stag-logo-240.png",
  "scapa":              "/images/pernod/79-brand-scapa-logo-240px_0.png",
  "seagrams-gin":       "/images/pernod/97-brand-seagrams-gin-logo-240px.png",
  "smooth-ambler":      "/images/pernod/80-brand-smooth-ambler-logo-240px.png",
  "something-special":  "/images/pernod/98-brand-something-special-logo-240px.png",
  "green-spot":         "/images/pernod/54-spot_whiskeys.png",
  "suze":               "/images/pernod/81-brand-suze-logo-240px.png",
  "the-glenlivet":      "/images/pernod/48-the-glenlivet_logo_240.png",
  "tx":                 "/images/pernod/83-brand-tx-logo-240px_0.png",
  "ungava":             "/images/pernod/84-brand-ungava-logo-240px.png",
  "wyborowa":           "/images/pernod/99-logo-wyborowa-250-new.png",
  /* previously missing */
  "elyx":                    "/images/pernod/65-brand-absolut-elyx-logo-240px.png",
  "chateau-sainte-marguerite": "/images/pernod/63-stmarguerite_newlogo_cmyk_anthracite_prod_250326.png",
  "secret-speyside":         "/images/pernod/71-brand-secret-speyside-logo-240px.png",
  "deacon":                  "/images/pernod/72-the_deacon.png",
  "lot-no-40":               "/images/pernod/58-brand-lotno-40-logo-240px.png",
  "l-orbe":                  "/images/pernod/66-logo_l-orbe_250-blue.png",
};

const ALL_CATEGORIES = ["All", ...Array.from(new Set(BRAND_DETAILS.map((b) => b.category))).sort()];

export default function BrandsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const gridRef  = useRef<HTMLDivElement>(null);
  const heroRef  = useRef<HTMLElement>(null);
  const h1Ref    = useRef<HTMLHeadingElement>(null);
  const descRef  = useRef<HTMLParagraphElement>(null);
  const tagRef   = useRef<HTMLParagraphElement>(null);

  const filtered = activeCategory === "All"
    ? BRAND_DETAILS
    : BRAND_DETAILS.filter((b) => b.category === activeCategory);

  /* Hero entrance */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (tagRef.current)  tl.fromTo(tagRef.current,  { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 }, 0.3);
      if (h1Ref.current)   tl.fromTo(h1Ref.current,   { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1 }, 0.45);
      if (descRef.current) tl.fromTo(descRef.current,  { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, 0.9);
    }, heroRef);
    return () => ctx.revert();
  }, []);

  /* Card stagger */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".brand-card");
      if (cards?.length) {
        gsap.fromTo(cards,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, stagger: 0.055, duration: 0.85, ease: "expo.out",
            scrollTrigger: { trigger: gridRef.current, start: "top 82%", toggleActions: "play none none none" } }
        );
      }
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageWrapper pageName="Brands">
      <InnerPageHeader />
      <main style={{ background: "#fff" }}>

        {/* ── Hero ── */}
        <PanelSection>
          <section ref={heroRef} style={{ position: "relative", height: "100vh", minHeight: "560px", overflow: "hidden", background: "#111" }}>
            <video autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}>
              <source src="/videos/creations.mp4" type="video/mp4" />
            </video>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 60%, rgba(0,0,0,0.18) 100%)" }} />

            <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "10vh 3vw 0", textAlign: "center" }}>
              <p ref={tagRef} style={{ fontFamily: SANS, fontSize: "0.56rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: "0.75rem", opacity: 0 }}>
                Our Portfolio
              </p>
              <h1 ref={h1Ref} style={{ fontFamily: SERIF, fontSize: "clamp(3.5rem, 15vw, 11.25rem)", fontWeight: 400, color: "#fff", margin: "0 0 clamp(1.5rem, 3vh, 3rem)", lineHeight: 0.85, letterSpacing: "normal", textTransform: "uppercase", opacity: 0 }}>
                The portfolio
              </h1>
              <p ref={descRef} style={{ fontFamily: SANS, fontSize: "clamp(0.65rem, 0.9vw, 0.8rem)", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", maxWidth: "680px", lineHeight: 1.7, opacity: 0 }}>
                A portfolio of houses, made and shared in India. Indian-made brands alongside international icons — presented here in a corporate context.
              </p>
            </div>
          </section>
        </PanelSection>

        {/* ── Brands at a glance ── */}
        <PanelSection>
          <section style={{ background: "#fff", padding: "clamp(4rem, 8vh, 7rem) 3vw" }}>
            <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

              {/* Section label */}
              <div style={{ borderBottom: "1px solid rgba(26,24,20,0.08)", paddingBottom: "clamp(1.5rem, 3vh, 2.5rem)", marginBottom: "clamp(2rem, 4vh, 3.5rem)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <p style={{ fontFamily: SANS, fontSize: "0.52rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.32)", marginBottom: "0.4rem" }}>
                    Brands at a glance
                  </p>
                  <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", fontWeight: 400, color: INK, margin: 0, lineHeight: 1.1 }}>
                    Indian houses, international icons.
                  </h2>
                </div>
                <p style={{ fontFamily: SANS, fontSize: "0.52rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(26,24,20,0.28)" }}>
                  {INDIA_BRANDS.length} brands
                </p>
              </div>

              {/* Card grid */}
              <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
                {INDIA_BRANDS.map((brand, i) => {
                  const slug = brand.slug ?? SLUG_MAP[brand.name] ?? "#";
                  const href = slug !== "#" ? `/brands/${slug}` : "#";
                  const isLastRow = i >= INDIA_BRANDS.length - (INDIA_BRANDS.length % 3 || 3);
                  return (
                    <div
                      key={i}
                      className="brand-card"
                      style={{
                        opacity: 0,
                        padding: "clamp(1.4rem, 2.8vw, 2.2rem)",
                        borderRight: i % 3 !== 2 ? "1px solid rgba(26,24,20,0.07)" : "none",
                        borderBottom: !isLastRow ? "1px solid rgba(26,24,20,0.07)" : "none",
                        display: "flex", flexDirection: "column",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "clamp(1rem, 2vh, 1.6rem)" }}>
                        <span style={{ fontFamily: SANS, fontSize: "0.5rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: GOLD }}>
                          {brand.category}
                        </span>
                        <span style={{ fontFamily: SANS, fontSize: "0.5rem", fontWeight: 600, letterSpacing: "0.08em", color: "rgba(26,24,20,0.35)" }}>
                          {brand.origin}
                        </span>
                      </div>

                      <h3 style={{ fontFamily: SERIF, fontSize: "clamp(1.6rem, 3vw, 2.5rem)", fontWeight: 400, color: INK, margin: "0 0 clamp(0.8rem, 1.5vh, 1.2rem)", lineHeight: 1.05, letterSpacing: "-0.01em" }}>
                        {brand.name}
                      </h3>

                      <p style={{ fontFamily: SANS, fontSize: "clamp(0.58rem, 0.7vw, 0.68rem)", fontWeight: 400, color: "rgba(26,24,20,0.55)", lineHeight: 1.8, flex: 1, marginBottom: "clamp(1.2rem, 2.5vh, 1.8rem)" }}>
                        {brand.note}
                      </p>

                      <Link href={href} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                        <span style={{ fontFamily: SANS, fontSize: "0.5rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: GOLD }}>
                          View brand
                        </span>
                        <span style={{ color: GOLD, fontSize: "0.7rem", lineHeight: 1 }}>→</span>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </PanelSection>

        {/* ── The wider group ── */}
        <PanelSection>
          <section style={{ background: "#fff", borderTop: "1px solid rgba(26,24,20,0.07)", padding: "clamp(4rem, 8vh, 7rem) 3vw" }}>
            <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

              {/* Header */}
              <div style={{ borderBottom: "1px solid rgba(26,24,20,0.08)", paddingBottom: "clamp(1.5rem, 3vh, 2.5rem)", marginBottom: "clamp(2rem, 4vh, 3rem)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <p style={{ fontFamily: SANS, fontSize: "0.52rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.32)", marginBottom: "0.4rem" }}>
                    The wider group
                  </p>
                  <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", fontWeight: 400, color: INK, margin: 0, lineHeight: 1.1 }}>
                    Part of a global house of brands.
                  </h2>
                </div>
                <p style={{ fontFamily: SANS, fontSize: "0.52rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(26,24,20,0.28)" }}>
                  {filtered.length} brand{filtered.length !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Category pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "clamp(2rem, 4vh, 3rem)" }}>
                {ALL_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        background: active ? INK : "transparent",
                        border: `1px solid ${active ? INK : "rgba(26,24,20,0.2)"}`,
                        color: active ? "#fff" : "rgba(26,24,20,0.5)",
                        fontFamily: SANS, fontSize: "0.5rem", fontWeight: 700,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        padding: "0.35rem 0.8rem", cursor: "pointer",
                        borderRadius: "100px",
                        transition: "all 0.18s ease",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Brand tile grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1px", background: "rgba(26,24,20,0.06)", border: "1px solid rgba(26,24,20,0.06)" }}>
                {filtered.map((brand) => {
                  const logo = LOGO_MAP[brand.slug] ?? null;
                  return (
                    <Link key={brand.slug} href={`/brands/${brand.slug}`} style={{ textDecoration: "none" }}>
                      <div
                        style={{ background: "#fff", aspectRatio: "1/1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.2rem 1rem", gap: "0.7rem", transition: "background 0.18s ease" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f8f7f5"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#fff"; }}
                      >
                        {logo ? (
                          <img src={logo} alt={brand.name} style={{ width: "60%", maxHeight: "52px", objectFit: "contain", opacity: 0.82 }} />
                        ) : (
                          <span style={{ fontFamily: SERIF, fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: "rgba(26,24,20,0.1)", textTransform: "uppercase" }}>
                            {brand.name.charAt(0)}
                          </span>
                        )}
                        <div style={{ textAlign: "center" }}>
                          <p style={{ fontFamily: SANS, fontSize: "0.48rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,24,20,0.65)", lineHeight: 1.3 }}>
                            {brand.name}
                          </p>
                          <p style={{ fontFamily: SANS, fontSize: "0.44rem", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "rgba(26,24,20,0.28)", marginTop: "0.15rem" }}>
                            {brand.category}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

            </div>
          </section>
        </PanelSection>

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
