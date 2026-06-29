"use client";

import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import ProductGrid from "@/components/sections/ProductGrid";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";
import { BRAND_DETAILS } from "@/content/brands-detail";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SANS = "var(--font-inter), system-ui, sans-serif";
const SERIF = "var(--font-playfair), Georgia, serif";
const INK = "#1a1814";
const CREAM = "#f8f6ef";

const LOGO_MAP: Record<string, string> = {
  "100-pipers":             "/images/pernod/85-100-pipers_240.png",
  "aberlour":               "/images/pernod/49-aberlour_logo_240.png",
  "absolut":                "/images/pernod/35-brand-absolut-logo-240px_1.png",
  "altos":                  "/images/pernod/50-brand-altos-logo-240px_0.png",
  "ararat":                 "/images/pernod/86-brand-ararat-logo-240px.png",
  "augier":                 "/images/pernod/51-brand-augier-logo-blue-240px.png",
  "avion":                  "/images/pernod/52-brand-avion-logo-240px.png",
  "ballantines":            "/images/pernod/36-ballantines_logo_240.png",
  "beefeater":              "/images/pernod/37-beefeater-logo_240.png",
  "belaire":                "/images/pernod/69-belaire.png",
  "blenders-pride":         "/images/pernod/87-blenders-pride_240.png",
  "bumbu":                  "/images/pernod/62-bumbu.png",
  "chivas":                 "/images/pernod/38-chivas_logo_blue_240.png",
  "codigo-1530":            "/images/pernod/64-codigo_logo_blue.png",
  "del-maguey":             "/images/pernod/53-brand-delmaguey-logo-240px.png",
  "havana-club":            "/images/pernod/39-havana_club_logo-resize_blue.png",
  "imperial":               "/images/pernod/88-imperial_logo_240.png",
  "italicus":               "/images/pernod/55-brand-italicus-logo-240px_0.png",
  "jp-wisers":              "/images/pernod/89-brand_jpwiser_logo_blue.png",
  "jameson":                "/images/pernod/40-brand-jameson-logo-240px.png",
  "jeffersons":             "/images/pernod/56-jeffersons-bourbon-blue.png",
  "kahlua":                 "/images/pernod/90-kahlua-logo_240.png",
  "kenwood":                "/images/pernod/100-brand-kenwood-logo-240px_0.png",
  "kinobi":                 "/images/pernod/82-knb_logo_250.png",
  "la-hechicera":           "/images/pernod/67-la-20hechicera-202.png",
  "lillet":                 "/images/pernod/57-logo_lillet_blue_240.png",
  "long-john":              "/images/pernod/91-brand-long-john-logo-240px.png",
  "longitude-77":           "/images/pernod/68-logo_longitude_blue.png",
  "malibu":                 "/images/pernod/41-malibu_logo_240.png",
  "malfy":                  "/images/pernod/59-malfy_blue_240.png",
  "martell":                "/images/pernod/43-martell_logo_240.png",
  "method-and-madness":     "/images/pernod/60-brand-method-and-madness-logo-240px.png",
  "midleton-very-rare":     "/images/pernod/61-brand-midleton-very-rare-logo-240px.png",
  "monkey-47":              "/images/pernod/70-brand-monkey-47-logo-240px.png",
  "mumm":                   "/images/pernod/44-brand-mumm-logo-240px.png",
  "ojo-de-tigre":           "/images/pernod/42-ojo-de-tigre-logo_bleu.png",
  "olmeca":                 "/images/pernod/92-brand-olmeca-logo-240px.png",
  "ostoya":                 "/images/pernod/73-ostoya-logo_240.png",
  "passport-scotch":        "/images/pernod/93-brand-passport-scotch-logo-240px.png",
  "pastis-51":              "/images/pernod/94-pastis_51_logo_240.png",
  "pernod":                 "/images/pernod/74-brand-pernod-logo-240px.png",
  "perrier-jouet":          "/images/pernod/45-brand-perrier-jouet-logo-240px.png",
  "plymouth-gin":           "/images/pernod/75-brand-plymouth-gin-logo-240px.png",
  "powers":                 "/images/pernod/76-brand-powers-logo-240px.png",
  "rabbit-hole":            "/images/pernod/77-brand-rabbit-hole-logo-240px.png",
  "ramazzotti":             "/images/pernod/95-logo-ramazzotti_240.png",
  "redbreast":              "/images/pernod/78-brand-redbreast-logo-240px.png",
  "ricard":                 "/images/pernod/46-brand-ricard-logo-240px.png",
  "royal-salute":           "/images/pernod/47-brand-royal-salute-logo-240px.png",
  "royal-stag":             "/images/pernod/96-royal-stag-logo-240.png",
  "scapa":                  "/images/pernod/79-brand-scapa-logo-240px_0.png",
  "seagrams-gin":           "/images/pernod/97-brand-seagrams-gin-logo-240px.png",
  "smooth-ambler":          "/images/pernod/80-brand-smooth-ambler-logo-240px.png",
  "something-special":      "/images/pernod/98-brand-something-special-logo-240px.png",
  "green-spot":             "/images/pernod/54-spot_whiskeys.png",
  "suze":                   "/images/pernod/81-brand-suze-logo-240px.png",
  "the-glenlivet":          "/images/pernod/48-the-glenlivet_logo_240.png",
  "tx":                     "/images/pernod/83-brand-tx-logo-240px_0.png",
  "ungava":                 "/images/pernod/84-brand-ungava-logo-240px.png",
  "wyborowa":               "/images/pernod/99-logo-wyborowa-250-new.png",
};

const ALL_CATEGORIES = ["All", ...Array.from(new Set(BRAND_DETAILS.map((b) => b.category))).sort()] as const;

const INDIAN_WHISKY = [
  { name: "Royal Stag", note: "One of the group's flagship Indian whiskies and a cornerstone of the local portfolio.", image: "/images/pernod/96-royal-stag-logo-240.png" },
  { name: "Blenders Pride", note: "A premium Indian whisky positioned at the heart of the prestige segment.", image: "/images/pernod/87-blenders-pride_240.png" },
  { name: "Seagram's", note: "A heritage label within the locally manufactured portfolio.", image: "/images/pernod/97-brand-seagrams-gin-logo-240px.png" },
];

const SCOTCH = [
  { name: "Chivas Regal", note: "Blended Scotch from the international house, distributed in India.", image: "/images/pernod/38-chivas_logo_blue_240.png" },
  { name: "The Glenlivet", note: "Single malt Scotch, part of the international premium range.", image: "/images/pernod/48-the-glenlivet_logo_240.png" },
  { name: "Ballantine's", note: "Blended Scotch whisky from the global portfolio.", image: "/images/pernod/36-ballantines_logo_240.png" },
];

const INTERNATIONAL = [
  { name: "Absolut", note: "Vodka from Sweden, a global icon within the portfolio.", image: "/images/pernod/35-brand-absolut-logo-240px_1.png" },
  { name: "Jameson", note: "Irish whiskey, one of the group's fastest-growing international brands.", image: "/images/pernod/40-brand-jameson-logo-240px.png" },
  { name: "Beefeater", note: "London dry gin, part of the international spirits range.", image: "/images/pernod/37-beefeater-logo_240.png" },
];

const WINE = [
  { name: "Jacob's Creek", note: "Australian wine with a long-standing presence in the Indian market.", image: "/images/pernod/jacobscreek-logo.png" },
  { name: "G.H. Mumm", note: "A prestigious Champagne house, bringing French sparkling wine craftsmanship to celebratory occasions.", image: "/images/pernod/44-brand-mumm-logo-240px.png" },
  { name: "Perrier-Jouët", note: "An iconic Champagne house known for its Art Nouveau heritage and floral, elegant style.", image: "/images/pernod/45-brand-perrier-jouet-logo-240px.png" },
];

export default function CreationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? BRAND_DETAILS : BRAND_DETAILS.filter((b) => b.category === activeCategory);

  return (
    <PageWrapper pageName="Creations">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>
        {/* Hero — pinned, Indian Whisky slides over it */}
        <PanelSection>
          <PageHero
            title="Creations"
            subtitle="Craft & Craft"
            description="Distilled from grain, aged in wood, shaped by hand — the spirits behind the brands and the craft decisions that make each one distinct."
            backgroundImage="/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg"
            backgroundVideo="/videos/creations.mp4"
          />
        </PanelSection>

        {/* Indian Whisky — pinned, Scotch slides over it */}
        <PanelSection>
          <ProductGrid
            subtitle="Our Brands"
            title="Indian Whisky"
            description="In India, we craft and bottle whiskies that have become part of the country's cultural fabric — brands built over decades of local expertise and consumer trust."
            products={INDIAN_WHISKY}
            logoMode
          />
        </PanelSection>

        {/* Scotch — pinned, International slides over it */}
        <PanelSection>
          <ProductGrid
            subtitle="Our Brands"
            title="Scotch Whisky"
            description="The finest Scotch whiskies from the Pernod Ricard house, brought to Indian consumers with the quality and provenance the category demands."
            products={SCOTCH}
            logoMode
          />
        </PanelSection>

        {/* International — pinned, Wine slides over it */}
        <PanelSection>
          <ProductGrid
            subtitle="Our Brands"
            title="International"
            description="Global icons from vodka to Irish whiskey to gin — each with its own heritage, each finding its place in India's evolving spirits landscape."
            products={INTERNATIONAL}
            logoMode
          />
        </PanelSection>

        {/* Wine — pinned, wider group slides over it */}
        <PanelSection>
          <ProductGrid
            subtitle="Our Brands"
            title="Wine & Champagne"
            description="From Australian vineyards to the Champagne houses of France — wines and sparkling wines that bring elegance and craft to every occasion."
            products={WINE}
            logoMode
          />
        </PanelSection>

        {/* The wider group — all 66 brands with category filter */}
        <PanelSection>
          <section style={{ background: INK, padding: "clamp(4rem, 8vh, 8rem) 3vw" }}>
            <div style={{ textAlign: "center", marginBottom: "clamp(2.5rem, 5vh, 4.5rem)" }}>
              <p style={{ fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(248,246,239,0.4)", marginBottom: "0.75rem" }}>
                The wider group
              </p>
              <h3 style={{ fontFamily: SERIF, fontSize: "clamp(3rem, 7vw, 5.25rem)", fontWeight: 400, lineHeight: 0.95, textTransform: "uppercase", color: CREAM, margin: "0 0 1.5rem" }}>
                The global portfolio
              </h3>
              <p style={{ fontFamily: SANS, fontSize: "clamp(0.6rem, 0.8vw, 0.75rem)", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "rgba(248,246,239,0.5)", lineHeight: 1.7, maxWidth: "700px", margin: "0 auto" }}>
                Every brand in the Pernod Ricard group — across 12 categories and more than 70 countries.
              </p>
            </div>

            {/* Category filter */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", marginBottom: "clamp(2rem, 5vh, 4rem)", padding: "0 3vw" }}>
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    background: activeCategory === cat ? CREAM : "transparent",
                    border: `1px solid ${activeCategory === cat ? CREAM : "rgba(248,246,239,0.2)"}`,
                    color: activeCategory === cat ? INK : "rgba(248,246,239,0.55)",
                    fontFamily: SANS, fontSize: "0.56rem", fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    padding: "0.45rem 1rem", cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Brand grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "1px", maxWidth: "1200px", margin: "0 auto" }}>
              {filtered.map((brand) => {
                const logo = LOGO_MAP[brand.slug] ?? null;
                return (
                  <Link
                    key={brand.slug}
                    href={`/brands/${brand.slug}`}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{ background: "rgba(248,246,239,0.04)", aspectRatio: "1/1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.5rem 1rem", gap: "0.8rem", border: "1px solid rgba(248,246,239,0.06)", transition: "background 0.2s ease" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(248,246,239,0.1)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(248,246,239,0.04)"; }}
                    >
                      {logo ? (
                        <img src={logo} alt={brand.name} style={{ width: "65%", maxHeight: "56px", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.75 }} />
                      ) : (
                        <span style={{ fontFamily: SERIF, fontSize: "clamp(2rem, 3vw, 2.5rem)", color: "rgba(248,246,239,0.12)", textTransform: "uppercase" }}>{brand.name.charAt(0)}</span>
                      )}
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontFamily: SANS, fontSize: "0.52rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(248,246,239,0.65)", lineHeight: 1.3 }}>
                          {brand.name}
                        </p>
                        <p style={{ fontFamily: SANS, fontSize: "0.48rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,246,239,0.3)", marginTop: "0.2rem" }}>
                          {brand.category}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </PanelSection>

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
