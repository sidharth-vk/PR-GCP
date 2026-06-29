"use client";

import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

const SITEMAP = [
  { heading: "The Company", links: [
    { label: "Home", href: "/" },
    { label: "Our Group", href: "/group" },
    { label: "Our History", href: "/group/our-history" },
    { label: "Our Role in Society", href: "/group/our-role-society" },
    { label: "Leadership", href: "/leadership" },
    { label: "Story", href: "/story" },
    { label: "Operations", href: "/operations" },
  ]},
  { heading: "Engagement", links: [
    { label: "Brands", href: "/brands" },
    { label: "Creations", href: "/creations" },
    { label: "Impact / Sustainability", href: "/impact" },
    { label: "Reports & Disclosures", href: "/reports-and-disclosures" },
    { label: "Careers", href: "/careers" },
  ]},
  { heading: "Connect", links: [
    { label: "Newsroom", href: "/news" },
    { label: "Contact", href: "/contact" },
    { label: "Documents & Reports", href: "/documents" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Site Directory", href: "/directory" },
  ]},
];

export default function DirectoryPage() {
  return (
    <PageWrapper pageName="Directory">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef", minHeight: "100vh" }}>
        <section style={{ padding: "clamp(10rem, 16vh, 14rem) 3vw clamp(6rem, 10vh, 10rem)", maxWidth: "1100px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: SERIF, fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", lineHeight: 0.95, marginBottom: "clamp(3rem, 6vh, 6rem)" }}>
            Site Directory
          </h1>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "clamp(3rem, 5vw, 5rem)" }}>
            {SITEMAP.map((section) => (
              <div key={section.heading}>
                <h2 style={{ fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,24,20,0.4)", marginBottom: "1.5rem" }}>
                  {section.heading}
                </h2>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} style={{ fontFamily: SERIF, fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", textDecoration: "none", transition: "opacity 0.3s ease" }}
                        onMouseEnter={e => { (e.target as HTMLElement).style.opacity = "0.5"; }}
                        onMouseLeave={e => { (e.target as HTMLElement).style.opacity = "1"; }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageWrapper>
  );
}
