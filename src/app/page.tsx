import Image from "next/image";
import Link from "next/link";
import { ContactCard } from "@/components/ContactCard";
import { FaqSection } from "@/components/FaqSection";
import { IsocMapHero } from "@/components/isoc-map/IsocMapHero";
import { Reveal } from "@/components/motion";
import { ProjectIndex } from "@/components/ProjectIndex";
import { ToneStage } from "@/components/ToneStage";
import { IsocLogoCloud } from "@/components/IsocLogoCloud";
import { ISOCS } from "@/lib/isocs";
import { ButtonLink } from "@/components/ui";
import { ARTICLES, formatArticleDate } from "@/lib/articles";

const FEATURES = [
  {
    title: "FOSIS Events",
    description: "Over 100 national and regional events a year, from conferences to socials and camps.",
    href: "/events/",
    cta: "View Events",
    image: "/images/home/crowd.jpg",
    external: false,
  },
  {
    title: "IHSAAN",
    description: "A grassroots network helping Muslim students and graduates move from university into work.",
    href: "https://ihsaan.network",
    cta: "Explore IHSAAN",
    image: "/images/home/ihsaan-careers.jpg",
    external: true,
  },
  {
    title: "Islamic Resources",
    description: "Guides, companion reads and spiritual resources for Muslim students.",
    href: "/islamic-resources/",
    cta: "Explore Resources",
    image: "/images/home/seminar.jpg",
    external: false,
  },
  {
    title: "Islamophobia Training",
    description: "Interactive awareness training for Student Union leaders, sabbatical officers and university staff.",
    href: "/book-islamophobia-training/",
    cta: "Book Training",
    image: "/images/home/brothers.jpg",
    external: false,
  },
];

const PROJECTS = [
  { label: "IHSAAN Careers", href: "/ihsaan-careers/", image: "/images/home/ihsaan-careers.jpg" },
  { label: "ISoc Essentials", href: "/isoc-essentials/", image: "/images/home/seminar.jpg" },
  { label: "FOSIS Services", href: "/fosis-services/", image: "/images/home/conference.jpg" },
  { label: "FOSIS Report", href: "/fosis-report/", image: "/images/articles/new-face-of-islamophobia.jpg" },
  { label: "Islamic Resources", href: "/islamic-resources/", image: "/images/home/lecture-hall.jpg" },
  { label: "Sabbatical Officer Network", href: "/sabbatical-officer-network/", image: "/images/home/brothers.jpg" },
  { label: "Book Islamophobia Training", href: "/book-islamophobia-training/", image: "/images/articles/power-protest-generation.jpg" },
  { label: "Events", href: "/events/", image: "/images/home/crowd.jpg" },
];

const ISOC_LOGOS = ISOCS.flatMap(({ logo, name }) => (logo ? [{ src: logo, name }] : []));

type Feature = (typeof FEATURES)[number];

/** Photo above, copy below. Its one link covers the whole card. */
function FeatureCard({ title, description, href, cta, image, external }: Feature) {
  const link = {
    className:
      "mt-auto flex min-h-14 items-center gap-3 border border-white px-8 py-4 text-sm font-semibold uppercase transition-colors duration-300 after:absolute after:inset-0 group-hover:bg-white group-hover:text-ink focus-visible:bg-white focus-visible:text-ink motion-reduce:transition-none compact:min-h-12 compact:w-full compact:justify-center compact:px-5 compact:py-3",
    children: cta,
  };
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden bg-night-surface">
        <Image
          src={image}
          alt=""
          role="presentation"
          fill
          sizes="(min-width: 1200px) 35rem, (min-width: 680px) 50vw, 82vw"
          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      <h2 className="type-heading-xs mt-5">{title}</h2>
      <div className="mt-3 flex flex-1 flex-col items-start gap-5">
        <p className="type-body-sm max-w-[44ch]">{description}</p>
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" {...link} />
        ) : (
          <Link href={href} prefetch={false} {...link} />
        )}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main id="main-content" data-page="home" tabIndex={-1} className="outline-none">
      <IsocMapHero />

      <ToneStage>
        <div data-tone="night" className="bg-night pt-12 pb-16 text-white compact:pt-20 lg:pt-20 lg:pb-40">
          <ul className="strip mx-auto grid w-full max-w-[72rem] grid-cols-2 gap-x-6 gap-y-12 px-8 lg:gap-y-16 compact:flex compact:scroll-pl-[var(--grid-margin)] compact:gap-4 compact:overflow-x-auto compact:overflow-y-hidden compact:px-[var(--grid-margin)]">
            {FEATURES.map((feature, index) => (
              <li key={feature.title} className="compact:w-[82%] compact:shrink-0 compact:md:w-[46%]">
                <Reveal className="h-full" delay={(index % 2) * 100}>
                  <FeatureCard {...feature} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <section data-tone="night" className="relative overflow-hidden bg-night py-40 text-white compact:py-24 lg:flex lg:min-h-[56rem] lg:items-center">
          <div className="page-wrap pointer-events-none relative z-10 flex flex-col items-center text-center">
            <div className="pointer-events-auto relative isolate flex flex-col items-center">
              {/* Dims the logos as they pass behind the words. */}
              <div aria-hidden="true" className="tone-halo absolute -inset-16 -z-10 blur-2xl" />
              <h2 className="type-heading-lg max-w-[15ch]">
                Over 110 Islamic Societies, <span className="opacity-65">united under one national body.</span>
              </h2>
              <p className="type-body-md mt-8 max-w-[40ch]">From universities and colleges across the UK and Ireland.</p>
              <div className="mt-8 flex w-full flex-wrap justify-center gap-3">
                <ButtonLink href="/find-your-isoc/" variant="white">
                  Find Your ISoc
                </ButtonLink>
                <ButtonLink href="/isoc-affiliations/" variant="outline-white">
                  Affiliate Your ISoc
                </ButtonLink>
              </div>
            </div>
          </div>
          <IsocLogoCloud logos={ISOC_LOGOS} />
        </section>

        <section data-tone="page" className="section bg-page">
          <ProjectIndex projects={PROJECTS} />
        </section>

        <section className="section section-flush bg-page">
          <div className="page-wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="type-heading-lg -ml-[0.1em]">News &amp; Updates</h2>
              <ButtonLink href="/articles/" variant="navy">
                View all articles
              </ButtonLink>
            </div>
            <div className="strip mt-10 grid grid-cols-3 grid-rows-[auto_auto_auto_auto] gap-x-6 lg:mt-14 compact:-mx-[var(--grid-margin)] compact:mt-8 compact:flex compact:scroll-pl-[var(--grid-margin)] compact:gap-4 compact:overflow-x-auto compact:px-[var(--grid-margin)]">
              {ARTICLES.slice(0, 3).map((article) => (
                <article key={article.href} className="group relative row-span-4 grid grid-rows-subgrid compact:flex compact:w-[82%] compact:shrink-0 compact:flex-col compact:md:w-[46%]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface compact:aspect-[3/2]">
                    {article.image && (
                      <Image
                        src={article.image}
                        alt=""
                        role="presentation"
                        fill
                        sizes="(min-width: 680px) 33vw, 82vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <h3 className="type-heading-xs mt-5">
                    <Link href={article.href} prefetch={false} className="after:absolute after:inset-0">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="type-body-sm mt-3 line-clamp-3">{article.excerpt}</p>
                  <p className="type-meta mt-4 flex gap-4">
                    <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                    <span>{article.readTime}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />

        <section className="section section-flush bg-page">
          <div className="page-wrap grid gap-10 lg:grid-cols-12 lg:gap-x-[var(--grid-gap)]">
            <h2 className="type-heading-lg -ml-[0.1em] lg:col-span-7">Have a question or want to work with us?</h2>
            <ContactCard className="lg:col-span-5 lg:justify-between" />
          </div>
        </section>
      </ToneStage>
    </main>
  );
}
