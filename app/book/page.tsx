import { BookingForm } from "@/components/forms/BookingForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Book Appointment",
  description:
    "Book a consultation, yoga, meditation, or sound healing session with preferred date and time.",
  path: "/book",
});

export default function BookPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Book Appointment"
        title="Reserve your session"
        description="Choose consultation, yoga, meditation, or sound healing. We will confirm your preferred date and time."
        align="center"
      />
      <FadeIn>
        <Card hover={false} className="mx-auto max-w-3xl">
          <BookingForm />
        </Card>
      </FadeIn>
    </Section>
  );
}
