"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import MediaTextBlock from "@/components/sections/MediaTextBlock";
import StatsRow from "@/components/sections/StatsRow";
import SectionHeader from "@/components/sections/SectionHeader";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";

import {
  EMPLOYER_PILLARS,
  CAREER_AREAS,
  CAREERS_VALUES,
  CAREERS_STATS,
  OFFICE_LOCATIONS,
  CAREERS_FAQS,
  TESTIMONIALS,
  AWARDS,
  BENEFITS,
} from "@/content/india";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";
const CREAM = "#f8f6ef";

const PILLAR_ITEMS = EMPLOYER_PILLARS.map((p, i) => ({
  label: p.title,
  body: p.body,
  image: [
    "/images/pages/careers/00-img.webp",
    "/images/pages/careers/02-img.webp",
    "/images/pages/careers/04-img.webp",
    "/images/pages/careers/06-img.webp",
  ][i],
}));

const AREA_IMAGES = [
  "/images/pages/careers/01-img.webp",
  "/images/pages/careers/05-img.webp",
  "/images/pages/careers/07-img.webp",
  "/images/pages/careers/00-img.webp",
  "/images/pages/careers/02-img.webp",
  "/images/pages/careers/04-img.webp",
];

export default function CareersPage() {
  return (
    <PageWrapper pageName="Careers">
      <InnerPageHeader />
      <main style={{ background: CREAM }}>

        {/* Hero */}
        <PanelSection>
          <PageHero
            title="Careers"
            subtitle="Build something that lasts"
            description="Join one of India's leading premium spirits companies — a place where you are trusted to lead early, given brands worth building, and able to grow across the wider Pernod Ricard group."
            backgroundImage="/images/india/impact-people.jpg"
            backgroundVideo="/videos/careers.mp4"
          />
        </PanelSection>

        {/* Stats */}
        <PanelSection>
          <StatsRow stats={CAREERS_STATS} />
        </PanelSection>

        {/* Intro */}
        <PanelSection>
          <IntroSection
            image="/images/pages/careers/01-img.webp"
            body="A decentralised culture where you are trusted to lead, decide and shape the business early. Some of India's best-known spirits brands and global icons, to grow with real investment behind them."
          />
        </PanelSection>

        {/* What we value */}
        <PanelSection>
          <SectionHeader
            subtitle="What we value"
            title="Three values"
            description="Three values, lived every day — not written on a wall but tested in every decision."
          />
          <div style={{ padding: "0 clamp(2rem, 4vw, 5rem) clamp(4rem, 8vh, 6rem)" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0",
            }}>
              {CAREERS_VALUES.map((v) => (
                <div key={v.no} style={{ borderTop: "1px solid rgba(26,24,20,0.1)", paddingTop: "clamp(1.2rem, 2vh, 2rem)", paddingRight: "clamp(2rem, 4vw, 5rem)" }}>
                  <span style={{
                    fontFamily: SERIF, fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                    fontWeight: 300, color: "rgba(26,24,20,0.15)", lineHeight: 1,
                    display: "block", marginBottom: "0.75rem",
                  }}>
                    {v.no}
                  </span>
                  <h4 style={{
                    fontFamily: SERIF, fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
                    fontWeight: 400, textTransform: "uppercase", color: INK, marginBottom: "0.75rem",
                  }}>
                    {v.title}
                  </h4>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.82rem, 1vw, 0.95rem)",
                    fontWeight: 500, color: "rgba(26,24,20,0.58)", lineHeight: 1.8,
                  }}>
                    {v.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* Employee voices */}
        <PanelSection>
          <SectionHeader
            subtitle="Employee voices"
            title="In their own words"
            description="The people who build this business, on what it is actually like to work here."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "clamp(2rem, 3vw, 3rem)",
            }}>
              {TESTIMONIALS.map((t, i) => (
                <div key={i} style={{
                  background: INK, padding: "clamp(2rem, 4vh, 3rem)",
                  display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2rem",
                }}>
                  <p style={{
                    fontFamily: SERIF, fontSize: "clamp(1.05rem, 1.6vw, 1.3rem)",
                    fontWeight: 400, fontStyle: "italic", color: CREAM,
                    lineHeight: 1.55, margin: 0,
                  }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div style={{ borderTop: "1px solid rgba(248,246,239,0.15)", paddingTop: "1rem" }}>
                    <p style={{
                      fontFamily: SANS, fontSize: "0.78rem", fontWeight: 700,
                      letterSpacing: "0.12em", textTransform: "uppercase", color: CREAM,
                      marginBottom: "0.25rem",
                    }}>
                      {t.name}
                    </p>
                    <p style={{
                      fontFamily: SANS, fontSize: "0.72rem", fontWeight: 500,
                      letterSpacing: "0.06em", textTransform: "uppercase",
                      color: "rgba(248,246,239,0.5)",
                    }}>
                      {t.role} · {t.tenure}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* Why build here */}
        <PanelSection>
          <SectionHeader
            subtitle="Why build here"
            title="An employer worth choosing"
            description="Four things that make Pernod Ricard India a place where careers compound."
          />
          <MediaTextBlock items={PILLAR_ITEMS} />
        </PanelSection>

        {/* Benefits */}
        <PanelSection>
          <SectionHeader
            subtitle="What you get"
            title="Benefits"
            description="The things that make a real difference to how you work, grow and live."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "0",
            }}>
              {BENEFITS.map((b) => (
                <div
                  key={b.no}
                  style={{
                    borderTop: "1px solid rgba(26,24,20,0.1)",
                    padding: "clamp(1.5rem, 3vh, 2.5rem) clamp(1rem, 2vw, 2rem) clamp(1.5rem, 3vh, 2.5rem) 0",
                  }}
                >
                  <span style={{
                    fontFamily: SERIF, fontSize: "clamp(1.8rem, 2.8vw, 2.2rem)",
                    fontWeight: 300, color: "rgba(26,24,20,0.15)", lineHeight: 1,
                    display: "block", marginBottom: "0.7rem",
                  }}>
                    {b.no}
                  </span>
                  <h4 style={{
                    fontFamily: SERIF, fontSize: "clamp(1rem, 1.6vw, 1.25rem)",
                    fontWeight: 400, textTransform: "uppercase", color: INK, marginBottom: "0.6rem",
                  }}>
                    {b.title}
                  </h4>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.8rem, 1vw, 0.92rem)",
                    fontWeight: 500, color: "rgba(26,24,20,0.55)", lineHeight: 1.75,
                  }}>
                    {b.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* Awards */}
        <section style={{ background: INK, padding: "clamp(2.5rem, 5vh, 4rem) 3vw", overflow: "hidden" }}>
          <p style={{
            fontFamily: SANS, fontSize: "0.72rem", fontWeight: 700,
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: "rgba(248,246,239,0.35)", marginBottom: "clamp(1.5rem, 3vh, 2.5rem)",
          }}>
            Awards & recognition
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(1.5rem, 3vw, 3rem)", alignItems: "baseline" }}>
            {AWARDS.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "baseline", gap: "0.6rem" }}>
                <span style={{
                  fontFamily: SERIF, fontSize: "clamp(1rem, 1.8vw, 1.4rem)",
                  fontWeight: 400, textTransform: "uppercase", color: CREAM,
                }}>
                  {a.body}
                </span>
                <span style={{
                  fontFamily: SANS, fontSize: "0.72rem", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "rgba(248,246,239,0.4)",
                }}>
                  {a.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Where you could grow */}
        <PanelSection>
          <SectionHeader
            subtitle="Where you could grow"
            title="Find your place"
            description="Opportunities across six functions, each playing a distinct role in the business."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "clamp(2rem, 3vw, 3rem)",
            }}>
              {CAREER_AREAS.map((area, i) => (
                <div key={i}>
                  <div style={{
                    overflow: "hidden", aspectRatio: "3/2",
                    background: "#e8e4da", marginBottom: "1rem",
                  }}>
                    <img
                      src={AREA_IMAGES[i]}
                      alt={area.name}
                      style={{
                        width: "100%", height: "100%", objectFit: "cover",
                        transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.06)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                    />
                  </div>
                  <h4 style={{
                    fontFamily: SERIF, fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)",
                    fontWeight: 400, textTransform: "uppercase", color: INK, marginBottom: "0.5rem",
                  }}>
                    {area.name}
                  </h4>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.82rem, 1vw, 0.95rem)",
                    fontWeight: 500, color: "rgba(26,24,20,0.55)", lineHeight: 1.7,
                  }}>
                    {area.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* Where you would work */}
        <PanelSection>
          <SectionHeader
            subtitle="Where you would work"
            title="Hubs & houses"
            description="From corporate offices to distilleries and nationwide commercial teams across India."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "900px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            }}>
              {OFFICE_LOCATIONS.map((loc) => (
                <div
                  key={loc.no}
                  style={{ borderTop: "1px solid rgba(26,24,20,0.1)", padding: "clamp(1.2rem, 2vh, 2rem) 0" }}
                >
                  <span style={{
                    fontFamily: SERIF, fontSize: "clamp(1.8rem, 2.8vw, 2.2rem)",
                    fontWeight: 300, color: "rgba(26,24,20,0.2)", lineHeight: 1,
                    display: "block", marginBottom: "0.6rem",
                  }}>
                    {loc.no}
                  </span>
                  <h4 style={{
                    fontFamily: SERIF, fontSize: "clamp(1rem, 1.6vw, 1.3rem)",
                    fontWeight: 400, textTransform: "uppercase", color: INK, marginBottom: "0.5rem",
                  }}>
                    {loc.city}
                  </h4>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.8rem, 1vw, 0.92rem)",
                    fontWeight: 500, color: "rgba(26,24,20,0.55)", lineHeight: 1.7,
                  }}>
                    {loc.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* Learning & development detail */}
        <PanelSection>
          <section style={{ padding: "clamp(4rem, 8vh, 8rem) 3vw" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(3rem, 6vw, 8rem)", alignItems: "start" }}>
              <div>
                <p style={{
                  fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "rgba(26,24,20,0.4)", marginBottom: "0.75rem",
                }}>
                  Learning & development
                </p>
                <h3 style={{
                  fontFamily: SERIF, fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  fontWeight: 300, textTransform: "uppercase", color: INK,
                  lineHeight: 1.05, margin: "0 0 clamp(1.5rem, 3vh, 2.5rem)",
                }}>
                  23 hours a year, and counting
                </h3>
                <p style={{
                  fontFamily: SANS, fontSize: "clamp(0.88rem, 1.05vw, 1rem)",
                  fontWeight: 500, color: "rgba(26,24,20,0.62)", lineHeight: 1.8,
                }}>
                  Every colleague at Pernod Ricard India has access to Coursera — one of the world&apos;s largest learning platforms — with no cap on courses, hours or subjects.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {[
                  { label: "Coursera partnership", detail: "Unlimited access to thousands of courses, professional certificates and degree programmes, at no cost to the employee." },
                  { label: "Leadership programmes", detail: "Structured paths for high-potential talent, from first manager to senior leader, with cross-functional and group exposure." },
                  { label: "On-the-job learning", detail: "Stretch assignments, secondments and moves across the group that treat new experiences as the most durable form of development." },
                  { label: "Annual learning goal", detail: "23 hours per employee, per year — a commitment backed by management and tracked as a business metric, not an afterthought." },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      borderTop: "1px solid rgba(26,24,20,0.1)",
                      padding: "clamp(1.2rem, 2.2vh, 1.8rem) 0",
                    }}
                  >
                    <p style={{
                      fontFamily: SANS, fontSize: "clamp(0.78rem, 0.95vw, 0.9rem)",
                      fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                      color: INK, marginBottom: "0.4rem",
                    }}>
                      {item.label}
                    </p>
                    <p style={{
                      fontFamily: SANS, fontSize: "clamp(0.8rem, 1vw, 0.92rem)",
                      fontWeight: 500, color: "rgba(26,24,20,0.55)", lineHeight: 1.75,
                    }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </PanelSection>

        {/* Express your interest */}
        <PanelSection>
          <SectionHeader
            subtitle="Express your interest"
            title="Tell us where you would make an impact"
            description="Share your profile and we will be in touch. Our talent team reviews every submission."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "720px", margin: "0 auto" }}>

            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "0", marginBottom: "clamp(3rem, 6vh, 5rem)",
            }}>
              {[
                { no: "01", title: "Apply",         detail: "Tell us where you would make an impact, and share your profile." },
                { no: "02", title: "Conversation",  detail: "A first conversation with our talent team to understand your ambitions." },
                { no: "03", title: "Meet the team", detail: "Meet the people and leaders you would work alongside." },
                { no: "04", title: "Welcome",       detail: "An offer, an onboarding, and ownership from day one." },
              ].map((step) => (
                <div key={step.no} style={{ borderTop: "1px solid rgba(26,24,20,0.1)", padding: "clamp(1rem, 1.8vh, 1.5rem) clamp(0.5rem, 1vw, 1rem) clamp(1rem, 1.8vh, 1.5rem) 0" }}>
                  <span style={{
                    fontFamily: SERIF, fontSize: "clamp(1.4rem, 2vw, 1.8rem)",
                    fontWeight: 300, color: "rgba(26,24,20,0.2)", display: "block", marginBottom: "0.5rem",
                  }}>
                    {step.no}
                  </span>
                  <p style={{
                    fontFamily: SANS, fontSize: "0.78rem", fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase", color: INK, marginBottom: "0.35rem",
                  }}>
                    {step.title}
                  </p>
                  <p style={{
                    fontFamily: SANS, fontSize: "0.8rem", fontWeight: 500,
                    color: "rgba(26,24,20,0.5)", lineHeight: 1.65,
                  }}>
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <form
              style={{ display: "flex", flexDirection: "column", gap: "clamp(1rem, 2vh, 1.5rem)" }}
              onSubmit={e => e.preventDefault()}
            >
              {[
                { label: "Full name", name: "name",  required: true,  type: "text" },
                { label: "Email",     name: "email", required: true,  type: "email" },
                { label: "Phone",     name: "phone", required: false, type: "tel" },
              ].map((field) => (
                <div key={field.name} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{
                    fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    color: field.required ? INK : "rgba(26,24,20,0.5)",
                  }}>
                    {field.label}{field.required ? " *" : " (optional)"}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    required={field.required}
                    style={{
                      background: "none", border: "none",
                      borderBottom: "1px solid rgba(26,24,20,0.2)",
                      padding: "0.5rem 0", outline: "none",
                      fontFamily: SANS, fontSize: "0.75rem", fontWeight: 500,
                      letterSpacing: "0.04em", color: INK,
                      transition: "border-color 0.2s ease",
                    }}
                    onFocus={e => { (e.target as HTMLInputElement).style.borderBottomColor = INK; }}
                    onBlur={e => { (e.target as HTMLInputElement).style.borderBottomColor = "rgba(26,24,20,0.2)"; }}
                  />
                </div>
              ))}

              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{
                  fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                  letterSpacing: "0.14em", textTransform: "uppercase", color: INK,
                }}>
                  Area of interest *
                </label>
                <select
                  name="area"
                  required
                  style={{
                    background: "none", border: "none",
                    borderBottom: "1px solid rgba(26,24,20,0.2)",
                    padding: "0.5rem 0", outline: "none",
                    fontFamily: SANS, fontSize: "0.75rem", fontWeight: 500,
                    letterSpacing: "0.04em", color: INK, cursor: "pointer",
                    appearance: "none",
                  }}
                >
                  <option value="">Select an area</option>
                  {CAREER_AREAS.map((a) => (
                    <option key={a.name} value={a.name}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{
                  fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                  letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(26,24,20,0.5)",
                }}>
                  Cover note (optional)
                </label>
                <textarea
                  name="note"
                  rows={4}
                  style={{
                    background: "none", border: "none",
                    borderBottom: "1px solid rgba(26,24,20,0.2)",
                    padding: "0.5rem 0", outline: "none", resize: "none",
                    fontFamily: SANS, fontSize: "0.75rem", fontWeight: 500,
                    letterSpacing: "0.04em", color: INK,
                    transition: "border-color 0.2s ease",
                  }}
                  onFocus={e => { (e.target as HTMLTextAreaElement).style.borderBottomColor = INK; }}
                  onBlur={e => { (e.target as HTMLTextAreaElement).style.borderBottomColor = "rgba(26,24,20,0.2)"; }}
                />
              </div>

              {/* CV upload */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{
                  fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                  letterSpacing: "0.14em", textTransform: "uppercase", color: INK,
                }}>
                  Upload CV *
                </label>
                <label
                  htmlFor="cv-upload"
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center",
                    justifyContent: "center", gap: "0.5rem",
                    border: "1px dashed rgba(26,24,20,0.25)",
                    padding: "clamp(1.2rem, 2.5vh, 1.8rem) 1rem",
                    cursor: "pointer", textAlign: "center",
                    transition: "border-color 0.2s ease, background 0.2s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLLabelElement).style.borderColor = INK;
                    (e.currentTarget as HTMLLabelElement).style.background = "rgba(26,24,20,0.03)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLLabelElement).style.borderColor = "rgba(26,24,20,0.25)";
                    (e.currentTarget as HTMLLabelElement).style.background = "transparent";
                  }}
                >
                  <span style={{
                    fontFamily: SANS, fontSize: "1.1rem", color: "rgba(26,24,20,0.3)",
                    lineHeight: 1,
                  }}>↑</span>
                  <span style={{
                    fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700,
                    letterSpacing: "0.12em", textTransform: "uppercase", color: INK,
                  }}>
                    Choose file
                  </span>
                  <span
                    id="cv-filename"
                    style={{
                      fontFamily: SANS, fontSize: "0.58rem", fontWeight: 400,
                      letterSpacing: "0.04em", color: "rgba(26,24,20,0.4)",
                    }}
                  >
                    PDF, Word or RTF — max 5 MB
                  </span>
                </label>
                <input
                  id="cv-upload"
                  type="file"
                  name="cv"
                  accept=".pdf,.doc,.docx,.rtf"
                  required
                  style={{ display: "none" }}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    const display = document.getElementById("cv-filename");
                    if (!display) return;
                    if (file) {
                      if (file.size > 5 * 1024 * 1024) {
                        display.textContent = "File too large — max 5 MB";
                        display.style.color = "#c0392b";
                        e.target.value = "";
                      } else {
                        display.textContent = file.name;
                        display.style.color = INK;
                      }
                    } else {
                      display.textContent = "PDF, Word or RTF — max 5 MB";
                      display.style.color = "rgba(26,24,20,0.4)";
                    }
                  }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginTop: "0.5rem" }}>
                <input type="checkbox" name="consent" required style={{ marginTop: "2px", flexShrink: 0 }} />
                <label style={{
                  fontFamily: SANS, fontSize: "0.58rem", fontWeight: 500,
                  letterSpacing: "0.03em", textTransform: "uppercase",
                  color: "rgba(26,24,20,0.5)", lineHeight: 1.65,
                }}>
                  I consent to Pernod Ricard India processing my details for recruitment, in line with its privacy notice and the DPDP Act.
                </label>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "clamp(1rem, 2vh, 1.5rem)", background: INK,
                  color: CREAM, border: "none", cursor: "pointer",
                  padding: "clamp(0.9rem, 1.8vh, 1.3rem) clamp(2rem, 4vw, 3rem)",
                  fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700,
                  letterSpacing: "0.18em", textTransform: "uppercase",
                  alignSelf: "flex-start",
                  transition: "opacity 0.2s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.8"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
              >
                Submit your interest →
              </button>
              <p style={{
                fontFamily: SANS, fontSize: "0.55rem", fontWeight: 500,
                letterSpacing: "0.03em", textTransform: "uppercase",
                color: "rgba(26,24,20,0.35)", lineHeight: 1.65,
              }}>
                Your details are sent securely to our talent team. We will never ask for payment to apply.
              </p>
            </form>
          </div>
        </PanelSection>

        <BrandsInFocus subtitle="Brands in focus" title="The brands you could help build" />

        <FaqAccordion subtitle="Answers" title="Working here, answered." items={CAREERS_FAQS} />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
