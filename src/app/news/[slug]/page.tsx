"use client";

import { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import ContactsCTA from "@/components/sections/ContactsCTA";
import { ARTICLES } from "@/content/news";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

export default function NewsArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const mainRef = useRef<HTMLElement>(null);
  const article = ARTICLES.find(a => a.slug === slug);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = mainRef.current?.querySelectorAll(".ar-reveal");
      if (els?.length) gsap.fromTo(els, { opacity: 0, y: 25 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: "expo.out" });
    }, mainRef);
    return () => { ctx.revert(); };
  }, []);

  if (!article) return <div style={{ padding: "10rem 3vw", textAlign: "center", fontFamily: SANS, background: "#f8f6ef", minHeight: "100vh" }}>Article not found.</div>;

  return (
    <PageWrapper pageName={article?.title || "Article"}>
      <InnerPageHeader />
      <main ref={mainRef} style={{ background: "#f8f6ef" }}>
        <section style={{ padding: "clamp(10rem, 18vh, 16rem) 3vw clamp(4rem, 8vh, 8rem)", maxWidth: "800px", margin: "0 auto" }}>
          <p className="ar-reveal" style={{ fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(26,24,20,0.4)", marginBottom: "1rem", opacity: 0 }}>
            {article.category} · {article.datePublished}
          </p>
          <h1 className="ar-reveal" style={{ fontFamily: SERIF, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", lineHeight: 1.1, margin: "0 0 2rem", opacity: 0 }}>
            {article.title}
          </h1>
          <p className="ar-reveal" style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: "clamp(1rem, 1.5vw, 1.2rem)", color: "rgba(26,24,20,0.7)", lineHeight: 1.6, marginBottom: "3rem", opacity: 0 }}>
            {article.excerpt}
          </p>
          {article.body.map((para, i) => (
            <p key={i} className="ar-reveal" style={{ fontFamily: SANS, fontSize: "clamp(0.75rem, 1vw, 0.9rem)", fontWeight: 500, letterSpacing: "0.02em", color: "rgba(26,24,20,0.7)", lineHeight: 1.8, marginBottom: "1.5rem", opacity: 0 }}>
              {para}
            </p>
          ))}
        </section>
        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
