"use client";

import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";
import { ARTICLES, formatDate } from "@/content/news";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";
const CREAM = "#f8f6ef";

const CATEGORIES = ["All", "Results", "Sustainability", "People", "Brands", "Corporate"] as const;
type Category = typeof CATEGORIES[number];

const sorted = [...ARTICLES].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
const FEATURED = sorted[0];
const REST = sorted.slice(1);

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = activeCategory === "All"
    ? REST
    : REST.filter(a => a.category === activeCategory);

  return (
    <PageWrapper pageName="Newsroom">
      <InnerPageHeader />
      <main style={{ background: CREAM }}>

        {/* Hero */}
        <PanelSection>
          <PageHero
            title="Newsroom"
            subtitle="The company, in its own words"
            description="Results, sustainability progress, people and corporate communications — the record media, partners and stakeholders can rely on."
            backgroundImage="/images/india/territory-gurugram.jpg"
            backgroundVideo="/videos/newsroom.mp4"
          />
        </PanelSection>

        {/* Featured article */}
        <PanelSection>
          <section style={{ padding: "clamp(4rem, 8vh, 8rem) 3vw" }}>
            <p style={{
              fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "rgba(26,24,20,0.4)", marginBottom: "clamp(1.5rem, 3vh, 2.5rem)",
            }}>
              Latest
            </p>
            <Link
              href={`/news/${FEATURED.slug}`}
              style={{ textDecoration: "none", display: "block" }}
            >
              <div style={{
                background: INK, padding: "clamp(3rem, 6vh, 5rem) clamp(2rem, 5vw, 5rem)",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "clamp(2rem, 5vw, 6rem)",
                transition: "opacity 0.25s ease",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
              >
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2rem" }}>
                  <div>
                    <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.5rem" }}>
                      <span style={{
                        fontFamily: SANS, fontSize: "0.58rem", fontWeight: 700,
                        letterSpacing: "0.16em", textTransform: "uppercase",
                        color: "rgba(248,246,239,0.5)",
                        border: "1px solid rgba(248,246,239,0.2)",
                        padding: "0.3rem 0.7rem",
                      }}>
                        {FEATURED.category}
                      </span>
                      <span style={{
                        fontFamily: SANS, fontSize: "0.58rem", fontWeight: 600,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        color: "rgba(248,246,239,0.4)",
                      }}>
                        {formatDate(FEATURED.datePublished)}
                      </span>
                    </div>
                    <h2 style={{
                      fontFamily: SERIF, fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                      fontWeight: 400, textTransform: "uppercase", color: CREAM,
                      lineHeight: 1.1, margin: 0,
                    }}>
                      {FEATURED.title}
                    </h2>
                  </div>
                  <span style={{
                    fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                    letterSpacing: "0.16em", textTransform: "uppercase",
                    color: "rgba(248,246,239,0.5)",
                  }}>
                    Read →
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.5rem" }}>
                  <p style={{
                    fontFamily: SERIF, fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
                    fontWeight: 400, fontStyle: "italic", color: "rgba(248,246,239,0.7)",
                    lineHeight: 1.6, margin: 0,
                  }}>
                    {FEATURED.excerpt}
                  </p>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)",
                    fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase",
                    color: "rgba(248,246,239,0.45)", lineHeight: 1.75, margin: 0,
                  }}>
                    {FEATURED.body[0]}
                  </p>
                </div>
              </div>
            </Link>
          </section>
        </PanelSection>

        {/* Category filter + article list */}
        <PanelSection>
          <section style={{ padding: "clamp(4rem, 8vh, 8rem) 3vw", maxWidth: "1000px", margin: "0 auto" }}>

            {/* Category tabs */}
            <div style={{
              display: "flex", flexWrap: "wrap", gap: "0.5rem",
              marginBottom: "clamp(2.5rem, 5vh, 4rem)",
              borderBottom: "1px solid rgba(26,24,20,0.1)",
              paddingBottom: "clamp(1.5rem, 3vh, 2.5rem)",
            }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    background: activeCategory === cat ? INK : "transparent",
                    border: `1px solid ${activeCategory === cat ? INK : "rgba(26,24,20,0.2)"}`,
                    color: activeCategory === cat ? CREAM : "rgba(26,24,20,0.55)",
                    fontFamily: SANS, fontSize: "0.58rem", fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    padding: "0.4rem 0.9rem", cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Articles */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              {filtered.length === 0 && (
                <p style={{
                  fontFamily: SERIF, fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                  fontWeight: 400, color: "rgba(26,24,20,0.35)", textTransform: "uppercase",
                  padding: "3rem 0",
                }}>
                  No articles in this category yet.
                </p>
              )}
              {filtered.map((article, i) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  style={{
                    textDecoration: "none",
                    borderTop: i === 0 ? "1px solid rgba(26,24,20,0.1)" : "none",
                    borderBottom: "1px solid rgba(26,24,20,0.1)",
                    padding: "clamp(1.5rem, 3vh, 2.5rem) 0",
                    display: "flex", justifyContent: "space-between",
                    alignItems: "flex-start", gap: "2rem",
                    transition: "background 0.3s ease, padding-inline 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "1rem";
                    (e.currentTarget as HTMLElement).style.paddingRight = "1rem";
                    (e.currentTarget as HTMLElement).style.background = "rgba(26,24,20,0.02)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                    (e.currentTarget as HTMLElement).style.paddingRight = "0";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.6rem" }}>
                      <span style={{
                        fontFamily: SANS, fontSize: "0.55rem", fontWeight: 700,
                        letterSpacing: "0.14em", textTransform: "uppercase",
                        color: "rgba(26,24,20,0.35)",
                        border: "1px solid rgba(26,24,20,0.15)",
                        padding: "0.25rem 0.6rem",
                      }}>
                        {article.category}
                      </span>
                      <span style={{
                        fontFamily: SANS, fontSize: "0.55rem", fontWeight: 600,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        color: "rgba(26,24,20,0.35)",
                      }}>
                        {formatDate(article.datePublished)}
                      </span>
                    </div>
                    <h3 style={{
                      fontFamily: SERIF, fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                      fontWeight: 400, textTransform: "uppercase", color: INK,
                      lineHeight: 1.2, margin: "0 0 0.5rem",
                    }}>
                      {article.title}
                    </h3>
                    <p style={{
                      fontFamily: SANS, fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)",
                      fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
                      color: "rgba(26,24,20,0.5)", lineHeight: 1.65,
                    }}>
                      {article.excerpt}
                    </p>
                  </div>
                  <span style={{ fontFamily: SERIF, fontSize: "1.4rem", color: "rgba(26,24,20,0.2)", flexShrink: 0, marginTop: "0.25rem" }}>
                    →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </PanelSection>

        {/* Media contact */}
        <PanelSection>
          <section style={{ padding: "clamp(4rem, 8vh, 8rem) 3vw", maxWidth: "1000px", margin: "0 auto" }}>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "clamp(3rem, 6vw, 8rem)", alignItems: "start",
              borderTop: "1px solid rgba(26,24,20,0.1)",
              paddingTop: "clamp(3rem, 6vh, 5rem)",
            }}>
              <div>
                <p style={{
                  fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "rgba(26,24,20,0.4)", marginBottom: "0.75rem",
                }}>
                  For media
                </p>
                <h3 style={{
                  fontFamily: SERIF, fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontWeight: 300, textTransform: "uppercase", color: INK,
                  lineHeight: 1.05, margin: "0 0 clamp(1.5rem, 3vh, 2rem)",
                }}>
                  Press enquiries
                </h3>
                <p style={{
                  fontFamily: SANS, fontSize: "clamp(0.62rem, 0.82vw, 0.78rem)",
                  fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
                  color: "rgba(26,24,20,0.55)", lineHeight: 1.8,
                }}>
                  For media enquiries, interview requests and press materials, our corporate communications team can be reached directly.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {[
                  { label: "Press & media enquiries", contact: "media@pernod-ricard.com" },
                  { label: "Corporate affairs & policy", contact: "corporate.affairs@pernod-ricard.com" },
                  { label: "Investor relations", contact: "investors@pernod-ricard.com" },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      borderTop: "1px solid rgba(26,24,20,0.1)",
                      padding: "clamp(1.2rem, 2.2vh, 1.8rem) 0",
                    }}
                  >
                    <p style={{
                      fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                      letterSpacing: "0.14em", textTransform: "uppercase",
                      color: "rgba(26,24,20,0.4)", marginBottom: "0.4rem",
                    }}>
                      {item.label}
                    </p>
                    <a
                      href={`mailto:${item.contact}`}
                      style={{
                        fontFamily: SERIF, fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
                        fontWeight: 400, textTransform: "uppercase", color: INK,
                        textDecoration: "none",
                      }}
                    >
                      {item.contact} ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </PanelSection>

        <BrandsInFocus subtitle="Brands in focus" title="The brands in the headlines" />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
