"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import PostcardSection from "@/components/sections/PostcardSection";
import StatsRow from "@/components/sections/StatsRow";
import SectionHeader from "@/components/sections/SectionHeader";
import BigMediaSection from "@/components/sections/BigMediaSection";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";

import {
  SUSTAINABILITY_PILLARS,
  SUSTAINABILITY_STATS,
  SUSTAINABILITY_PROGRAMMES,
  CORPORATE_FAQS,
} from "@/content/india";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PILLAR_IMAGES = [
  "/images/india/impact-terroir.jpg",
  "/images/india/impact-people.jpg",
  "/images/pages/sustainability/00-previewlarge-kilmalid_-_clyde_hall_03.jpg",
  "/images/pages/sustainability/05-responsiballday2024-266_hd.jpg",
];

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";

const SUSTAINABILITY_FAQS = CORPORATE_FAQS.filter((f) =>
  f.q === "Is this a website where I can buy alcohol?" ||
  f.q === "How does Pernod Ricard India approach sustainability and responsibility?"
);

export default function ImpactPage() {
  return (
    <PageWrapper pageName="Impact">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>

        {/* Hero */}
        <PanelSection>
          <PageHero
            title="Impact"
            subtitle="Good Times from a Good Place"
            description="Our 2030 roadmap reshapes how spirits are made in India, from water in the watershed to the served glass, across four commitments."
            backgroundImage="/images/pages/sustainability/00-previewlarge-kilmalid_-_clyde_hall_03.jpg"
            backgroundVideo="/videos/impact.mp4"
          />
        </PanelSection>

        {/* Stats */}
        <PanelSection>
          <StatsRow stats={SUSTAINABILITY_STATS} />
        </PanelSection>

        {/* Intro */}
        <PanelSection>
          <IntroSection
            image="/images/india/territory-agri.jpg"
            body="Our sustainability roadmap directly supports the United Nations Sustainable Development Goals and is aligned to their 2030 plan. Four pillars drive innovation, brand differentiation and employee action across our entire value chain — from the farms we source from to the communities where we bottle and sell."
          />
        </PanelSection>

        {/* Roadmap header */}
        <PanelSection>
          <SectionHeader
            subtitle="The 2030 roadmap"
            title="Four commitments"
            description="One promise: Good Times from a Good Place. From the soil to the served glass, made responsibly."
          />
        </PanelSection>

        {/* Pillars */}
        {SUSTAINABILITY_PILLARS.map((pillar, i) => (
          <PanelSection key={pillar.no}>
            <PostcardSection
              subtitle={`Pillar ${pillar.no}`}
              titleLine1={pillar.name.split(" ")[0]}
              titleLine2={pillar.name.split(" ").slice(1).join(" ")}
              image={PILLAR_IMAGES[i]}
              description={pillar.text}
              reverse={i % 2 !== 0}
            />
          </PanelSection>
        ))}

        {/* In India — programmes */}
        <PanelSection>
          <SectionHeader
            subtitle="In India"
            title="Action"
            description="Action where it is needed most — water, livelihoods and responsible hosting."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 8rem)", maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "clamp(2rem, 4vw, 4rem)",
            }}>
              {SUSTAINABILITY_PROGRAMMES.map((prog, i) => (
                <div key={i} style={{ borderTop: "1px solid rgba(26,24,20,0.1)", paddingTop: "clamp(1.2rem, 2vh, 2rem)" }}>
                  <h4 style={{
                    fontFamily: SERIF, fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
                    fontWeight: 400, textTransform: "uppercase", color: INK, marginBottom: "0.75rem",
                  }}>
                    {prog.title}
                  </h4>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.82rem, 1vw, 0.95rem)",
                    fontWeight: 500, color: "rgba(26,24,20,0.58)", lineHeight: 1.75,
                  }}>
                    {prog.text}
                  </p>
                </div>
              ))}
            </div>
            <p style={{
              fontFamily: SANS, fontSize: "clamp(0.88rem, 1.05vw, 1rem)",
              fontWeight: 500, color: "rgba(26,24,20,0.62)", lineHeight: 1.75,
              marginTop: "clamp(3rem, 6vh, 5rem)", maxWidth: "760px",
            }}>
              Through the Pernod Ricard India Foundation, our community programmes in water
              stewardship, agriculture and livelihoods have reached more than five lakh people
              across thirteen states and three union territories.
            </p>
          </div>
        </PanelSection>

        {/* Big media */}
        <PanelSection>
          <BigMediaSection
            subtitle="Nurturing terroir"
            title="Responsibility"
            description="From the soil to the served glass, made responsibly."
            image="/images/pages/sustainability/06-old_midleton_distillery.jpg"
            body="We hold ourselves to the same standard as our craft: patient, precise, and made to last."
          />
        </PanelSection>

        <BrandsInFocus
          subtitle="Brands in focus"
          title="Made with the same care we ask of ourselves"
        />

        <FaqAccordion
          subtitle="Answers"
          title="Sustainability & responsibility, answered."
          items={SUSTAINABILITY_FAQS}
        />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
