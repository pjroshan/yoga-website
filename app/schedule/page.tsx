import { PricingCards } from "@/components/schedule/PricingCards";
import { Timetable } from "@/components/schedule/Timetable";
import { Section, SectionHeader } from "@/components/ui/Section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Schedule & Pricing",
  description:
    "Weekly yoga, meditation, and sound healing timetable with flexible membership packages.",
  path: "/schedule",
});

export default function SchedulePage() {
  return (
    <>
      <Section>
        <SectionHeader
          eyebrow="Class Schedule"
          title="Weekly timetable"
          description="Join in-studio, online, or hybrid sessions throughout the week."
          align="center"
        />
        <Timetable />
      </Section>
      <Section surface>
        <SectionHeader
          eyebrow="Pricing"
          title="Choose your wellness package"
          description="Simple memberships with clear inclusions and Book Now options."
          align="center"
        />
        <PricingCards />
      </Section>
    </>
  );
}
