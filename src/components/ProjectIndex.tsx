"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui";

type Project = { label: string; href: string; image: string };

/**
 * Oversized project names beside one picture. The name crossing the middle of the screen is
 * full strength and its picture shows; the others are dimmed. Hover and focus do the same.
 */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const item of list.current?.children ?? []) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrap grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-[var(--grid-gap)]">
      <div aria-hidden="true" className="relative hidden aspect-[3/4] w-60 overflow-hidden bg-surface lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:block lg:self-start">
        {projects.map((project, index) => (
          <Image
            key={project.href}
            src={project.image}
            alt=""
            fill
            sizes="240px"
            className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="flex flex-col gap-6">
        <h2 className="text-base leading-tight tracking-[-0.04em] md:text-lg lg:text-right lg:text-[1.75rem]">Explore FOSIS Projects</h2>
        <ul ref={list} className="@container lg:text-right">
          {projects.map((project, index) => (
            <li key={project.href} data-index={index}>
              <Link
                href={project.href}
                prefetch={false}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                // 17cqi keeps the longest word, "Islamophobia", inside the column.
                className={`block py-[0.15em] text-[length:min(9vw,3.75rem)] lg:text-[length:min(17cqi,11.25rem)] leading-none tracking-[-0.07em] text-balance transition-colors duration-300 compact:text-fg [@media(hover:none)]:text-fg [@media(scripting:none)]:text-fg ${index === active ? "text-fg" : "text-fg/45"}`}
              >
                {project.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="lg:self-end">
          <ButtonLink href="/join-team-fosis/" variant="navy">
            Explore Our Projects
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
