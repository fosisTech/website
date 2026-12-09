import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

/** Splits a sentence into words that fill in as it scrolls past, where view timelines exist. Static text everywhere else. */
export function ScrollWords({ children, className }: { children: string; className?: string }) {
  const words = children.split(" ");
  return (
    <p className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="scroll-word">
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/** Photo that drifts against the scroll inside a clipped frame. The frame needs a size from its parent. */
export function DriftImage({
  src,
  sizes,
  position = "object-center",
  priority = false,
}: {
  src: string;
  sizes: string;
  position?: string;
  priority?: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="drift absolute inset-0">
        <Image src={src} alt="" role="presentation" fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />
      </div>
    </div>
  );
}

/** Square monogram tile for people without a photo. */
export function Monogram({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid h-full w-full place-items-center bg-navy text-white ${className}`}>
      {children}
    </span>
  );
}

/** Inline style that places a direct child of a `Reveal kind="stagger"` in the sequence. */
export function stagger(index: number): CSSProperties {
  return { "--i": Math.min(index, 8) } as CSSProperties;
}

/** Native disclosure with the FAQ height animation. Keeps long copy on the page without making it the first thing seen. */
export function ReadMore({ label = "Read more", children, className = "" }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <details className={`faq-item ${className}`}>
      <summary className="arrow-link cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        {label}
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <div className="pt-6">{children}</div>
    </details>
  );
}
