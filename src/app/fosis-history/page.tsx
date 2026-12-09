import type { Metadata } from "next";
import Image from "next/image";
import { DriftImage, Monogram, ReadMore, ScrollWords, stagger } from "@/components/editorial";
import { CountUp, Reveal, Strip } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
import history from "@/content/history.json";

export const metadata: Metadata = {
  title: "FOSIS History",
  description:
    "From a single room in Birmingham in 1963 to a national movement of 350,000 students: the story of the Federation of Student Islamic Societies.",
  alternates: { canonical: "/fosis-history/" },
};

const FOUNDING_SOCIETIES = [
  "University of Birmingham",
  "University of Bristol",
  "Trinity College Dublin",
  "Imperial College London",
  "University of Leeds",
  "London Islamic Circle",
  "Muslim Student Society UK",
  "University of Oxford",
  "SOAS, London",
  "Sheffield Islamic Circle",
  "Wolverhampton Malayan Teachers College",
];

const LEGACY = [
  {
    year: "1960",
    name: "Muslim Students Society UK & Eire (MSS)",
    body: "Co-founded by Ahmad Totonji. The first organised attempt to unify Muslim students across Britain and Ireland, and the direct precursor to FOSIS.",
  },
  {
    year: "1963",
    name: "Muslim Students Association, USA & Canada (MSA)",
    body: "Co-founded at the University of Illinois in January 1963 by Ahmad Totonji and 70 students. Now the largest Muslim student organisation in North America, with chapters at over 600 universities.",
  },
  {
    year: "1969",
    name: "International Islamic Federation of Student Organizations (IIFSO)",
    body: "Formally established in Aachen, Germany. Rooted in a 1966 initiative at the University of Ibadan, Nigeria. FOSIS’s founding generation, especially Totonji, helped shape this global federation spanning five continents.",
  },
  {
    year: "1996",
    name: "Forum of European Muslim Youth and Student Organisations (FEMYSO)",
    body: "Co-founded in Leicester by FOSIS and 18 other organisations from 11 countries, following a 1995 preparatory meeting in Sweden. Now 32 member organisations across 22 European countries, headquartered in Brussels.",
  },
];

const NETWORK = ["FOSIS, UK & Ireland · Est. 1963", "MSA, USA & Canada · Est. 1963", "IIFSO, Global · Est. 1969", "FEMYSO, Europe · Est. 1996"];

const MISSION = [
  {
    title: "Representation",
    body: "The voice of 350,000+ Muslim students in policy, politics, and public life, from campus prayer rooms to Parliament.",
  },
  {
    title: "Knowledge",
    body: "The ISoc Essentials Hub, six decades of institutional knowledge, codified and made accessible to every ISoc in the country.",
  },
  {
    title: "Leadership",
    body: "Annual conferences, training programmes, and regional committees developing the next generation of Muslim leaders in Britain.",
  },
  {
    title: "Community",
    body: "From blood drives to food banks, FOSIS unites Muslim students in service to the wider British community, on every campus in the land.",
  },
];

const CHAPTER_TONES = ["bg-navy text-white", "bg-navy-mid text-white", "bg-surface text-fg"];
const PERSON_TONES = ["bg-navy", "bg-navy-mid", "bg-ink"];

const TIMELINE_MEDIA: Record<string, string> = {
  "FOSIS Celebrates Half a Century": "/images/home/lecture-hall.jpg",
  "350,000 Students. One Voice.": "/images/home/brothers.jpg",
};

/** The year shown large on a timeline card, taken from the entry's own date line. */
function yearOf(date: string) {
  const part = date.split("·").pop() ?? date;
  return part.match(/\d{4}s?/)?.[0] ?? date.replace("◆", "").trim();
}

/** The date line without the diamond glyph, and only when the year alone does not already say it. */
function dateLine(date: string, year: string) {
  const clean = date.replace("◆", "").trim();
  return clean === year ? null : clean;
}

export default function FosisHistory() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <section data-hero="dark" className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-navy text-white lg:min-h-svh">
        <DriftImage src="/images/home/conference.jpg" sizes="100vw" priority />
        <div aria-hidden="true" className="absolute inset-0 bg-navy/80" />
        <p
          aria-hidden="true"
          className="type-heading-xl absolute top-[calc(var(--nav-height)+1rem)] right-[var(--grid-margin)] !text-[34vw] leading-none text-white/15 lg:!text-[24vw]"
        >
          <CountUp to={1963} plain />
        </p>
        <div className="page-wrap relative z-10 pt-[calc(var(--nav-height)+3.75rem)] pb-12 lg:pb-16">
          <Reveal>
            <h1 className="type-heading-xl uppercase">Our Story</h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="type-body-md mt-6 max-w-[40ch] lg:mt-8">
              From a single room in Birmingham to a national movement spanning 350,000 students, six decades of service,
              scholarship, and sacrifice.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-page">
        <div className="page-wrap">
          <Reveal>
            <h2 className="type-heading-lg max-w-[18ch]">A Meeting that Changed Muslim Student Life in Britain</h2>
          </Reveal>
          <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-[var(--grid-gap)]">
            <Reveal className="lg:col-span-5">
              <p className="type-body-md">
                In July 1963, representatives from eleven Islamic societies gathered in the Cadbury Room at the
                University of Birmingham. What they agreed to that day would shape Muslim student life in the UK and
                Ireland for generations.
              </p>
              <ReadMore label="Read the full story" className="mt-8">
                <div className="flex flex-col gap-6">
                  <p className="type-body-md">
                    The need was clear: Muslim students across British and Irish universities were isolated, lacking a
                    unified voice and the resources to practise their faith on campus and represent their interests
                    nationally. Individual Islamic societies existed, but they operated alone. A national body was long
                    overdue.
                  </p>
                  <p className="type-body-md">
                    At that meeting, the Federation of Islamic Student Societies, FOISS, was formally established, later
                    renamed the Federation of Student Islamic Societies (FOSIS). The organisation was built on a
                    conviction that Muslim students, united, could be a force for good on every campus in the country.
                  </p>
                  <p className="type-body-md">
                    In the early 1960s, FOSIS was the only support group that many young Muslims in the UK and Ireland
                    could look to for support and advice. The eleven founding societies represented the entirety of
                    organised Muslim student life in Britain at the time.
                  </p>
                </div>
              </ReadMore>
            </Reveal>
            <Reveal kind="wipe" className="lg:col-span-6 lg:col-start-7">
              <blockquote className="bg-navy p-6 text-white lg:p-12">
                <ScrollWords className="type-heading-sm">
                  “Who are we? And what do we want? We agreed on wanting to know our religion, a shared desire for service
                  to our faith.”
                </ScrollWords>
                <footer className="type-label mt-8">The Cadbury Room · University of Birmingham · July 1963</footer>
              </blockquote>
            </Reveal>
          </div>
          <Reveal className="mt-20 lg:mt-32">
            <h3 className="type-heading-md">The 11 founding member societies</h3>
          </Reveal>
          <Reveal as="ul" kind="stagger" className="mt-8 grid grid-cols-2 gap-x-[var(--grid-gap)] lg:mt-12 lg:grid-cols-4">
            {FOUNDING_SOCIETIES.map((society, index) => (
              <li key={society} style={stagger(index)} className="type-heading-xxs border-t border-fg py-5 lg:py-8">
                {society}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section overflow-hidden bg-surface">
        <div className="page-wrap">
          <Reveal className="mb-12 lg:mb-20">
            <h2 className="type-heading-lg">The FOSIS Timeline</h2>
          </Reveal>
          <Strip label="The FOSIS Timeline">
            {history.timeline.map((entry) => {
              const year = yearOf(entry.date);
              const line = dateLine(entry.date, year);
              const media = TIMELINE_MEDIA[entry.title];
              return (
                <li
                  key={`${entry.date}-${entry.title}`}
                  className="flex w-[82vw] shrink-0 flex-col bg-page md:w-[27rem]"
                >
                  {media && (
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image src={media} alt="" role="presentation" fill sizes="(min-width: 680px) 432px, 82vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
                    <p className="type-heading-lg">{year}</p>
                    {line && <p className="type-label">{line}</p>}
                    <h3 className="type-heading-xs">{entry.title}</h3>
                    <p className="type-body-sm text-pretty">{entry.body}</p>
                  </div>
                </li>
              );
            })}
          </Strip>
        </div>
      </section>

      <section className="section bg-page">
        <div className="page-wrap">
          <Reveal className="mb-12 lg:mb-20">
            <h2 className="type-heading-lg max-w-[16ch]">Chapters that Shaped History</h2>
            <p className="type-body-md mt-6 max-w-[40ch]">
              From hosting world leaders to launching landmark campaigns, the moments that defined FOSIS.
            </p>
          </Reveal>
          <ol className="flex flex-col gap-6 pb-12">
            {history.chapters.map((chapter, index) => (
              <li
                key={chapter.title}
                style={{ top: `calc(var(--nav-height) + ${index * 0.75}rem)` }}
                className={`sticky flex min-h-[24rem] flex-col justify-between gap-8 p-6 lg:min-h-[26rem] lg:flex-row lg:gap-[var(--grid-gap)] lg:p-12 ${CHAPTER_TONES[index % 3]}`}
              >
                <div className="lg:w-1/2">
                  <h3 className="type-heading-md break-words max-md:!text-[1.875rem]">{chapter.title}</h3>
                  <p className="type-label mt-4">{chapter.date}</p>
                </div>
                <p className="type-body-md lg:w-5/12 lg:self-end">{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="page-wrap">
          <Reveal className="mb-12 lg:mb-20">
            <h2 className="type-heading-lg max-w-[14ch]">People Who Built FOSIS</h2>
          </Reveal>
          <Reveal as="ul" kind="stagger" className="grid gap-12 lg:grid-cols-3 lg:gap-x-[var(--grid-gap)]">
            {history.people.map((person, index) => (
              <li key={person.name} style={stagger(index)} className="flex flex-col">
                <div className={`aspect-square text-white ${PERSON_TONES[index % 3]}`}>
                  <Monogram className="type-heading-xl !bg-transparent !text-[inherit] lg:!text-[9rem]">{person.initials}</Monogram>
                </div>
                <h3 className="type-heading-sm mt-6">{person.name}</h3>
                <p className="type-label mt-3">{person.role}</p>
                <ReadMore label="Read more" className="mt-6">
                  <p className="type-body-sm">{person.body}</p>
                </ReadMore>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section overflow-hidden bg-navy text-white">
        <div className="page-wrap">
          <Reveal>
            <h2 className="type-heading-lg max-w-[16ch]">Born in Britain, Built for the World</h2>
          </Reveal>
          <Reveal kind="draw" className="mt-12 lg:mt-20">
            <svg aria-hidden="true" viewBox="0 0 1000 12" preserveAspectRatio="none" className="block h-3 w-full">
              <path d="M0 6H1000" pathLength="1" stroke="currentColor" strokeWidth="12" vectorEffect="non-scaling-stroke" fill="none" />
            </svg>
          </Reveal>
          <Reveal as="ol" kind="stagger" className="grid gap-x-[var(--grid-gap)] gap-y-12 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {LEGACY.map((item, index) => (
              <li key={item.year} style={stagger(index)}>
                <p className="type-heading-md">{item.year}</p>
                <h3 className="type-heading-xxs mt-4">{item.name}</h3>
                <p className="type-body-sm mt-3">{item.body}</p>
              </li>
            ))}
          </Reveal>
          <Reveal className="mt-20 lg:mt-32">
            <h3 className="type-heading-md max-w-[16ch]">A Network That Spans the Globe</h3>
            <p className="type-body-md mt-6 max-w-[44ch]">
              The generation that founded FOSIS in 1963 didn’t just build a national body, they seeded a worldwide
              network of Muslim student organisations that today represents millions of students across every
              continent.
            </p>
            <ul className="type-heading-xs mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/40 pt-6">
              {NETWORK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-page">
        <div className="page-wrap">
          <Reveal>
            <h2 className="type-heading-lg max-w-[14ch]">The Mission Continues</h2>
          </Reveal>
          <blockquote className="mt-12 lg:mt-20">
            <ScrollWords className="type-heading-lg max-w-[18ch]">
              “Empowering students through the words of Allah to enrich society.”
            </ScrollWords>
            <footer className="type-label mt-6">FOSIS Vision, unchanged since 1963</footer>
          </blockquote>
          <Reveal as="ul" kind="stagger" className="mt-16 grid gap-x-[var(--grid-gap)] md:grid-cols-2 lg:mt-28 lg:grid-cols-4">
            {MISSION.map((item, index) => (
              <li key={item.title} style={stagger(index)} className="border-t-[3px] border-fg py-6">
                <h3 className="type-heading-sm">{item.title}</h3>
                <p className="type-body-sm mt-3">{item.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="page-wrap grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-x-[var(--grid-gap)]">
          <Reveal className="lg:col-span-7">
            <h2 className="type-heading-xl max-w-[12ch]">Be Part of the Next Chapter</h2>
            <p className="type-body-md mt-8 max-w-[44ch]">
              Sixty years in, the mission is the same. If you lead an ISoc, or aspire to, you are the living continuation
              of this legacy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/isoc-essentials/" variant="white">
                Explore ISoc Essentials
              </ButtonLink>
              <ButtonLink href="/about-us/" variant="outline-white">
                About FOSIS
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal kind="wipe" className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
              <Image
                src="/images/home/seminar.jpg"
                alt=""
                role="presentation"
                fill
                sizes="(min-width: 1200px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
