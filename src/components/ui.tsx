import Link from "next/link";
import type { ReactNode } from "react";
import { DriftImage } from "@/components/editorial";
import { Reveal } from "@/components/motion";

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

type ButtonLinkProps = {
  href: string;
  variant: "navy" | "ink" | "black" | "white" | "outline-ink" | "outline-white";
  children: ReactNode;
  /** Off-site link: opens in a new tab. */
  external?: boolean;
};

// Routes are not built yet, so prefetching would log 404s in the console.
export function ButtonLink({ href, variant, children, external = false }: ButtonLinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} prefetch={false} className={`btn btn-${variant}`}>
      {children}
    </Link>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} prefetch={false} className="arrow-link">
      {children}
      <ArrowIcon />
    </Link>
  );
}

/** Thin rule plus a section title. */
export function SectionHead({ children }: { children: ReactNode }) {
  return (
    <div className="mb-10 lg:mb-16">
      <div aria-hidden="true" className="rule" />
      <p className="type-heading-sm mt-4">{children}</p>
    </div>
  );
}

/**
 * Top of every inner page: a full-bleed photo under a dark wash, title and lede at the foot.
 * The header reads this section as dark (`data-hero`), so it switches to light text over it.
 */
export function PageIntro({
  title,
  children,
  image,
  actions,
}: {
  title: ReactNode;
  children: ReactNode;
  image: { src: string; position?: string };
  actions?: ReactNode;
}) {
  return (
    <section
      data-hero="dark"
      className="relative isolate mb-[var(--section-pad)] flex min-h-[88svh] flex-col justify-end overflow-hidden bg-navy text-white lg:min-h-svh"
    >
      <DriftImage src={image.src} position={image.position} sizes="100vw" priority />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.82),rgb(0_0_0/0.3)_55%,rgb(0_0_0/0.4))]"
      />
      <div className="page-wrap relative z-10 pt-[calc(var(--nav-height)+3.75rem)] pb-12 lg:pb-16">
        <Reveal>
          <h1 className="type-heading-xl uppercase">{title}</h1>
        </Reveal>
        <Reveal delay={150}>
          <p className="type-body-md mt-6 max-w-[40ch] lg:mt-8">{children}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </Reveal>
      </div>
    </section>
  );
}
