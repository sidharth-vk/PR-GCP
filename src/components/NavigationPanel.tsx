"use client";

import Link from "next/link";

interface NavigationPanelProps {
  panelInnerRef: React.RefObject<HTMLDivElement | null>;
  navBarRef: React.RefObject<HTMLElement | null>;
  footerRef: React.RefObject<HTMLDivElement | null>;
  dockRef: React.RefObject<HTMLDivElement | null>;
  cardRowRef: React.RefObject<HTMLDivElement | null>;
}

const ALL_CHAPTERS = [
  { number: "001", title: "Our Group",      href: "/group",             image: "/images/india/story-heritage.jpg" },
  { number: "002", title: "History",        href: "/group/our-history", image: "/images/pages/group-history/00-img_2459m2.jpg" },
  { number: "003", title: "Brands",         href: "/brands",            image: "/images/pernod-lifestyle/29-havana-club.jpg" },
  { number: "004", title: "Operations",     href: "/operations",        image: "/images/india/territory-gurugram.jpg" },
  { number: "005", title: "Sustainability", href: "/impact",            image: "/images/india/territory-agri.jpg" },
  { number: "006", title: "Reports & Disclosures", href: "/reports-and-disclosures", image: "/images/india/contact-building.jpg" },
  { number: "007", title: "Careers",        href: "/careers",           image: "/images/pages/careers/01-img.webp" },
  { number: "008", title: "Newsroom",       href: "/news",              image: "/images/pages/group/00-alexandre_ricard_portrait_1440-1080.jpg" },
];

const DOCK_LINKS = [
  { label: "Our Group",     href: "/group" },
  { label: "History",       href: "/group/our-history" },
  { label: "Brands",        href: "/brands" },
  { label: "Operations",    href: "/operations" },
  { label: "Sustainability", href: "/impact" },
  { label: "Reports & Disclosures", href: "/reports-and-disclosures" },
  { label: "Careers",       href: "/careers" },
  { label: "Newsroom",      href: "/news" },
];

const SANS = "var(--font-inter), system-ui, sans-serif";
const SERIF = "var(--font-playfair), Georgia, serif";
const INK = "#1a1814";
const MUTED = "#8a8678";

/* ── Card sizing — pure vw, no caps, matches ginivini exactly ── */
const CARD_WIDTH = "22vw";    // each card
const CARD_GAP   = "2.5vw";  // gap between cards

export default function NavigationPanel({
  panelInnerRef,
  navBarRef,
  footerRef,
  dockRef,
  cardRowRef,
}: NavigationPanelProps) {
  return (
    <>
      {/* ── Bottom dock ── */}
      <div
        ref={dockRef}
        className="hidden md:block fixed bottom-0 left-0 right-0 z-[15] pointer-events-auto"
      >
        <div style={{
          background: "rgba(245,241,232,0.97)",
          backdropFilter: "blur(4px)",
          height: "clamp(4rem, 5.5vh, 5.5rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginInline: "3vw",
          paddingInline: "2vw",
        }}>
          {DOCK_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="text-label">
              <span className="text-label__inner" data-label={item.label} style={{
                fontFamily: SANS,
                fontSize: "clamp(10px, 0.85vw, 13px)",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: INK,
                textTransform: "uppercase" as const,
                lineHeight: "105%",
                whiteSpace: "nowrap",
              }}>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Menu panel — 87vh, slides up ── */}
      <div
        ref={panelInnerRef}
        role="dialog"
        aria-modal="true"
        className="fixed bottom-0 left-0 right-0 z-[20] flex flex-col overflow-hidden pointer-events-auto will-change-transform"
        style={{
          height: "87vh",
          background: "#f5f1e8",
          transformOrigin: "bottom center",
          transform: "translateY(102%)",
        }}
      >
        <nav ref={navBarRef} className="hidden" />

        {/* ── Card track ── */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden", minHeight: 0 }}>
          <div
            ref={cardRowRef}
            style={{
              display: "flex",
              gap: CARD_GAP,
              height: "100%",
              willChange: "transform",
              paddingLeft: 0,
              paddingRight: "5vw",
            }}
          >
            {ALL_CHAPTERS.map((chapter) => (
              <Link
                key={chapter.number}
                href={chapter.href}
                className="chapter-card group opacity-0"
                style={{
                  flexShrink: 0,
                  width: CARD_WIDTH,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                {/* Number */}
                <div style={{ padding: "clamp(1rem, 2.5vh, 2rem) clamp(0.5rem, 1vw, 1.2rem) 0" }}>
                  <span style={{
                    fontFamily: SERIF,
                    fontSize: "clamp(2.5rem, 4.5vw, 6rem)",
                    fontWeight: 300,
                    color: INK,
                    lineHeight: 1,
                    display: "block",
                    letterSpacing: "-0.01em",
                  }}>
                    {chapter.number}
                  </span>
                </div>

                {/* Label */}
                <div style={{ padding: "0.25rem clamp(0.5rem, 1vw, 1.2rem) clamp(0.4rem, 0.8vh, 0.6rem)" }}>
                  <span style={{
                    fontFamily: SANS,
                    fontSize: "clamp(0.55rem, 0.7vw, 0.8rem)",
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase" as const,
                    color: INK,
                    display: "block",
                  }}>
                    {chapter.title}
                  </span>
                </div>

                {/* Image — fills remaining height, full image visible */}
                <div style={{ flex: 1, minHeight: 0, overflow: "hidden", position: "relative" }}>
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="chapter-card-image"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      willChange: "transform",
                      transition: "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLImageElement).style.transform = "scale(1.05)" }}
                    onMouseLeave={(e) => { (e.target as HTMLImageElement).style.transform = "scale(1)" }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Footer ── */}
        <div
          ref={footerRef}
          style={{
            flexShrink: 0,
            borderTop: "1px solid rgba(26,24,20,0.1)",
            padding: "clamp(1.2rem, 2.5vh, 2rem) 3vw",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "2rem",
            opacity: 0,
          }}
        >
          {/* Col 1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
            <p style={{ fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: INK }}>
              Pernod Ricard India Pvt. Ltd.
            </p>
            <p style={{ fontFamily: SANS, fontSize: "0.58rem", color: MUTED, lineHeight: 1.65, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              12th Floor, Tower B, DLF Cyber Park<br />Sector 20, Udyog Vihar, Phase III<br />
              Gurugram 122016, Haryana, India
            </p>
            <div style={{ marginTop: "0.6rem", display: "flex", flexDirection: "column", gap: "0.1rem" }}>
              <p style={{ fontFamily: SANS, fontSize: "0.58rem", color: MUTED, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                T. +91 124 235 8001
              </p>
              <p style={{ fontFamily: SANS, fontSize: "0.58rem", color: INK, textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>
                info.india@pernod-ricard.com
              </p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="hidden md:flex" style={{ flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
            <p style={{ fontFamily: SANS, fontSize: "0.58rem", color: MUTED, lineHeight: 1.75, textAlign: "center", letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 600 }}>
              We are a maker of premium spirits, an Indian business with a global parent, and a long-term builder of brands, livelihoods and trust.
            </p>
            <p style={{ fontFamily: SANS, fontSize: "0.55rem", color: MUTED, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginTop: "0.75rem" }}>
              Credits &copy; {new Date().getFullYear()}
            </p>
          </div>

          {/* Col 3 */}
          <div className="hidden md:flex" style={{ flexDirection: "column", alignItems: "flex-end", gap: "0.2rem" }}>
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "LinkedIn", href: "https://in.linkedin.com/company/pernodricardindia" },
              { label: "Instagram", href: "https://www.instagram.com/pernodricardindia/" },
            ].map((l) => (
              <a key={l.label} href={l.href} style={{ fontFamily: SANS, fontSize: "0.58rem", letterSpacing: "0.12em", textTransform: "uppercase", color: INK, textDecoration: "none", fontWeight: 600 }}>{l.label}</a>
            ))}
            <div style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.1rem" }}>
              <span style={{ fontFamily: SANS, fontSize: "0.55rem", color: MUTED, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600 }}>Languages</span>
              {["Italiano", "English"].map((l) => (
                <a key={l} href="#" style={{ fontFamily: SANS, fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", color: INK, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
