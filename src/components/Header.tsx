"use client";

import Link from "next/link";

interface HeaderProps {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
}

function TextLabel({
  label,
  onClick,
  as = "button",
  href,
}: {
  label: string;
  onClick?: () => void;
  as?: "button" | "link";
  href?: string;
}) {
  const inner = (
    <span className="text-label pointer-events-auto">
      <span className="text-label__inner font-body uppercase" data-label={label} style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "normal", lineHeight: "105%" }}>
        {label}
      </span>
    </span>
  );

  if (as === "link" && href) {
    return (
      <Link href={href} className="pointer-events-auto">
        {inner}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className="pointer-events-auto cursor-pointer">
      {inner}
    </button>
  );
}

export default function Header({ isMenuOpen, onMenuToggle }: HeaderProps) {
  return (
    <>
      <header
        className="fixed top-0 left-0 w-full z-[30] flex items-center justify-between text-white mix-blend-difference pointer-events-none uppercase"
        style={{
          height: "100px",
          padding: "0 var(--offset)",
          transition: "transform 1s cubic-bezier(0.19, 1, 0.22, 1)",
        }}
      >
        {/* Menu / Close */}
        <TextLabel
          label={isMenuOpen ? "Close" : "Menu"}
          onClick={onMenuToggle}
        />

        {/* Contacts */}
        <TextLabel label="Contacts" as="link" href="/contact" />
      </header>

      {/* Logo — outside mix-blend-difference so it stays pure white */}
      <Link
        href="/"
        className="fixed z-[31] pointer-events-auto"
        style={{
          top: "50px",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <img
          src="/logo-white.png"
          alt="Pernod Ricard India"
          style={{
            height: "clamp(80px, 11vh, 130px)",
            width: "auto",
            objectFit: "contain",
            filter: "brightness(0) invert(1)",
          }}
        />
      </Link>
    </>
  );
}
