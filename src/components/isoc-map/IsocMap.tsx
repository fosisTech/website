"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createWorld, project, type Frame, type MapCity, type View } from "./world";

type Region = { key: string; label: string };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (from: number, to: number, value: number) => {
  const k = clamp((value - from) / (to - from));
  return k * k * (3 - 2 * k);
};
const radians = (degrees: number) => (degrees * Math.PI) / 180;
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

const WHOLE = { cx: -0.02, cz: 0.04, hx: 0.4, hz: 0.6, group: -1 };

/** One camera view per chapter: opening, network, each region, then back to the opening. */
function viewsFor(cities: MapCity[], regions: Region[]): View[] {
  const areas = regions.map((_, group) => {
    const inside = cities.filter((city) => city.mask & (1 << group));
    const xs = inside.map((city) => city.x);
    const zs = inside.map((city) => city.z);
    return {
      cx: (Math.min(...xs) + Math.max(...xs)) / 2,
      cz: (Math.min(...zs) + Math.max(...zs)) / 2,
      hx: Math.max(0.09, (Math.max(...xs) - Math.min(...xs)) / 2 + 0.03),
      hz: Math.max(0.11, (Math.max(...zs) - Math.min(...zs)) / 2 + 0.03),
      pitch: radians(50),
      yaw: radians(group % 2 ? 9 : -9),
      aside: 1,
      group,
      links: 0.7,
    };
  });
  const opening = { ...WHOLE, pitch: radians(64), yaw: 0, aside: 1, links: 0 };
  return [opening, { ...WHOLE, pitch: radians(44), yaw: radians(-16), aside: 1, links: 1 }, ...areas, opening];
}

function CityCard({ city, onClose }: { city: MapCity; onClose: () => void }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  return (
    <section
      aria-label={`ISocs in ${city.name}`}
      className="absolute inset-x-3 bottom-3 z-20 flex max-h-[55%] flex-col overflow-hidden bg-surface text-fg shadow-xl md:inset-x-auto md:right-6 md:bottom-6 md:w-96"
    >
      <div className="flex items-center justify-between gap-4 border-b border-fg/15 py-2 pr-2 pl-4">
        <h2 className="type-heading-xs">{city.name}</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <ul className="overflow-y-auto overscroll-contain py-1">
        {city.isocs.map((isoc) => (
          <li key={isoc.slug}>
            <Link href={`/isoc/${isoc.slug}/`} prefetch={false} className="type-body-sm block px-4 py-2 hover:bg-page">
              {isoc.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function IsocMap({ cities, regions }: { cities: MapCity[]; regions: Region[] }) {
  const story = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const chapters = useRef<(HTMLDivElement | null)[]>([]);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const marker = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const pointer = useRef<[number, number] | null>(null);
  const latest = useRef<Frame | null>(null);
  const [hovered, setHovered] = useState<MapCity | null>(null);
  const [selected, setSelected] = useState<MapCity | null>(null);
  const [open, setOpen] = useState(false);
  const marked = hovered ?? selected;
  const markedRef = useRef(marked);
  const total = cities.reduce((sum, city) => sum + city.isocs.length, 0);
  const count = regions.length + 3;

  useEffect(() => {
    markedRef.current = marked;
  }, [marked]);

  function cityAt(x: number, y: number): MapCity | null {
    const frame = latest.current;
    if (!frame) return null;
    let best: MapCity | null = null;
    let reach = 22;
    for (const city of cities) {
      const [px, py] = project(frame, city.x, city.z);
      const distance = Math.hypot(px - x, py - y);
      if (distance < reach) [best, reach] = [city, distance];
    }
    return best;
  }

  useEffect(() => {
    const section = story.current;
    const surface = canvas.current;
    if (!section || !surface) return;
    const draw = createWorld(surface, cities);
    const views = viewsFor(cities, regions);
    const bySize = cities.map((city, index) => ({ city, index })).sort((a, b) => b.city.isocs.length - a.city.isocs.length);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let last = started;
    let position = 0;
    let chapter = 0;
    let visible = true;
    let request = 0;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    observer.observe(section);

    function placeLabels(frame: Frame, group: number, strength: number) {
      const taken: [number, number, number, number][] = [];
      const left = frame.width > frame.height ? frame.width * 0.46 : 0;
      const bottom = frame.width > frame.height ? frame.height : frame.height * 0.52;
      for (const { city, index } of bySize) {
        const label = labels.current[index];
        if (!label) continue;
        let show = group >= 0 && strength > 0.05 && Boolean(city.mask & (1 << group));
        if (show) {
          const [x, y] = project(frame, city.x, city.z);
          const box: [number, number, number, number] = [x + 10, y - 11, x + 18 + label.offsetWidth, y + 11];
          const clear = taken.every((other) => box[2] < other[0] || box[0] > other[2] || box[3] < other[1] || box[1] > other[3]);
          show = clear && x > left && box[2] < frame.width && y > 96 && y < bottom;
          if (show) {
            taken.push(box);
            label.style.transform = `translate(${x + 14}px, ${y}px) translateY(-50%)`;
          }
        }
        label.style.opacity = show ? String(strength) : "0";
      }
    }

    function placeMarker(frame: Frame) {
      const city = markedRef.current;
      for (const element of [marker.current, tip.current]) {
        if (!element || !city) continue;
        const [x, y] = project(frame, city.x, city.z);
        const flip = element === tip.current && x > frame.width - 300;
        element.style.transform = `translate(${flip ? x - 20 : x}px, ${y}px) translate(${element === tip.current ? (flip ? "-100%, -50%" : "20px, -50%") : "-50%, -50%"})`;
      }
    }

    function tick(now: number) {
      request = requestAnimationFrame(tick);
      // A frame can be stamped before the effect ran, which would push the position below zero.
      const delta = Math.min(0.1, Math.max(0, now - last) / 1000);
      last = now;
      if (!visible || !section) return;

      const box = section.getBoundingClientRect();
      const target = clamp(-box.top / Math.max(1, box.height - window.innerHeight)) * (count - 1);
      position = still ? target : position + (target - position) * (1 - Math.exp(-delta * 6));

      const index = Math.min(count - 2, Math.floor(position));
      const mix = smooth(0.18, 0.82, position - index);
      const frame = draw({
        from: views[index]!,
        to: views[index + 1]!,
        mix,
        time: still ? 0 : (now - started) / 1000,
        appear: still ? 1 : clamp((now - started - 500) / 2200),
      });
      latest.current = frame;

      // As the pinned view scrolls away, the map lags behind the page and the copy runs slightly ahead.
      const scrolled = Math.max(0, -surface!.parentElement!.getBoundingClientRect().top);
      if (fade.current) fade.current.style.opacity = clamp(scrolled / 200).toFixed(3);
      const passed = still ? 0 : scrolled;
      const lag = passed ? `0 ${(passed * 0.15).toFixed(1)}px` : "none";
      surface!.style.translate = lag;
      if (overlay.current) overlay.current.style.translate = lag;

      chapters.current.forEach((element, i) => {
        if (!element) return;
        // The opening title is also the closing one.
        const at = i === 0 && position > (count - 1) / 2 ? count - 1 : i;
        const strength = 1 - smooth(0.25, 0.5, Math.abs(position - at));
        element.style.opacity = strength.toFixed(3);
        element.style.visibility = strength > 0.01 ? "visible" : "hidden";
        element.style.translate = still ? "none" : `0 ${((1 - strength) * (at > position ? 24 : -24) - passed * 0.035).toFixed(1)}px`;
      });

      const nearest = Math.round(position);
      if (nearest !== chapter) {
        chapter = nearest;
        setSelected(null);
      }
      placeLabels(frame, views[nearest]!.group, 1 - smooth(0.2, 0.45, Math.abs(position - nearest)));
      placeMarker(frame);

      const mouse = pointer.current;
      const under = mouse ? cityAt(...mouse) : null;
      surface!.style.cursor = under ? "pointer" : "";
      setHovered(under);
    }
    request = requestAnimationFrame(tick);
    setOpen(true);

    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
    };
    // The data comes from the server once, so the world is built once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cities, regions]);

  const local = (event: React.PointerEvent | React.MouseEvent): [number, number] => {
    const box = event.currentTarget.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };

  const chapterClass = (index: number) =>
    `pointer-events-none absolute inset-0 flex items-end pb-6 lg:pb-14 ${index ? "invisible opacity-0" : ""}`;
  // In landscape the camera puts the map on the right, so the copy keeps to the left of it.
  const copy = "pointer-events-auto max-w-2xl max-lg:landscape:max-w-[46%] lg:max-w-[38rem]";

  return (
    <section ref={story} data-hero="dark" className="relative bg-night text-white [@media(scripting:none)]:!h-svh" style={{ height: `${count * 90}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvas}
          aria-hidden="true"
          onPointerMove={(event) => {
            if (event.pointerType === "mouse") pointer.current = local(event);
          }}
          onPointerLeave={() => {
            pointer.current = null;
          }}
          onClick={(event) => setSelected(cityAt(...local(event)))}
          className="absolute inset-0 h-full w-full transition-[clip-path] duration-[1600ms] ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none"
          style={{ clipPath: `circle(${open ? "150%" : "6px"} at 50% 50%)` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night from-25% to-transparent to-60% max-lg:landscape:bg-gradient-to-r max-lg:landscape:from-30% max-lg:landscape:to-65% lg:bg-gradient-to-r lg:from-15% lg:to-55%"
        />

        <div ref={overlay} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {cities.map((city, index) => (
            <span
              key={city.name}
              ref={(element) => {
                labels.current[index] = element;
              }}
              className="type-label absolute top-0 left-0 whitespace-nowrap opacity-0 [text-shadow:0_0_8px_var(--color-night)]"
            >
              {city.name}
            </span>
          ))}
          <div
            ref={marker}
            className={`absolute top-0 left-0 h-7 w-7 rounded-full border-2 border-white ${marked ? "" : "hidden"}`}
          />
          <div
            ref={tip}
            className={`absolute top-0 left-0 z-10 w-64 bg-page px-4 py-3 text-fg shadow-xl ${hovered && hovered !== selected ? "" : "hidden"}`}
          >
            {hovered && (
              <>
                <p className="type-heading-xxs">{hovered.name}</p>
                <ul className="mt-2 text-sm leading-snug">
                  {hovered.isocs.slice(0, 4).map((isoc) => (
                    <li key={isoc.slug} className="mt-1">
                      {isoc.name}
                    </li>
                  ))}
                </ul>
                {hovered.isocs.length > 4 && <p className="type-label mt-2">+{hovered.isocs.length - 4} more</p>}
              </>
            )}
          </div>
        </div>

        {/* Softens the bottom edge as the view leaves. Hidden while pinned, where it would dim the south of the map. */}
        <div
          ref={fade}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night to-transparent opacity-0"
        />

        <div
          ref={(element) => {
            chapters.current[0] = element;
          }}
          className={chapterClass(0)}
        >
          <div className="page-wrap">
            <div className={copy}>
              <h1 className="type-heading-xl -ml-[0.07em]">Empowering Muslim Students.</h1>
              <p className="type-body-md mt-5">
                {total} ISocs in {cities.length} towns and cities across the UK and Ireland.
              </p>
            </div>
          </div>
        </div>

        <div
          ref={(element) => {
            chapters.current[1] = element;
          }}
          className={chapterClass(1)}
        >
          <div className="page-wrap">
            <div className={copy}>
              <h2 className="type-heading-lg -ml-[0.07em]">One network.</h2>
              <p className="type-body-md mt-5">
                Over 110 Islamic Societies from universities and colleges across the UK and Ireland, united under one
                national body.
              </p>
            </div>
          </div>
        </div>

        {regions.map((region, group) => {
          const inside = cities.filter((city) => city.mask & (1 << group)).sort((a, b) => a.name.localeCompare(b.name));
          const isocs = inside.reduce((sum, city) => sum + city.isocs.length, 0);
          return (
            <div
              key={region.key}
              ref={(element) => {
                chapters.current[group + 2] = element;
              }}
              className={chapterClass(group + 2)}
            >
              <div className="page-wrap">
                <div className={copy}>
                  <h2 className="type-heading-lg -ml-[0.07em]">{region.label}</h2>
                  <p className="type-body-md mt-3">
                    {plural(isocs, "ISoc", "ISocs")} in {plural(inside.length, "town or city", "towns and cities")}.
                  </p>
                  {/* One swipeable row where the screen is small, so the buttons never climb over the map. */}
                  <ul className="strip mt-5 flex flex-wrap gap-2 compact:-mx-[var(--grid-margin)] compact:mt-4 compact:flex-nowrap compact:scroll-pl-[var(--grid-margin)] compact:overflow-x-auto compact:px-[var(--grid-margin)]">
                    {inside.map((city) => (
                      <li key={city.name} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelected(city)}
                          className="type-label compact:min-h-11 border border-white/40 px-3 py-2 transition-colors hover:bg-white hover:text-ink focus-visible:bg-white focus-visible:text-ink"
                        >
                          {city.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}

        {selected && <CityCard city={selected} onClose={() => setSelected(null)} />}
      </div>
    </section>
  );
}
