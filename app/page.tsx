import { HighlightCards } from "@/components/home/HighlightCards";
import { Hero } from "@/components/home/Hero";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { photos } from "@/lib/data/images";
import { siteConfig } from "@/lib/data/site";
import { createMetadata } from "@/lib/seo";
import { TestimonialCarousel } from "@/components/testimonials/TestimonialCarousel";
import Image from "next/image";

export const metadata = createMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section surface>
        <SectionHeader
          eyebrow="Signature offerings"
          title="Holistic care for body, mind, and spirit"
          description="Explore the five pillars of Transform with Yoga—designed for lasting wellness, not quick fixes."
          align="center"
        />
        <HighlightCards />
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
              <Image
                key={photos.about}
                src={photos.about}
                alt={`Portrait of ${siteConfig.owner.name}`}
                fill
                priority
                className="object-cover object-[center_15%]"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <SectionHeader
              eyebrow="About"
              title={`Meet ${siteConfig.owner.name}`}
              description={siteConfig.owner.bio}
            />
            <div className="mb-6 rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-soft)]">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Qualifications
              </p>
              <ul className="mt-3 space-y-2 text-foreground">
                <li>BAMS — Bachelor of Ayurvedic Medicine & Surgery</li>
                <li>MSc Yoga</li>
                <li>Certified Sound Healer</li>
                <li>Certified Reiki Healer</li>
              </ul>
            </div>
            <Button href="/about">Learn more about Dr. Harsha</Button>
          </FadeIn>
        </div>
      </Section>

      <Section surface>
        <SectionHeader
          eyebrow="Testimonials"
          title="Trusted by people seeking calm and healing"
          description="Google-style reviews from clients who found relief through therapeutic yoga and holistic care."
          align="center"
        />
        <FadeIn>
          <TestimonialCarousel />
        </FadeIn>
        <div className="mt-8 text-center">
          <Button href="/testimonials" variant="outline">
            Read all testimonials
          </Button>
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground shadow-[var(--shadow-soft)] sm:px-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Begin your healing journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/90">
            Book a consultation or join a class. Heal naturally. Move mindfully. Live fully.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/book" variant="secondary" size="lg">
              Book Consultation
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
