import { Accordion } from "@/components/ui/Accordion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { faqs } from "@/lib/data/faq";
import { createMetadata, faqJsonLd, JsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about classes, experience level, online sessions, payments, and booking.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="FAQ"
        title="Answers before you begin"
        description="Everything you need to know about joining Transform with Yoga."
        align="center"
      />
      <div className="mx-auto max-w-3xl">
        <Accordion items={faqs} />
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </Section>
  );
}
