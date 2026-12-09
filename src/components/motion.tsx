"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealKind = "rise" | "wipe" | "stagger" | "draw";

/** Adds `data-in` once the element enters the viewport. globals.css turns that attribute into the entrance. With `kind="stagger"`, give each direct child a `--i` index (see `stagger` in editorial.tsx). */
export function Reveal({
  kind = "rise",
  delay = 0,
  as: Tag = "div",
  className,
  children,
}: {
  kind?: RevealKind;
  delay?: number;
  as?: "div" | "ul" | "ol";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement & HTMLUListElement & HTMLOListElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.setAttribute("data-in", "");
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-reveal={kind} className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Counts from zero to `to` when scrolled into view. The server renders the final value, so it reads the same without scripting. */
export function CountUp({
  to,
  suffix = "",
  plain = false,
  className,
}: {
  to: number;
  suffix?: string;
  /** No thousands separator, for years. */
  plain?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (value: number) => (plain ? String(value) : value.toLocaleString("en-GB"));

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.textContent = `${format(0)}${suffix}`;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          element.textContent = `${format(Math.round(to * eased))}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, suffix, plain]);

  return (
    <span ref={ref} className={className}>
      {format(to)}
      {suffix}
    </span>
  );
}

function StripArrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={direction === "next" ? "M4 12h16M14 6l6 6-6 6" : "M20 12H4M10 6l-6 6 6 6"} />
    </svg>
  );
}

/** Horizontal scroll-snap strip with square arrow controls and a progress rule. Items are the children, as list items. */
export function Strip({ label, children, tone = "ink" }: { label: string; children: ReactNode; tone?: "ink" | "white" }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      const max = element.scrollWidth - element.clientWidth;
      const ratio = max > 0 ? element.scrollLeft / max : 0;
      setProgress(ratio);
      setEdges({ start: element.scrollLeft < 4, end: element.scrollLeft > max - 4 });
    }
    update();
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function step(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const item = element.firstElementChild as HTMLElement | null;
    const width = item ? item.getBoundingClientRect().width : element.clientWidth * 0.8;
    element.scrollBy({ left: direction * (width + 24), behavior: "smooth" });
  }

  const border = tone === "white" ? "border-white" : "border-fg";
  const button = `flex h-12 w-12 items-center justify-center border ${border} transition-colors duration-300 disabled:cursor-default disabled:border-muted disabled:text-muted ${
    tone === "white" ? "enabled:hover:bg-white enabled:hover:text-ink" : "enabled:hover:bg-action enabled:hover:text-on-action"
  }`;

  return (
    <div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="strip -mx-[var(--grid-margin)] flex items-start gap-6 overflow-x-auto px-[var(--grid-margin)] pb-2 scroll-pl-[var(--grid-margin)]"
      >
        {children}
      </ul>
      <div className="mt-8 flex items-center gap-6">
        <div aria-hidden="true" className="relative h-px flex-1 bg-current/30">
          <div className="absolute -top-px h-[3px] w-1/4 bg-current" style={{ left: `${progress * 75}%` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label={`Previous, ${label}`} disabled={edges.start} onClick={() => step(-1)} className={button}>
            <StripArrow direction="previous" />
          </button>
          <button type="button" aria-label={`Next, ${label}`} disabled={edges.end} onClick={() => step(1)} className={button}>
            <StripArrow direction="next" />
          </button>
        </div>
      </div>
    </div>
  );
}
