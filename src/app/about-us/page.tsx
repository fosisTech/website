import type { Metadata } from "next";
import Image from "next/image";
import { DriftImage, Monogram, stagger } from "@/components/editorial";
import { CountUp, Reveal, Strip } from "@/components/motion";
import { ButtonLink, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about-us/" },
};

type Person = { role: string; name: string; photo?: string; initials?: string; email?: string };

const VALUES = [
  {
    title: "Development",
    body: "Training and resources that equip students to excel in their careers and communities.",
    image: "/images/home/ihsaan-careers.jpg",
  },
  {
    title: "Unity",
    body: "Bridging ISocs from every corner of the UK into one powerful, unified network.",
    image: "/images/home/brothers.jpg",
  },
  {
    title: "Advocacy",
    body: "Speaking up for Muslim students at every level, from campus to Parliament.",
    image: "/images/home/conference.jpg",
  },
];

const NEC: Person[] = [
  { role: "President", name: "Sohaib Saleem", photo: "/images/about/president.jpg" },
  { role: "General Secretary", name: "Lujain Yasser", photo: "/images/about/general-secretary.jpg" },
  { role: "Vice President, Student Affairs", name: "Rahma Hegy", photo: "/images/about/vp-student-affairs.jpg" },
  { role: "Vice President, Higher Education", name: "Ehtesham Al Hoque", photo: "/images/about/vp-higher-education.jpg" },
  { role: "Head of Media and Comms", name: "Ali Budhwani", photo: "/images/about/head-media-comms.jpg" },
  { role: "Head of Operations", name: "Umer Javed", initials: "UJ" },
  { role: "Head of IHSAAN", name: "Samir Sidat", initials: "SS" },
  { role: "Head of Finance", name: "S Ismail", initials: "SI" },
];

const CHAIRS: Person[] = [
  { role: "London Chair", name: "Idrees Mahmood", initials: "LC", email: "london.chair@fosis.org.uk" },
  { role: "South Chair", name: "Nazia Miah", initials: "SC", email: "south.chair@fosis.org.uk" },
  { role: "Midlands Chair", name: "Lubna Al Tadmuri", photo: "/images/about/midlands-chair.jpg", email: "midlands.chair@fosis.org.uk" },
  { role: "North Chair", name: "Murshed Ali", initials: "MA", email: "North.Chair@fosis.org.uk" },
  { role: "Wales and West Chair", name: "Adnan Qureshi", initials: "AQ", email: "Wales.chair@fosis.org.uk" },
  { role: "Scotland Chair", name: "Raiyan", initials: "R", email: "scotland.chair@fosis.org.uk" },
  { role: "Ireland Chair", name: "Muhammad Zubair", initials: "MZ", email: "Ireland.chair@fosis.org.uk" },
];

function Portrait({ person }: { person: Person }) {
  return (
    <li className="w-[68vw] shrink-0 md:w-[22rem]">
      <div className="relative aspect-[4/5] overflow-hidden bg-navy-mid">
        {person.photo ? (
          <Image
            src={person.photo}
            alt=""
            role="presentation"
            fill
            sizes="(min-width: 680px) 352px, 68vw"
            className="object-cover object-top transition-transform duration-700 ease-[var(--ease-hero)] hover:scale-105"
          />
        ) : (
          <Monogram className="type-heading-xl !bg-white !text-navy">{person.initials}</Monogram>
        )}
      </div>
      <p className="type-heading-xxs mt-5">{person.role}</p>
      <p className="type-body-md mt-1">{person.name}</p>
    </li>
  );
}

export default function AboutUs() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <PageIntro title="About FOSIS" image={{ src: "/images/home/lecture-hall.jpg" }}>
        The Federation of Student Islamic Societies, the national voice for Muslim students across the UK &amp; Ireland
        since 1963.
      </PageIntro>

      <section className="section section-flush bg-page">
        <div className="page-wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-[var(--grid-gap)]">
          <Reveal kind="wipe" className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3] lg:aspect-[4/5]">
              <DriftImage src="/images/home/seminar.jpg" sizes="(min-width: 1200px) 50vw, 100vw" />
            </div>
            <p className="absolute right-0 bottom-0 bg-navy p-5 text-white lg:p-8">
              <CountUp to={60} suffix="+" className="type-heading-lg block" />
              <span className="type-heading-xs mt-2 block">Years of Impact</span>
            </p>
          </Reveal>
          <Reveal className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            <h2 className="type-heading-lg">Serving Muslim Students Since 1963</h2>
            <p className="type-body-md max-w-[40ch]">
              FOSIS was founded in 1963 with a single purpose: to unite Muslim students across the United Kingdom and
              ensure their voice was heard. Over six decades later, we remain the UK’s largest Muslim student
              organisation, connecting over 150 Islamic Societies and representing more than 350,000 students.
            </p>
            <div>
              <ButtonLink href="/fosis-history/" variant="outline-ink">
                FOSIS History
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="page-wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-[var(--grid-gap)]">
          <Reveal className="flex flex-col gap-8 lg:col-span-5">
            <h2 className="type-heading-lg text-balance">A Legacy of Leadership</h2>
            <p className="type-body-md max-w-[40ch]">
              From the very first national gathering of Muslim students in 1963, FOSIS has shaped the landscape of
              student Islamic life. We have championed the right to pray on campus, fought Islamophobia at every level,
              and built the frameworks that empower ISoc leaders to run thriving communities.
            </p>
            <p className="type-heading-xs max-w-[24ch]">
              Every generation of Muslim students has left its mark on FOSIS, and FOSIS has left its mark on every
              generation of Muslim students.
            </p>
            <div>
              <ButtonLink href="/contact-us/" variant="navy">
                Get Involved
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal kind="wipe" className="relative lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3] lg:aspect-[4/5]">
              <DriftImage src="/images/home/crowd.jpg" sizes="(min-width: 1200px) 50vw, 100vw" />
            </div>
            <p className="absolute bottom-0 left-0 bg-navy p-5 text-white lg:p-8">
              <CountUp to={150} suffix="+" className="type-heading-lg block" />
              <span className="type-heading-xs mt-2 block">ISocs Affiliated</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-flush bg-surface">
        <div className="page-wrap">
          <Reveal>
            <h2 className="type-heading-lg">Our Core Values</h2>
          </Reveal>
        </div>
        <Reveal as="ul" kind="stagger" className="mt-12 grid lg:mt-20 lg:grid-cols-3">
          {VALUES.map((value, index) => (
            <li
              key={value.title}
              style={stagger(index)}
              className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-ink text-white lg:min-h-[42rem]"
            >
              <Image
                src={value.image}
                alt=""
                role="presentation"
                fill
                sizes="(min-width: 1200px) 33vw, 100vw"
                className="-z-20 object-cover transition-transform duration-[1.4s] ease-[var(--ease-hero)] group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.88),rgb(0_0_0/0.3)_55%,rgb(0_0_0/0.05))]"
              />
              <div className="p-6 lg:p-10">
                <div aria-hidden="true" className="mb-6 h-[3px] w-14 bg-white transition-[width] duration-700 ease-[var(--ease-hero)] group-hover:w-full" />
                <h3 className="type-heading-sm">{value.title}</h3>
                <p className="type-body-md mt-4 max-w-[28ch]">{value.body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      <section className="section overflow-hidden bg-navy text-white">
        <div className="page-wrap">
          <Reveal className="mb-12 lg:mb-20">
            <h2 className="type-heading-lg">National Executive Committee</h2>
            <p className="type-body-md mt-8 max-w-[40ch]">The elected student leaders who shape FOSIS’s national direction.</p>
          </Reveal>
          <Strip label="National Executive Committee" tone="white">
            {NEC.map((person) => (
              <Portrait key={person.role} person={person} />
            ))}
          </Strip>
        </div>
      </section>

      <section className="section section-flush bg-navy text-white">
        <div className="page-wrap">
          <Reveal>
            <h2 className="type-heading-lg">Regional Chairs</h2>
            <p className="type-body-md mt-8 max-w-[40ch]">
              Seven regional leads connecting FOSIS to ISocs across the UK &amp; Ireland.
            </p>
          </Reveal>
          <Reveal as="ul" kind="stagger" className="mt-12 grid grid-cols-2 gap-x-[var(--grid-gap)] gap-y-12 md:grid-cols-3 lg:mt-20 lg:grid-cols-4">
            {CHAIRS.map((person, index) => (
              <li key={person.role} style={stagger(index)} className="border-t border-white/40 pt-6">
                <div className="relative aspect-square overflow-hidden bg-navy-mid">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt=""
                      role="presentation"
                      fill
                      sizes="(min-width: 1200px) 288px, (min-width: 680px) 30vw, 45vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <Monogram className="type-heading-lg !bg-navy-mid !text-white">{person.initials}</Monogram>
                  )}
                </div>
                <p className="type-heading-xxs mt-5">{person.role}</p>
                <p className="type-body-md mt-1">{person.name}</p>
                <a href={`mailto:${person.email}`} className="type-body-sm mt-3 inline-block break-all underline underline-offset-4">
                  {person.email}
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
