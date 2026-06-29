"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import BigMediaSection from "@/components/sections/BigMediaSection";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";
import { BRAND_DETAILS } from "@/content/brands-detail";

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS  = "var(--font-inter), system-ui, sans-serif";
const INK   = "#1a1814";
const CREAM = "#f8f6ef";

/*
 * Video logic — two levels:
 *   1. Per-slug override (most specific — brand's own story)
 *   2. Category fallback (based on what the video shows)
 *
 * Video reference:
 *   history.mp4    → heritage, old distilleries, time & tradition
 *   story.mp4      → brand narrative, lifestyle, human moments
 *   creations.mp4  → craftsmanship, distillation, making spirits
 *   territory.mp4  → land, geography, farms, production facilities
 *   impact.mp4     → nature, sustainability, terroir, farming
 *   investors.mp4  → luxury, premium, celebration, prestige
 *   hero-bg.mp4    → flagship brand/India lifestyle (general)
 *   newsroom.mp4   → launches, events, news
 */

/* ── per-brand video (royalty-free, downloaded from Pexels) ── */
const SLUG_VIDEO: Record<string, string> = {
  /* Scotch & World Whiskies */
  "royal-stag":         "/videos/brand-whisky.mp4",
  "blenders-pride":     "/videos/brand-whisky.mp4",
  "chivas":             "/videos/brand-whisky.mp4",
  "the-glenlivet":      "/videos/brand-whisky.mp4",
  "ballantines":        "/videos/brand-whisky.mp4",
  "100-pipers":         "/videos/brand-whisky.mp4",
  "aberlour":           "/videos/brand-whisky.mp4",
  "royal-salute":       "/videos/brand-whisky.mp4",
  "scapa":              "/videos/brand-whisky.mp4",
  "passport-scotch":    "/videos/brand-whisky.mp4",
  "long-john":          "/videos/brand-whisky.mp4",
  "something-special":  "/videos/brand-whisky.mp4",
  "longitude-77":       "/videos/brand-whisky.mp4",
  "imperial":           "/videos/brand-whisky.mp4",
  "jeffersons":         "/videos/brand-whisky.mp4",
  "jp-wisers":          "/videos/brand-whisky.mp4",
  "rabbit-hole":        "/videos/brand-whisky.mp4",
  "smooth-ambler":      "/videos/brand-whisky.mp4",
  "tx":                 "/videos/brand-whisky.mp4",

  /* Irish Whiskey */
  "jameson":            "/videos/brand-whisky.mp4",
  "redbreast":          "/videos/brand-whisky.mp4",
  "method-and-madness": "/videos/brand-whisky.mp4",
  "midleton-very-rare": "/videos/brand-whisky.mp4",
  "powers":             "/videos/brand-whisky.mp4",
  "green-spot":         "/videos/brand-whisky.mp4",

  /* Cognac & Brandy */
  "martell":            "/videos/brand-cognac.mp4",
  "augier":             "/videos/brand-cognac.mp4",
  "ararat":             "/videos/brand-ararat.mp4",

  /* Champagne */
  "mumm":               "/videos/brand-champagne.mp4",
  "perrier-jouet":      "/videos/brand-champagne.mp4",
  "belaire":            "/videos/brand-champagne.mp4",

  /* Gin */
  "beefeater":          "/videos/brand-gin.mp4",
  "monkey-47":          "/videos/brand-gin.mp4",
  "malfy":              "/videos/brand-gin.mp4",
  "kinobi":             "/videos/brand-gin.mp4",
  "plymouth-gin":       "/videos/brand-gin.mp4",
  "seagrams-gin":       "/videos/brand-gin.mp4",
  "ungava":             "/videos/brand-gin.mp4",

  /* Rum */
  "havana-club":        "/videos/brand-rum.mp4",
  "bumbu":              "/videos/brand-rum.mp4",
  "la-hechicera":       "/videos/brand-rum.mp4",
  "malibu":             "/videos/brand-rum.mp4",

  /* Vodka */
  "absolut":            "/videos/brand-vodka.mp4",
  "ostoya":             "/videos/brand-vodka.mp4",
  "wyborowa":           "/videos/brand-vodka.mp4",

  /* Tequila & Mezcal */
  "altos":              "/videos/brand-cocktail.mp4",
  "avion":              "/videos/brand-cocktail.mp4",
  "del-maguey":         "/videos/brand-cocktail.mp4",
  "codigo-1530":        "/videos/brand-cocktail.mp4",
  "olmeca":             "/videos/brand-cocktail.mp4",
  "ojo-de-tigre":       "/videos/brand-cocktail.mp4",

  /* Liqueur & Aperitif */
  "kahlua":             "/videos/brand-liqueur.mp4",
  "italicus":           "/videos/brand-liqueur.mp4",
  "lillet":             "/videos/brand-liqueur.mp4",
  "suze":               "/videos/brand-liqueur.mp4",
  "ramazzotti":         "/videos/brand-liqueur.mp4",
  "pastis-51":          "/videos/brand-liqueur.mp4",
  "pernod":             "/videos/brand-liqueur.mp4",
  "ricard":             "/videos/brand-liqueur.mp4",

  /* Wine */
  "kenwood":            "/videos/brand-cognac.mp4",
};

/* ── category fallback ───────────────────────────────────── */
const CATEGORY_VIDEO: Record<string, string> = {
  "Scotch Whisky":      "/videos/brand-whisky.mp4",
  "Irish Whiskey":      "/videos/brand-whisky.mp4",
  "Cognac & Brandy":    "/videos/brand-cognac.mp4",
  "Champagne":          "/videos/brand-champagne.mp4",
  "Gin":                "/videos/brand-gin.mp4",
  "Rum":                "/videos/brand-rum.mp4",
  "Vodka":              "/videos/brand-vodka.mp4",
  "Wine":               "/videos/brand-cognac.mp4",
  "Aperitif":           "/videos/brand-liqueur.mp4",
  "Liqueur & Bitters":  "/videos/brand-liqueur.mp4",
  "World Whiskies":     "/videos/brand-whisky.mp4",
  "Tequila & Mezcal":   "/videos/brand-cocktail.mp4",
};

/* ── category → fallback hero image ──────────────────────── */
const CATEGORY_HERO: Record<string, string> = {
  "Scotch Whisky":      "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
  "Irish Whiskey":      "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
  "Cognac & Brandy":    "/images/pernod-lifestyle/21-maison_martell_interior_2880x1234.jpg",
  "Champagne":          "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
  "Gin":                "/images/pernod-lifestyle/11-beefeater_kv_958x1048_0.jpg",
  "Rum":                "/images/pernod-lifestyle/29-havana-club.jpg",
  "Wine":               "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
  "Aperitif":           "/images/pernod-lifestyle/31-midleton_distillery.jpg",
  "Liqueur & Bitters":  "/images/pernod-lifestyle/31-midleton_distillery.jpg",
  "Vodka":              "/images/pernod/05-h78a1974.jpg",
  "World Whiskies":     "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
  "Tequila & Mezcal":   "/images/pernod-lifestyle/21-maison_martell_interior_2880x1234.jpg",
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
  "elyx":                    "/images/pernod/65-brand-absolut-elyx-logo-240px.png",
  "chateau-sainte-marguerite": "/images/pernod/63-stmarguerite_newlogo_cmyk_anthracite_prod_250326.png",
  "secret-speyside":         "/images/pernod/71-brand-secret-speyside-logo-240px.png",
  "deacon":                  "/images/pernod/72-the_deacon.png",
  "lot-no-40":               "/images/pernod/58-brand-lotno-40-logo-240px.png",
  "l-orbe":                  "/images/pernod/66-logo_l-orbe_250-blue.png",
};

const AVAILABLE_IN_INDIA = new Set([
  "100-pipers","absolut","ballantines","beefeater","blenders-pride",
  "chivas","havana-club","jameson","martell","monkey-47",
  "mumm","perrier-jouet","redbreast","royal-salute","royal-stag",
  "seagrams-gin","the-glenlivet",
]);

export default function BrandDetailPage() {
  const params = useParams();
  const slug   = typeof params?.slug === "string" ? params.slug : Array.isArray(params?.slug) ? params.slug[0] : "";
  const brand  = BRAND_DETAILS.find((b) => b.slug === slug);

  if (!brand) {
    return (
      <PageWrapper pageName="Brand">
        <InnerPageHeader />
        <main style={{ background: CREAM, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.5rem" }}>
          <p style={{ fontFamily: SANS, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,24,20,0.4)" }}>Brand not found</p>
          <Link href="/brands" style={{ fontFamily: SERIF, fontSize: "clamp(1.5rem, 3vw, 2.5rem)", color: INK, textDecoration: "none", textTransform: "uppercase" }}>
            Back to portfolio →
          </Link>
        </main>
      </PageWrapper>
    );
  }

  const logo        = LOGO_MAP[slug] ?? null;
  const heroImg     = brand.hero ?? CATEGORY_HERO[brand.category] ?? "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg";
  const heroVideo   = SLUG_VIDEO[slug] ?? CATEGORY_VIDEO[brand.category] ?? "/videos/hero-bg.mp4";
  const storyBlock  = brand.blocks.find((b) => b.t === "p");
  const inIndia     = AVAILABLE_IN_INDIA.has(slug);

  /* intro image: first lifestyle product image, or logo panel, or category hero */
  const lifestyleImages = brand.products.filter(
    (p) => !p.includes("logo") && !p.match(/\/2[23]-/) && (p.endsWith(".jpg") || p.endsWith(".jpeg") || p.endsWith(".webp"))
  );
  const introImage  = lifestyleImages[0] ?? heroImg;
  const bigImage    = lifestyleImages[1] ?? lifestyleImages[0] ?? heroImg;

  /* product expression names from h3 headings */
  const expressions = brand.blocks
    .filter((b) => b.t === "h" && (b as { t: "h"; level: number; v: string }).level === 3)
    .map((b) => b.v)
    .filter((v) => !v.toLowerCase().includes("social media") && !v.toLowerCase().includes("join us"))
    .slice(0, 4);

  /* related brands in same category */
  const related = BRAND_DETAILS.filter((b) => b.category === brand.category && b.slug !== slug).slice(0, 3);

  return (
    <PageWrapper pageName={brand.name}>
      <InnerPageHeader />
      <main style={{ background: CREAM }}>

        {/* ── Hero ── */}
        <PanelSection>
          <PageHero
            title={brand.name}
            subtitle={brand.category}
            description={brand.description}
            backgroundImage={heroImg}
            backgroundVideo={heroVideo}
          />
        </PanelSection>

        {/* ── Intro ── */}
        <PanelSection>
          <IntroSection
            image={introImage}
            body={storyBlock?.v ?? brand.description}
          />
        </PanelSection>

        {/* ── Brand identity strip ── */}
        <PanelSection>
          <section style={{ background: CREAM, padding: "clamp(3rem, 6vh, 6rem) 3vw" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: logo ? "auto 1fr" : "1fr", gap: "clamp(3rem, 6vw, 7rem)", alignItems: "center" }}>

              {/* logo */}
              {logo && (
                <img
                  src={logo}
                  alt={brand.name}
                  style={{ height: "clamp(3rem, 6vh, 5rem)", width: "auto", objectFit: "contain", opacity: 0.75 }}
                />
              )}

              {/* meta row */}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "clamp(1.5rem, 3vw, 3rem)" }}>
                <div style={{ borderLeft: "1px solid rgba(26,24,20,0.15)", paddingLeft: "clamp(1.2rem, 2.5vw, 2rem)" }}>
                  <p style={{ fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.38)", marginBottom: "0.25rem" }}>Category</p>
                  <p style={{ fontFamily: SERIF, fontSize: "clamp(0.95rem, 1.3vw, 1.15rem)", color: INK, margin: 0 }}>{brand.category}</p>
                </div>

                {inIndia && (
                  <div style={{ borderLeft: "1px solid rgba(26,24,20,0.15)", paddingLeft: "clamp(1.2rem, 2.5vw, 2rem)" }}>
                    <p style={{ fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.38)", marginBottom: "0.25rem" }}>Market</p>
                    <p style={{ fontFamily: SERIF, fontSize: "clamp(0.95rem, 1.3vw, 1.15rem)", color: INK, margin: 0 }}>Available in India</p>
                  </div>
                )}

                {expressions.length > 0 && (
                  <div style={{ borderLeft: "1px solid rgba(26,24,20,0.15)", paddingLeft: "clamp(1.2rem, 2.5vw, 2rem)" }}>
                    <p style={{ fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.38)", marginBottom: "0.5rem" }}>Expressions</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {expressions.map((name, i) => (
                        <span key={i} style={{
                          fontFamily: SANS, fontSize: "0.62rem", fontWeight: 600,
                          letterSpacing: "0.08em", textTransform: "uppercase",
                          border: "1px solid rgba(26,24,20,0.18)", padding: "0.3rem 0.75rem", color: INK,
                        }}>
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </PanelSection>

        {/* ── Big media ── */}
        <PanelSection>
          <BigMediaSection
            subtitle={brand.category}
            title={brand.name}
            description={brand.description}
            image={bigImage}
            body={storyBlock?.v}
          />
        </PanelSection>

        {/* ── Related brands in category ── */}
        {related.length > 0 && (
          <PanelSection>
            <section style={{ background: CREAM, padding: "clamp(4rem, 8vh, 7rem) 3vw" }}>
              <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

                <div style={{ borderBottom: "1px solid rgba(26,24,20,0.1)", paddingBottom: "clamp(1rem, 2vh, 1.5rem)", marginBottom: "clamp(2rem, 4vh, 3rem)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <p style={{ fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,24,20,0.42)" }}>
                    More in {brand.category}
                  </p>
                  <Link href="/brands" style={{ fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: INK, textDecoration: "none" }}>
                    Full portfolio →
                  </Link>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(related.length, 3)}, 1fr)`, gap: "clamp(1rem, 2.5vw, 2.5rem)" }}>
                  {related.map((rel) => {
                    const relLogo = LOGO_MAP[rel.slug] ?? null;
                    return (
                      <Link key={rel.slug} href={`/brands/${rel.slug}`} style={{ textDecoration: "none" }}>
                        <div
                          style={{ cursor: "pointer" }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).querySelector<HTMLDivElement>(".rel-card")!.style.opacity = "0.75"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).querySelector<HTMLDivElement>(".rel-card")!.style.opacity = "1"; }}
                        >
                          <div className="rel-card" style={{ aspectRatio: "3/2", marginBottom: "1rem", background: INK, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", transition: "opacity 0.3s ease" }}>
                            {relLogo ? (
                              <img
                                src={relLogo}
                                alt={rel.name}
                                style={{ maxHeight: "60%", maxWidth: "70%", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.85 }}
                              />
                            ) : (
                              <span style={{ fontFamily: SERIF, fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 400, color: "rgba(248,246,239,0.15)", textTransform: "uppercase" }}>
                                {rel.name.charAt(0)}
                              </span>
                            )}
                          </div>
                          <p style={{ fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(26,24,20,0.4)", marginBottom: "0.3rem" }}>
                            {rel.category}
                          </p>
                          <p style={{ fontFamily: SERIF, fontSize: "clamp(1rem, 1.6vw, 1.3rem)", fontWeight: 400, textTransform: "uppercase", color: INK, margin: 0 }}>
                            {rel.name}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </section>
          </PanelSection>
        )}

        <BrandsInFocus subtitle="The portfolio" title="Explore more brands" />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
