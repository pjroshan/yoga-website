import { ConditionCard } from "@/components/conditions/ConditionCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { conditions } from "@/lib/data/conditions";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Conditions Treated",
  description:
    "Support for back pain, neck pain, PCOS, hormonal imbalance, diabetes, stress, anxiety, sleep, joint pain, digestion, and women's health.",
  path: "/conditions",
});

export default function ConditionsPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Conditions Treated"
        title="Care tailored to what your body needs"
        description="Explore how therapeutic yoga and Ayurvedic lifestyle support can complement your wellness journey."
        align="center"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {conditions.map((condition, index) => (
          <ConditionCard key={condition.slug} condition={condition} index={index} />
        ))}
      </div>
    </Section>
  );
}
