"use client";

import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

const SECTIONS = [
  { title: "Information We Collect", body: "We may collect personal information that you voluntarily provide when you contact us, apply for a position, or interact with our corporate website. This includes name, email address, phone number, and professional details." },
  { title: "How We Use Information", body: "Personal information is used solely for the purpose for which it was collected: responding to enquiries, processing career applications, fulfilling legal and regulatory obligations, and improving our corporate communications." },
  { title: "Data Protection", body: "We implement appropriate technical and organisational measures to protect personal data against unauthorised access, alteration, disclosure, or destruction, in accordance with applicable Indian and international data protection regulations." },
  { title: "Third-Party Sharing", body: "We do not sell personal data. Information may be shared with the Pernod Ricard group, service providers, or regulatory bodies where required by law or legitimate business purpose, always under appropriate safeguards." },
  { title: "Cookies & Analytics", body: "This site uses essential cookies for functionality and analytics cookies to understand how visitors use the site. You may manage cookie preferences through your browser settings." },
  { title: "Your Rights", body: "You have the right to access, correct, or request deletion of your personal data. For any privacy-related enquiries, please contact our corporate affairs team at corporate.affairs@pernod-ricard.com." },
  { title: "Updates to This Policy", body: "This privacy policy may be updated from time to time. Material changes will be communicated through the site. Last updated: June 2026." },
];

export default function PrivacyPage() {
  return (
    <PageWrapper pageName="Privacy">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef", minHeight: "100vh" }}>
        <section style={{ padding: "clamp(10rem, 16vh, 14rem) 3vw clamp(6rem, 10vh, 10rem)", maxWidth: "800px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: SERIF, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", lineHeight: 0.95, marginBottom: "1rem" }}>
            Privacy Policy
          </h1>
          <p style={{ fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(26,24,20,0.4)", marginBottom: "clamp(3rem, 6vh, 6rem)" }}>
            Pernod Ricard India Pvt. Ltd.
          </p>

          <p style={{ fontFamily: SANS, fontSize: "clamp(0.75rem, 1vw, 0.9rem)", fontWeight: 500, color: "rgba(26,24,20,0.65)", lineHeight: 1.8, marginBottom: "3rem" }}>
            Pernod Ricard India Pvt. Ltd. is committed to protecting the privacy and personal data of all individuals who interact with this corporate website. This policy explains how we collect, use, and safeguard your information.
          </p>

          {SECTIONS.map((section, i) => (
            <div key={i} style={{ marginBottom: "clamp(2rem, 4vh, 3rem)" }}>
              <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.2rem, 2vw, 1.6rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", letterSpacing: "0.02em", marginBottom: "0.75rem" }}>
                {section.title}
              </h2>
              <p style={{ fontFamily: SANS, fontSize: "clamp(0.75rem, 1vw, 0.9rem)", fontWeight: 500, color: "rgba(26,24,20,0.6)", lineHeight: 1.8 }}>
                {section.body}
              </p>
            </div>
          ))}
        </section>
      </main>
    </PageWrapper>
  );
}
