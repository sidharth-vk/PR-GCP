"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import TimelineCarousel from "@/components/sections/TimelineCarousel";
import BigMediaSection from "@/components/sections/BigMediaSection";
import ContactsCTA from "@/components/sections/ContactsCTA";

import { GROUP_HISTORY } from "@/content/india";
import PanelSection from "@/components/sections/PanelSection";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function HistoryPage() {
  return (
    <PageWrapper pageName="History">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>
        {/* Hero — pinned, intro slides over it */}
        <PanelSection>
          <PageHero
            title="History"
            subtitle="Our Roots"
            description="From our birth in Marseille to a worldwide story of growth, success and transformation."
            backgroundImage="/images/india/story-heritage.jpg"
            backgroundVideo="/videos/history.mp4"
          />
        </PanelSection>

        {/* Intro — pinned, Timeline slides over it */}
        <PanelSection>
          <IntroSection
            image="/images/pages/group-history/01-_paul_ricard_and_jean_hemard_.jpg"
            body="We trace our roots all the way back to 1805, when Pernod was born. 1932 saw the creation of Ricard — and the two families joined forces in 1975. Today, present in over 70 countries."
            wide
          />
        </PanelSection>

        {/* Timeline — global group history, not India story */}
        <PanelSection>
          <TimelineCarousel
            subtitle="Group Milestones"
            title="The global story"
            description="From a French distillery founded in 1805 to the world's second-largest wine and spirits group — key moments in the Pernod Ricard journey."
            milestones={GROUP_HISTORY}
          />
        </PanelSection>

        {/* BigMedia — last content section, no pin */}
        <PanelSection>
          <BigMediaSection
            subtitle="Looking Ahead"
            title="Future"
            description="Building for the decades ahead with premiumisation, sustainability, and deep roots in India."
            image="/images/pages/group-history/00-img_2459m2.jpg"
          />
        </PanelSection>

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
