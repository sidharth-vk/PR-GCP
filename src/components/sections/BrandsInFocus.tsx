"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";

interface BrandCard {
  name: string;
  category: string;
  image: string;
  slug?: string;
}

interface BrandsInFocusProps {
  subtitle?: string;
  title?: string;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";

const BRANDS: BrandCard[] = [
  { name: "Chivas Regal",  category: "Scotch Whisky",   image: "/images/brands/chivas/00-previewlarge-chivas-20socialassets-20-20.jpg",         slug: "chivas" },
  { name: "The Glenlivet", category: "Scotch Whisky",   image: "/images/brands/the-glenlivet/00-originalsizejpeg-glenlivet_day26875.jpg",         slug: "the-glenlivet" },
  { name: "Ballantine's",  category: "Scotch Whisky",   image: "/images/brands/ballantines/00-fy25_ballantines_finest.jpg",                       slug: "ballantines" },
  { name: "Jameson",       category: "Irish Whiskey",   image: "/images/brands/jameson/00-jameson_sa_website.jpg",                                slug: "jameson" },
  { name: "Absolut",       category: "Vodka",           image: "/images/brands/absolut/00-originalsizejpeg-absolut_atlas_lifestyle.jpg",           slug: "absolut" },
  { name: "Beefeater",     category: "Gin",             image: "/images/brands/beefeater/00-beafeater-bottle.png",                                slug: "beefeater" },
  { name: "Martell",       category: "Cognac & Brandy", image: "/images/brands/martell/00-brand-martell-cordon-bleu-lifestyle-orig.png" },
  { name: "Mumm",          category: "Champagne",       image: "/images/brands/mumm/00-previewlarge-wine-20fair_e-20commerce-20.jpg" },
  { name: "Havana Club",   category: "Rum",             image: "/images/brands/havana-club/00-hc_3_0.jpg" },
  { name: "Royal Salute",  category: "Scotch Whisky",   image: "/images/brands/royal-salute/00-21-year-old-the-signature-blend_2.jpg" },
  { name: "Perrier-Jouët", category: "Champagne",       image: "/images/brands/perrier-jouet/00-pj_blancdeblancs.jpg" },
  { name: "Redbreast",     category: "Irish Whiskey",   image: "/images/brands/redbreast/00-brand-redbreast-12-lifestyle-original.jpg" },
  { name: "Royal Stag",    category: "World Whiskies",  image: "/images/brands/royal-stag/01-750ml_eye_front_bottle-png.jpg",                    slug: "royal-stag" },
  { name: "Monkey 47",     category: "Gin",             image: "/images/brands/monkey-47/00-brand-monkey47-sloe-gin-lifestyle-origin.jpg" },
];

function BrandCard({ brand }: { brand: BrandCard }) {
  const inner = (
    <div style={{ flexShrink: 0, width: "clamp(130px, 14vw, 200px)" }}>
      <div style={{ overflow: "hidden", aspectRatio: "3/4", background: "#e8e4da", marginBottom: "0.8rem" }}>
        <img
          src={brand.image}
          alt={brand.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.06)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
        />
      </div>
      <p style={{
        fontFamily: SANS, fontSize: "0.62rem", fontWeight: 700,
        letterSpacing: "0.16em", textTransform: "uppercase" as const,
        color: INK, marginBottom: "0.2rem",
      }}>
        {brand.name}
      </p>
      <p style={{
        fontFamily: SANS, fontSize: "0.55rem", fontWeight: 500,
        letterSpacing: "0.1em", textTransform: "uppercase" as const,
        color: "rgba(26,24,20,0.45)",
      }}>
        {brand.category}
      </p>
    </div>
  );

  return brand.slug ? (
    <Link href={`/brands/${brand.slug}`} style={{ textDecoration: "none" }}>
      {inner}
    </Link>
  ) : (
    <div>{inner}</div>
  );
}

export default function BrandsInFocus({ subtitle, title = "Brands in focus" }: BrandsInFocusProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        x: "-50%",
        duration: 36,
        ease: "none",
        repeat: -1,
      });
    });

    const pause  = () => tweenRef.current?.pause();
    const resume = () => tweenRef.current?.resume();
    track.parentElement?.addEventListener("mouseenter", pause);
    track.parentElement?.addEventListener("mouseleave", resume);

    return () => {
      track.parentElement?.removeEventListener("mouseenter", pause);
      track.parentElement?.removeEventListener("mouseleave", resume);
      ctx.revert();
    };
  }, []);

  /* render the list twice so the loop is seamless */
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section style={{ background: "#f8f6ef", padding: "clamp(4rem, 8vh, 8rem) 0" }}>
      <div style={{ padding: "0 3vw", marginBottom: "clamp(2rem, 4vh, 3rem)" }}>
        {subtitle && (
          <p style={{
            fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
            letterSpacing: "0.2em", textTransform: "uppercase" as const,
            color: "rgba(26,24,20,0.4)", marginBottom: "0.5rem",
          }}>
            {subtitle}
          </p>
        )}
        <h2 style={{
          fontFamily: SERIF, fontSize: "clamp(2.5rem, 5vw, 4rem)",
          fontWeight: 300, textTransform: "uppercase" as const,
          color: INK, lineHeight: 1.05, margin: 0,
        }}>
          {title}
        </h2>
      </div>

      <div style={{ overflow: "hidden", cursor: "grab" }}>
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: "clamp(1rem, 1.8vw, 2rem)",
            paddingInline: "3vw",
            width: "max-content",
          }}
        >
          {doubled.map((brand, i) => (
            <BrandCard key={`${brand.name}-${i}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
