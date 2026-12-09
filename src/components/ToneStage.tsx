"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Tone = "night" | "page";

/**
 * One backdrop behind a run of sections. When a section marked `data-tone` rises past the
 * lower part of the screen, the backdrop and the text on it change colour together, instead of
 * each section cutting to its own colour at its top edge. Direct children are made transparent
 * once this runs, so without scripting each keeps its own background.
 */
export function ToneStage({ children, className }: { children: ReactNode; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const marked = Array.from(element.querySelectorAll<HTMLElement>(":scope > [data-tone]"));
    if (marked.length === 0) return;
    let frame = 0;

    function update() {
      frame = 0;
      const line = window.innerHeight * 0.85;
      let tone = marked[0].dataset.tone as Tone;
      for (const section of marked) {
        if (section.getBoundingClientRect().top <= line) tone = section.dataset.tone as Tone;
      }
      element!.dataset.tone = tone;
      // The header reads this to choose between its over-dark and over-page looks.
      element!.dataset.hero = tone === "night" ? "dark" : "light";
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    // Wait a frame so the first colour is set without animating from nothing.
    const ready = requestAnimationFrame(() => element.setAttribute("data-ready", ""));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(ready);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={stage} data-hero="dark" className={`tone-stage${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
