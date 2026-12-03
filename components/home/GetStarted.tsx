"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { fadeUp } from "@/lib/motion";

export function GetStarted() {
  return (
    <Section secondary blueprint id="get-started" className="!pt-12 sm:!pt-14">
      <SectionHeader
        eyebrow="The problem"
        title="Most small businesses hire by guesswork"
        description="Word of mouth. A paid job board. A few unstructured interviews. Then the owner spends weeks chasing it, or lives with a mis-hire. There is no process to run next time."
        align="center"
      />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="mx-auto max-w-xl text-center"
      >
        <p className="text-base leading-relaxed text-text-secondary">
          We fix how you hire. You leave with a system you can use again, not a one-off
          placement and a blank sheet of paper.
        </p>
        <div className="mt-8">
          <Button href="/contact" size="lg">
            Book a call
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
