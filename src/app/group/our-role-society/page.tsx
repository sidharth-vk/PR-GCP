"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import MediaTextBlock from "@/components/sections/MediaTextBlock";
import ContactsCTA from "@/components/sections/ContactsCTA";

import PanelSection from "@/components/sections/PanelSection";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { label: "Responsible Drinking", body: "Reducing harmful drinking is core to our corporate strategy. We ensure our brands are enjoyed in moderation and responsibly.", image: "/images/pages/group-role-society/00-originalsizejpeg-bbh-still011.jpg" },
  { label: "Community Impact", body: "We actively participate in the global public debate around alcohol and health, with 93% of markets contributing to responsible drinking initiatives.", image: "/images/pages/group-role-society/01-laurent-scheer_0533-28c-29-antoine-doyen.jpg" },
  { label: "Marketing Ethics", body: "We respect our consumers and set high standards for marketing self-regulation, operating with full compliance with Indian advertising guidelines.", image: "/images/pages/sustainability/05-responsiballday2024-266_hd.jpg" },
];

export default function RoleSocietyPage() {
  return (
    <PageWrapper pageName="Society">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>
        {/* Hero — pinned, intro slides over it */}
        <PanelSection>
          <PageHero
            title="Society"
            subtitle="Our Role"
            description="Embedded into our business is respect and responsibility for each other, our communities, and our planet."
            backgroundImage="/images/pages/group-role-society/00-originalsizejpeg-bbh-still011.jpg"
          />
        </PanelSection>

        {/* Intro — pinned, MediaTextBlock slides over it */}
        <PanelSection>
          <IntroSection
            image="/images/pages/group-role-society/01-laurent-scheer_0533-28c-29-antoine-doyen.jpg"
            body="We are passionate hosts — a global family of exceptional people committed to fighting alcohol misuse and creating a better way to live and work together, to bring Good Times from a Good Place."
          />
        </PanelSection>

        {/* MediaTextBlock — last content section, no pin */}
        <PanelSection>
          <MediaTextBlock items={PILLARS} />
        </PanelSection>

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
