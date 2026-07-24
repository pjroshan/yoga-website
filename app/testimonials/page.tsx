import { TestimonialCarousel } from "@/components/testimonials/TestimonialCarousel";
import { FadeIn } from "@/components/shared/FadeIn";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { testimonials } from "@/lib/data/testimonials";
import { createMetadata } from "@/lib/seo";
import { Star } from "lucide-react";

export const metadata = createMetadata({
  title: "Testimonials",
  description:
    "Client reviews for Transform with Yoga — therapeutic yoga, Ayurveda, meditation, and healing sessions.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Testimonials"
        title="Stories of calm, relief, and renewal"
        description="Google-style reviews from people who trusted us with their wellness journey."
        align="center"
      />
      <FadeIn>
        <TestimonialCarousel />
      </FadeIn>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {testimonials.map((item) => (
          <Card key={item.id} hover={false}>
            <div className="mb-3 flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
              ))}
            </div>
            <p className="text-foreground leading-relaxed">“{item.text}”</p>
            <p className="mt-4 font-semibold text-foreground">{item.name}</p>
            <p className="text-sm text-muted">
              {item.role} · {item.date}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
