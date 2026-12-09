"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type IsocLogo = { src: string; name: string };

type Tile = {
  size: string;
  /** Starting centre in % of the section: around the statement when wide, above and below it when narrow. */
  wide: [number, number];
  narrow?: [number, number];
  /** Pixels per second on each axis. */
  velocity: [number, number];
};

/** Tiles without a `narrow` start are left out on narrow screens. */
const TILES: Tile[] = [
  { size: "lg:w-24", wide: [10, 15], narrow: [16, 8], velocity: [78, 62] },
  { size: "lg:w-20", wide: [57, 8], narrow: [50, 13], velocity: [-66, 74] },
  { size: "lg:w-28", wide: [81, 11], narrow: [83, 7], velocity: [-72, 58] },
  { size: "lg:w-24", wide: [8, 36], velocity: [64, -70] },
  { size: "lg:w-24", wide: [92, 40], velocity: [-80, -60] },
  { size: "lg:w-20", wide: [11, 70], velocity: [70, 68] },
  { size: "lg:w-28", wide: [90, 68], velocity: [-60, 76] },
  { size: "lg:w-28", wide: [33, 90], narrow: [27, 91], velocity: [74, -66] },
  { size: "lg:w-20", wide: [70, 87], narrow: [73, 93], velocity: [-68, -72] },
];

/** Narrow screens have less room, so tiles travel slower. */
const NARROW_PACE = 0.6;

/** Mixes the alphabetical pool. Every logo gets a turn if the pool size is not a multiple of it. */
const STRIDE = 37;

const pick = (logos: IsocLogo[], turn: number) => logos[(turn * STRIDE) % logos.length]!;

/**
 * Tiles that cross the section like a DVD screensaver, showing a new ISoc each time they hit an edge.
 * Holds on hover; still when motion is reduced.
 */
export function IsocLogoCloud({ logos }: { logos: IsocLogo[] }) {
  const [shown, setShown] = useState(() => TILES.map((_, slot) => pick(logos, slot)));
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wide = window.matchMedia("(min-width: 75rem)");
    const items = Array.from(element.children) as HTMLElement[];
    const tiles = TILES.map(({ velocity: [dx, dy] }) => ({ x: Number.NaN, y: Number.NaN, dx, dy }));
    let turn = TILES.length;
    let frame = 0;
    let last = 0;
    let held = false;

    const showNext = (slot: number) => {
      const logo = pick(logos, turn);
      turn += 1;
      const preload = new window.Image();
      preload.src = logo.src;
      preload.decode().then(
        () => {
          setShown((current) => current.map((item, index) => (index === slot ? logo : item)));
          items[slot]?.firstElementChild?.animate([{ transform: "scale(0.7)" }, { transform: "none" }], {
            duration: 400,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          });
        },
        () => {},
      );
    };

    const move = (now: number) => {
      // Capped so a backgrounded tab does not make the tiles jump.
      const seconds = held ? 0 : (Math.min(now - last, 50) / 1000) * (wide.matches ? 1 : NARROW_PACE);
      last = now;
      items.forEach((item, slot) => {
        if (!item.offsetParent) return;
        const tile = tiles[slot]!;
        // Where the stylesheet puts the tile; `-translate-1/2` centres it on that point.
        const homeX = item.offsetLeft - item.offsetWidth / 2;
        const homeY = item.offsetTop - item.offsetHeight / 2;
        const maxX = element.clientWidth - item.offsetWidth;
        const maxY = element.clientHeight - item.offsetHeight;
        const x = (Number.isNaN(tile.x) ? homeX : tile.x) + tile.dx * seconds;
        const y = (Number.isNaN(tile.y) ? homeY : tile.y) + tile.dy * seconds;
        const hitX = (x <= 0 && tile.dx < 0) || (x >= maxX && tile.dx > 0);
        const hitY = (y <= 0 && tile.dy < 0) || (y >= maxY && tile.dy > 0);
        if (hitX) tile.dx = -tile.dx;
        if (hitY) tile.dy = -tile.dy;
        tile.x = Math.min(Math.max(x, 0), maxX);
        tile.y = Math.min(Math.max(y, 0), maxY);
        item.style.transform = `translate(${tile.x - homeX}px, ${tile.y - homeY}px)`;
        if (hitX || hitY) showNext(slot);
      });
      frame = window.requestAnimationFrame(move);
    };

    const observer = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      if (!entry?.isIntersecting) return;
      last = performance.now();
      frame = window.requestAnimationFrame(move);
    });
    observer.observe(element);

    const hold = () => (held = true);
    const release = () => (held = false);
    element.addEventListener("pointerover", hold);
    element.addEventListener("pointerout", release);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      element.removeEventListener("pointerover", hold);
      element.removeEventListener("pointerout", release);
      items.forEach((item) => (item.style.transform = ""));
    };
  }, [logos]);

  return (
    <ul ref={list} className="absolute inset-0">
      {TILES.map(({ size, wide, narrow, velocity }, slot) => {
        const logo = shown[slot]!;
        const [x, y] = narrow ?? wide;
        const position = { "--x": `${x}%`, "--y": `${y}%`, "--wide-x": `${wide[0]}%`, "--wide-y": `${wide[1]}%` };
        return (
          <li
            key={velocity.join()}
            className={`absolute top-(--y) left-(--x) aspect-square w-14 -translate-1/2 lg:top-(--wide-y) lg:left-(--wide-x) ${size} ${narrow ? "" : "max-lg:hidden"}`}
            style={position as React.CSSProperties}
          >
            <div className="h-full overflow-hidden bg-white p-2">
              <Image src={logo.src} alt={logo.name} width={150} height={150} unoptimized className="h-full w-full object-contain" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
