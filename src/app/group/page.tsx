"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import MediaTextBlock from "@/components/sections/MediaTextBlock";
import BigMediaSection from "@/components/sections/BigMediaSection";
import StatsRow from "@/components/sections/StatsRow";
import ContactsCTA from "@/components/sections/ContactsCTA";

import BrandsInFocus from "@/components/sections/BrandsInFocus";
import FaqAccordion from "@/components/sections/FaqAccordion";
import { GOVERNANCE, INDIA_STATS, CORPORATE_FAQS } from "@/content/india";
import PanelSection from "@/components/sections/PanelSection";

const GROUP_FAQS = CORPORATE_FAQS.filter((f) =>
  f.q === "What is Pernod Ricard India?" ||
  f.q === "Where is Pernod Ricard India headquartered?" ||
  f.q === "Who leads Pernod Ricard India?" ||
  f.q === "What brands does Pernod Ricard India operate?"
);

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const GOVERNANCE_ITEMS = GOVERNANCE.map((g, i) => ({
  label: g.title,
  body: g.body,
  image: [
    "/images/pages/group/05-pernod-20ricard-20hq.jpg",
    "/images/pages/group/00-alexandre_ricard_portrait_1440-1080.jpg",
    "/images/pages/careers/02-img.webp",
    "/images/pages/sustainability/06-old_midleton_distillery.jpg",
  ][i],
}));

export default function GroupPage() {
  return (
    <PageWrapper pageName="Our Group">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>
        {/* Hero — pinned, intro slides over it */}
        <PanelSection>
          <PageHero
            title="Our Group"
            subtitle="Who We Are"
            description="Pernod Ricard India is the second-largest spirits company in India by revenue, operating a portfolio of leading Indian and international brands."
            backgroundImage="/images/pages/group/05-pernod-20ricard-20hq.jpg"
            backgroundVideo="/videos/hero-bg.mp4"
          />
        </PanelSection>

        {/* Intro — pinned, StatsRow slides over it */}
        <PanelSection>
          <IntroSection
            image="/images/pages/group/00-alexandre_ricard_portrait_1440-1080.jpg"
            body="Our products embody the excellence of our craft and our passion for brand building. Our spirits tell genuine stories, bringing unique experiences to life during unforgettable moments of sharing."
          />
        </PanelSection>

        {/* StatsRow — pinned, BigMedia slides over it */}
        <PanelSection>
          <StatsRow stats={INDIA_STATS} />
        </PanelSection>

        {/* BigMedia — pinned, MediaTextBlock slides over it */}
        <PanelSection>
          <BigMediaSection
            subtitle="Our Purpose"
            title="Conviviality"
            description="We act for the responsible enjoyment of our brands, standing firm in the belief that there is no conviviality in excess."
            image="/images/pages/careers/02-img.webp"
            body="As an industry leader we are mindful of our influence and so embedded in our business is respect and responsibility for each other, our communities and our planet."
          />
        </PanelSection>

        {/* MediaTextBlock — last content section, no pin */}
        <PanelSection>
          <MediaTextBlock items={GOVERNANCE_ITEMS} />
        </PanelSection>

        <BrandsInFocus subtitle="Brands in focus" title="The portfolio" />

        <FaqAccordion subtitle="Answers" title="About Pernod Ricard India" items={GROUP_FAQS} />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
