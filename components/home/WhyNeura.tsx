"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { fadeUp } from "@/lib/motion";

const pillars = [
  {
    title: "A process you can run",
    description:
      "We build the hiring setup your managers can follow without you in every interview. Scorecards, ads, interviews, decisions — written down and usable.",
  },
  {
    title: "Clarity before you hire",
    description:
      "We start with how you hire today. You see where time, money and good people are being lost, then we design what should replace it.",
  },
  {
    title: "An expert in your corner",
    description:
      "Built for owner-managed firms of roughly 5 to 100 staff, without an in-house talent team. Our background is hands-on recruitment, with deep experience in health & safety and construction.",
  },
];

export function WhyNeura() {
  return (
    <Section secondary>
      <div className="mb-10 sm:mb-14">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Who it is for
        </p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-text-light sm:text-4xl lg:text-5xl">
          Growing businesses that need to hire well, not guess
        </h2>
      </div>

      <div className="space-y-16 sm:space-y-24">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-16"
          >
            <div className="flex-1">
              <span className="text-sm font-medium text-accent/60">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-text-light sm:text-3xl lg:text-4xl">
                {pillar.title}
              </h3>
            </div>
            <p className="flex-1 text-base leading-relaxed text-text-secondary sm:text-lg">
              {pillar.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
