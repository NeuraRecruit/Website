"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Section, SectionHeader } from "@/components/ui/Section";
import { fadeUp, staggerContainer } from "@/lib/motion";

const stats = [
  { value: 24, suffix: "h", label: "Response Time" },
  { value: 100, suffix: "+", label: "Hires Supported" },
  { value: 95, suffix: "%", label: "Retention" },
];

export function TrustedAcrossConstruction() {
  return (
    <Section blueprint secondary>
      <SectionHeader
        eyebrow="Grounded in real hiring"
        title="Recruitment experience, used to fix how you hire"
        description="Our background is hands-on recruitment. We know what actually works with people, and we use that to build processes small businesses can run. Deep experience in health & safety and construction."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <AnimatedCounter {...stat} />
          </motion.div>
        ))}
        <motion.div variants={fadeUp}>
          <div className="rounded-2xl border border-border bg-bg-secondary/50 p-6 text-center backdrop-blur-sm sm:p-8">
            <p className="text-3xl font-semibold tracking-tight text-text-light sm:text-4xl lg:text-5xl">
              UK-Wide
            </p>
            <p className="mt-2 text-sm text-text-secondary sm:text-base">Coverage</p>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
