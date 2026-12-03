import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { CandidateJourney } from "@/components/home/CandidateJourney";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Hiring process audit, recruitment system build, interview training, and hands-on hiring support for small businesses. Deep experience in health & safety and construction.",
};

const pillars = [
  {
    title: "Hiring process audit",
    who: "For owners who know hiring is messy but cannot see where.",
    outcome: "A clear picture of how you hire today, and where time, money and good people are being lost.",
    included:
      "Review of ads, interviews, decisions and onboarding. Practical recommendations you can act on.",
  },
  {
    title: "Recruitment system build",
    who: "For businesses that hire more than once a year and need a setup that lasts.",
    outcome: "A done-for-you hiring system your team can run without starting from scratch each time.",
    included:
      "Role scorecards, job ad templates, sourcing channels, structured interview kits, scoring, offer workflow, and a lightweight tracker — documented.",
  },
  {
    title: "Process design and training",
    who: "For managers who interview but have never been shown how to do it consistently.",
    outcome: "Your people can run structured interviews and a repeatable process after we leave.",
    included: "Playbooks, interview practice, and a handover so the process sticks.",
  },
  {
    title: "Hands-on hiring support",
    who: "For when a live role still needs filling while the process is being built.",
    outcome: "We run or co-run a search or shortlist so hiring does not stall.",
    included:
      "Flexible support on live roles. This is our recruitment capability, as a supporting service — not the lead offer.",
  },
  {
    title: "Specialist sector support",
    who: "For firms hiring in health & safety and construction.",
    outcome: "Role definitions, qualification checks and sourcing in niche talent pools, from people who know the market.",
    included:
      "CDM and compliance awareness, NEBOSH/IOSH context, and realistic expectations on pay and availability.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-28 sm:pt-32" blueprint>
        <SectionHeader
          eyebrow="Services"
          title="We fix how you hire"
          description="Audit, then build, then optional support. Built for owner-managed and small businesses hiring without an in-house talent team."
        />
      </Section>

      <Section secondary>
        <div className="grid gap-6 sm:grid-cols-2">
          {pillars.map((item) => (
            <Card key={item.title} hover>
              <h3 className="text-xl font-semibold text-text-light">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {item.outcome}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                <span className="font-medium text-text-light">Who it is for. </span>
                {item.who}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                <span className="font-medium text-text-light">What is included. </span>
                {item.included}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <CandidateJourney />

      <Section id="enquiry">
        <SectionHeader
          eyebrow="Get in touch"
          title="Tell us how you hire today"
          description="Book a call. We will listen to how hiring works in your business and tell you honestly whether we can help."
        />
        <div className="mx-auto max-w-2xl">
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
