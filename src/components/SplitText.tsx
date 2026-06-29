"use client";

import { forwardRef } from "react";

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "span" | "div";
  className?: string;
  charClassName?: string;
}

/**
 * Splits text into individual characters wrapped in clip-path mask containers.
 * Structure per character: <div class="char-mask"><div class="char">X</div></div>
 *
 * The char-mask provides a clip-path boundary.
 * The inner char div receives translateY animation via GSAP.
 */
const SplitText = forwardRef<HTMLElement, SplitTextProps>(
  ({ text, as: Tag = "h1", className = "", charClassName = "" }, ref) => {
    const characters = text.split("");

    return (
      // @ts-expect-error — dynamic tag with ref
      <Tag ref={ref} className={className}>
        <span className="absolute w-px h-px overflow-hidden whitespace-nowrap" style={{ clip: "rect(0,0,0,0)" }}>{text}</span>
        <span aria-hidden="true" className="inline-flex flex-wrap">
          {characters.map((char, i) => (
            <span
              key={`${char}-${i}`}
              className="char-mask inline-block"
              style={{ clipPath: "inset(-20% 0)" }}
            >
              <span
                className={`char inline-block will-change-transform ${charClassName}`}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }
);

SplitText.displayName = "SplitText";
export default SplitText;
