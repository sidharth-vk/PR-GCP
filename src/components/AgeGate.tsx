"use client";

import { useState, useEffect } from "react";

const COOKIE_KEY = "pernod_age";
const COOKIE_DAYS = 365;

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS  = "var(--font-inter), system-ui, sans-serif";
const GOLD  = "#c4a96b";
const CREAM = "#f5f0e8";

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}

function setCookie(name: string, value: string, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

type State = "loading" | "gate" | "verified" | "declined";

export default function AgeGate() {
  const [state, setState] = useState<State>("loading");

  useEffect(() => {
    const val = getCookie(COOKIE_KEY);
    if (val === "yes") setState("verified");
    else if (val === "no") setState("declined");
    else setState("gate");
  }, []);

  function handleVerify() {
    setCookie(COOKIE_KEY, "yes", COOKIE_DAYS);
    setState("verified");
  }

  function handleDecline() {
    setCookie(COOKIE_KEY, "no", COOKIE_DAYS);
    setState("declined");
  }

  if (state === "loading" || state === "verified") return null;

  if (state === "declined") {
    return (
      <div style={{
        position: "fixed", inset: 0, zIndex: 99999,
        background: "#0d0c0a",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "2rem", textAlign: "center",
      }}>
        <p style={{
          fontFamily: SANS, fontSize: "0.58rem", fontWeight: 700,
          letterSpacing: "0.22em", textTransform: "uppercase",
          color: GOLD, marginBottom: "2.5rem",
        }}>
          PERNOD RICARD INDIA
        </p>

        <h2 style={{
          fontFamily: SERIF, fontSize: "clamp(2rem, 5vw, 3.2rem)",
          fontWeight: 400, color: CREAM, lineHeight: 1.2,
          margin: "0 0 1.5rem",
        }}>
          We're sorry,<br />this is not for you.
        </h2>

        <p style={{
          fontFamily: SANS, fontSize: "clamp(0.7rem, 1vw, 0.85rem)",
          fontWeight: 400, color: "rgba(245,240,232,0.55)",
          lineHeight: 1.75, maxWidth: "380px", margin: "0 0 3rem",
        }}>
          You must be of legal drinking age in your country of residence to access this website.
        </p>

        <p style={{
          fontFamily: SANS, fontSize: "0.58rem", fontWeight: 500,
          letterSpacing: "0.06em", textTransform: "uppercase",
          color: "rgba(245,240,232,0.28)",
        }}>
          Please enjoy our brands responsibly.
        </p>
      </div>
    );
  }

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 99999,
      background: "rgba(8, 7, 6, 0.97)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem",
    }}>
      <div style={{
        background: "#181614",
        borderRadius: "16px",
        padding: "clamp(2.5rem, 5vh, 4.5rem) clamp(2rem, 6vw, 4.5rem)",
        maxWidth: "520px", width: "100%",
        textAlign: "center",
        boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
      }}>
        <p style={{
          fontFamily: SANS, fontSize: "0.58rem", fontWeight: 700,
          letterSpacing: "0.22em", textTransform: "uppercase",
          color: GOLD, marginBottom: "2rem",
        }}>
          PERNOD RICARD INDIA
        </p>

        <h2 style={{
          fontFamily: SERIF, fontSize: "clamp(2.2rem, 5.5vw, 3.4rem)",
          fontWeight: 400, color: CREAM, lineHeight: 1.15,
          margin: "0 0 1.8rem",
        }}>
          A moment,<br />before you enter.
        </h2>

        <p style={{
          fontFamily: SANS, fontSize: "clamp(0.72rem, 1.1vw, 0.88rem)",
          fontWeight: 400, color: "rgba(245,240,232,0.62)",
          lineHeight: 1.75, margin: "0 0 2.8rem",
        }}>
          This is a corporate website. To continue, please confirm that you are of legal drinking age in your country of residence.
        </p>

        <div style={{
          display: "flex", gap: "0.9rem", justifyContent: "center",
          flexWrap: "wrap", marginBottom: "2.2rem",
        }}>
          <button
            onClick={handleVerify}
            style={{
              background: GOLD, border: "none",
              borderRadius: "50px",
              padding: "0.9rem 2.2rem",
              fontFamily: SANS, fontSize: "0.72rem", fontWeight: 600,
              letterSpacing: "0.04em", color: "#160f02",
              cursor: "pointer", transition: "opacity 0.2s ease",
              minWidth: "190px",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.82"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
          >
            I am of legal drinking age
          </button>

          <button
            onClick={handleDecline}
            style={{
              background: "transparent",
              border: "1px solid rgba(245,240,232,0.25)",
              borderRadius: "50px",
              padding: "0.9rem 1.8rem",
              fontFamily: SANS, fontSize: "0.72rem", fontWeight: 600,
              letterSpacing: "0.04em", color: "rgba(245,240,232,0.6)",
              cursor: "pointer", transition: "border-color 0.2s ease, color 0.2s ease",
              minWidth: "120px",
            }}
            onMouseEnter={e => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.borderColor = "rgba(245,240,232,0.55)";
              b.style.color = "rgba(245,240,232,0.9)";
            }}
            onMouseLeave={e => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.borderColor = "rgba(245,240,232,0.25)";
              b.style.color = "rgba(245,240,232,0.6)";
            }}
          >
            I am not
          </button>
        </div>

        <p style={{
          fontFamily: SANS, fontSize: "0.58rem", fontWeight: 500,
          letterSpacing: "0.06em", textTransform: "uppercase",
          color: "rgba(245,240,232,0.28)",
        }}>
          Please enjoy our brands responsibly.
        </p>
      </div>
    </div>
  );
}
