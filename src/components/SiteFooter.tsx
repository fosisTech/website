import Link from "next/link";
import { Logo } from "@/components/Logo";
import { NewsletterBand } from "@/components/NewsletterBand";
import { SocialIcon } from "@/components/SocialIcon";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FOOTER_COLUMNS, FOOTER_SOCIALS } from "@/lib/nav";

const linkClass = "type-body-sm inline-block py-2 underline-offset-4 lg:py-0 hover:underline";

/** Closes the page on the theme ground: the newsletter signup, then the brand beside the grouped links, then the legal line and theme button. */
export function SiteFooter() {
  return (
    <footer className="bg-page text-fg">
      <div className="page-wrap">
        <NewsletterBand />

        <div className="grid gap-10 border-t border-fg/20 py-10 lg:grid-cols-12 lg:gap-x-[var(--grid-gap)] lg:py-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-5">
              <Link href="/" aria-label="FOSIS home" className="shrink-0">
                <Logo className="h-16" />
              </Link>
              <p className="type-heading-xs max-w-[24ch]">
                The Federation of Student Islamic Societies
              </p>
            </div>
            <p className="type-body-sm mt-5">Representing 350,000 Muslim Students Nationwide</p>
            <p className="type-label mt-1">Est. 1963</p>
          </div>

          <div className="grid grid-cols-2 gap-x-[1.5rem] gap-y-10 md:grid-cols-4 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className="type-label">{column.heading}</h2>
                <ul className="mt-3 flex flex-col lg:mt-5 lg:gap-3">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} prefetch={false} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2 className="type-label">Stay Connected</h2>
              <ul className="mt-3 flex flex-col lg:mt-5 lg:gap-3">
                {FOOTER_SOCIALS.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      aria-label={social.ariaLabel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} inline-flex items-center gap-3`}
                    >
                      <SocialIcon name={social.icon} />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid gap-4 border-t border-fg/20 py-6 type-body-sm lg:grid-cols-12 lg:items-center lg:gap-x-[var(--grid-gap)]">
          <p className="lg:col-span-5">
            © {new Date().getFullYear()} FOSIS. All rights reserved. Made by{" "}
            <a
              href="https://mikhailwijanarko.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              @mikhailbuilds
            </a>
          </p>
          <div className="flex items-start md:justify-end lg:col-span-7">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
