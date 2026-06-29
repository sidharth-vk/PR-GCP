"use client";

import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import SectionHeader from "@/components/sections/SectionHeader";
import MediaTextBlock from "@/components/sections/MediaTextBlock";
import BigMediaSection from "@/components/sections/BigMediaSection";
import TimelineCarousel from "@/components/sections/TimelineCarousel";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";

import {
  WHAT_WE_STAND_FOR,
  INDIA_STORY,
  POSITIONING,
  HOW_WE_OPERATE,
  CORPORATE_FAQS,
} from "@/content/india";

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";

const VALUES_ITEMS = WHAT_WE_STAND_FOR.map((v, i) => ({
  label: v.title,
  body: v.body,
  image: [
    "/images/india/impact-people.jpg",
    "/images/pernod-lifestyle/32-maison_belle_epoque.jpg",
    "/images/india/impact-terroir.jpg",
    "/images/india/impact-people.jpg",
  ][i],
}));

const HOW_ITEMS = HOW_WE_OPERATE.map((v, i) => ({
  label: v.title,
  body: v.body,
  image: [
    "/images/india/territory-bottling.jpg",
    "/images/india/territory-gurugram.jpg",
    "/images/india/impact-circular.jpg",
    "/images/india/story-heritage.jpg",
  ][i],
}));

const STORY_FAQS = CORPORATE_FAQS.filter((f) =>
  f.q === "When did Pernod Ricard first enter India?" ||
  f.q === "What does 'Créateurs de convivialité' mean?" ||
  f.q === "How did Pernod Ricard build its global brand portfolio?"
);

export default function StoryPage() {
  return (
    <PageWrapper pageName="Story">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>

        {/* Hero */}
        <PanelSection>
          <PageHero
            title="Story"
            subtitle="Our Journey"
            description="From our roots in France to three decades of craft in India — a story of brands, people, and the pursuit of quality."
            backgroundImage="/images/pernod-lifestyle/31-midleton_distillery.jpg"
            backgroundVideo="/videos/story.mp4"
          />
        </PanelSection>

        {/* Positioning intro */}
        <PanelSection>
          <IntroSection
            image="/images/india/territory-agri.jpg"
            body={POSITIONING}
          />
        </PanelSection>

        {/* What we stand for */}
        <PanelSection>
          <SectionHeader
            subtitle="What we stand for"
            title="Four convictions"
            description="The beliefs that shape how we build brands, treat people, and take responsibility — in India and in the group."
            uppercase={false}
          />
          <MediaTextBlock items={VALUES_ITEMS} />
        </PanelSection>

        {/* Heritage — big media */}
        <PanelSection>
          <BigMediaSection
            subtitle="How we operate"
            title="Heritage"
            description="Made in India, for India. Part of a global house. Premium by conviction. Governed for scrutiny."
            image="/images/india/story-heritage.jpg"
            body="We bring the standards, scale and learning of the Pernod Ricard group to the Indian market, and Indian craft to the group."
          />
        </PanelSection>

        {/* How we operate */}
        <PanelSection>
          <SectionHeader
            subtitle="The operating model"
            title="How we work"
            description="Four principles that define how Pernod Ricard India runs — and what makes it different from a typical corporate structure."
            uppercase={false}
          />
          <MediaTextBlock items={HOW_ITEMS} />
        </PanelSection>

        {/* Timeline */}
        <PanelSection>
          <TimelineCarousel
            subtitle="Our Journey"
            title="History"
            description="From Marseille to Mumbai — the milestones that shaped who we are today."
            milestones={INDIA_STORY}
          />
        </PanelSection>

        {/* The group connection */}
        <PanelSection>
          <section style={{ padding: "0 3vw clamp(4rem, 8vh, 8rem)" }}>
            <div style={{
              maxWidth: "1100px", margin: "0 auto",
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
                  The group
                </p>
                <h3 style={{
                  fontFamily: SERIF, fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 300, color: INK, lineHeight: 1.1,
                  margin: "0 0 clamp(1.5rem, 3vh, 2.5rem)",
                }}>
                  Part of something larger
                </h3>
                <p style={{
                  fontFamily: SANS, fontSize: "clamp(0.65rem, 0.85vw, 0.8rem)",
                  fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
                  color: "rgba(26,24,20,0.6)", lineHeight: 1.8,
                }}>
                  Pernod Ricard India is a fully owned subsidiary of the Pernod Ricard group, present in more than 70 countries. We benefit from global R&D, shared best practices, group marketing partnerships, and the learning of a community of 18,000 colleagues worldwide.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  { figure: "70+",     detail: "Countries in the Pernod Ricard group" },
                  { figure: "18,000+", detail: "Colleagues across the world" },
                  { figure: "No. 2",   detail: "Spirits group in the world" },
                  { figure: "1975",    detail: "Year of the Pernod Ricard merger" },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      borderTop: "1px solid rgba(26,24,20,0.1)",
                      padding: "clamp(1.2rem, 2vh, 1.8rem) 0",
                      display: "flex", alignItems: "baseline", gap: "1.5rem",
                    }}
                  >
                    <span style={{
                      fontFamily: SERIF, fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                      fontWeight: 300, color: "rgba(26,24,20,0.25)", flexShrink: 0,
                    }}>
                      {item.figure}
                    </span>
                    <span style={{
                      fontFamily: SANS, fontSize: "clamp(0.6rem, 0.78vw, 0.74rem)",
                      fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                      color: "rgba(26,24,20,0.5)",
                    }}>
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </PanelSection>

        <BrandsInFocus subtitle="Portfolio" title="The brands we build" />

        <FaqAccordion
          subtitle="About us"
          title="Pernod Ricard India — the essentials"
          items={STORY_FAQS}
        />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
