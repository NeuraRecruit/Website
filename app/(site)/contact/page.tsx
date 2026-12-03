import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { Section, SectionHeader } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a call with Neura Recruitment Consultancy. Tell us how you hire today and we will get back to you.",
};

export default function ContactPage() {
  return (
    <Section className="min-h-[80vh] pt-28 sm:pt-32" blueprint>
      <div className="mx-auto w-full max-w-2xl">
        <SectionHeader
          eyebrow="Contact"
          title="Tell us how you hire today"
          description="Book a call. Share how hiring works in your business — or drop us a line below and we will get back to you."
          align="center"
          className="mb-8 sm:mb-10"
        />

        <ContactSection />
      </div>
    </Section>
  );
}
