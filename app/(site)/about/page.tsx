import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FOUNDERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "Neura Recruitment Consultancy helps growing businesses hire properly. Recruiters who now design hiring processes small firms can run, with deep experience in health & safety and construction.",
};

export default function AboutPage() {
  return (
    <>
      <Section className="pt-28 sm:pt-32" blueprint>
        <SectionHeader
          eyebrow="About Neura"
          title="Recruiters who now help businesses hire better"
          description="We started in recruitment. We still know how to run a search. The work that lasts is teaching a growing business how to hire well — and leaving them with a process they can run."
        />
      </Section>

      <Section secondary>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl font-semibold text-text-light sm:text-3xl">Our Story</h3>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
              <p>
                Great businesses are built by great people. Hiring should be
                thoughtful, consistent, and aligned with how the business actually
                works — not a scramble every time someone leaves.
              </p>
              <p>
                Neura was built because too many small firms hire by guesswork: a job
                board, a few chats, a decision made in a hurry. We take the time to
                understand how you hire today, then design something you can run
                again. Our background is hands-on recruitment. Our depth is health
                &amp; safety and construction. We work with growing businesses across
                the UK.
              </p>
              <p>
                We can still support a live search when you need it. The point of the
                work is a hiring process that still works after we leave.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/about-team.webp"
              alt="Hiring consultation meeting"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-bg-secondary/60 p-8 sm:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Mission
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-light">
              To help growing businesses stop hiring by guesswork — with a process
              that works, and support to run it.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-bg-secondary/60 p-8 sm:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Vision
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-light">
              To be the hiring expert in the corner of small UK businesses: practical,
              plain-speaking, and useful long after a role is filled.
            </p>
          </div>
        </div>
      </Section>

      <Section secondary>
        {/* Desktop: photo | text | photo — Mobile: text on top, photos side by side below */}
        <div className="lg:grid lg:grid-cols-[1fr_2fr_1fr] lg:items-center lg:gap-12">

          {/* Leadership text — centred on mobile, middle column on desktop */}
          <div className="text-center lg:order-2">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Founders
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-text-light sm:text-3xl">
              Leadership Team
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
              Built on relationships, trust, and long-term thinking, we lead Neura —
              Deividas Grigas and James Cox. With over five years in recruitment,
              we bring a consultancy-first approach to hiring, helping businesses hire
              with confidence and leave with a process they can run.
            </p>
          </div>

          {/* Photos row — side by side on mobile, individual columns on desktop */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:contents lg:mt-0">

            <div className="mx-auto w-full max-w-[280px] lg:order-1">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/deividas-grigas.png"
                  alt="Deividas Grigas"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 45vw, 280px"
                />
              </div>
              <p className="mt-4 text-center text-lg font-semibold text-text-light">
                Deividas Grigas
              </p>
              <p className="mt-1 text-center text-sm text-accent">Co-Founder</p>
              <p className="mt-1 text-center">
                <a
                  href={FOUNDERS.deividas.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </p>
              <p className="mt-1 text-center">
                <a
                  href={FOUNDERS.deividas.phoneHref}
                  className="text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  {FOUNDERS.deividas.phone}
                </a>
              </p>
            </div>

          <div className="mx-auto w-full max-w-[280px] lg:order-3">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/james-cox-headshot.png"
                alt="James Cox"
                fill
                className="object-cover object-center"
                sizes="280px"
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-text-light">
              James Cox
            </p>
            <p className="mt-1 text-center text-sm text-accent">Co-Founder</p>
            <p className="mt-1 text-center">
              <a
                href={FOUNDERS.james.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary transition-colors hover:text-accent"
              >
                LinkedIn
              </a>
            </p>
            <p className="mt-1 text-center">
              <a
                href={FOUNDERS.james.phoneHref}
                className="text-sm text-text-secondary transition-colors hover:text-accent"
              >
                {FOUNDERS.james.phone}
              </a>
            </p>
          </div>

          </div>{/* end photos row */}
        </div>
        <div className="mt-12 text-center">
          <Button href="/contact">Book a call</Button>
        </div>
      </Section>
    </>
  );
}
