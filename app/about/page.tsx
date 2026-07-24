import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { photos } from "@/lib/data/images";
import { siteConfig } from "@/lib/data/site";
import { createMetadata } from "@/lib/seo";
import Image from "next/image";

export const metadata = createMetadata({
  title: "About",
  description: `Professional profile of ${siteConfig.owner.name} — Ayurvedic doctor, yoga therapist, meditation guide, sound healer, and Reiki practitioner.`,
  path: "/about",
});

const pillars = [
  {
    title: "Mission",
    text: "To help people heal naturally through therapeutic yoga, Ayurveda, and mindful practices that honor the whole person.",
  },
  {
    title: "Vision",
    text: "A community where premium, accessible wellness care restores balance in body, mind, and everyday life.",
  },
  {
    title: "Treatment Philosophy",
    text: "Care should be personalized, evidence-informed, and compassionate—addressing root patterns, not only symptoms.",
  },
  {
    title: "Experience",
    text: "Years of guiding clients through pain relief, hormonal balance, stress recovery, pregnancy support, and lifestyle transformation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
              <Image
                key={photos.about}
                src={photos.about}
                alt={`Portrait of ${siteConfig.owner.name}`}
                fill
                className="object-cover object-[center_15%]"
                sizes="(max-width:1024px) 100vw, 50vw"
                priority
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <SectionHeader
              eyebrow="About"
              title={siteConfig.owner.name}
              description={siteConfig.owner.title}
            />
            <p className="text-muted leading-relaxed">{siteConfig.owner.bio}</p>
            <ul className="mt-6 space-y-2 text-foreground">
              <li className="font-medium">BAMS</li>
              <li className="font-medium">MSc Yoga</li>
              <li className="font-medium">Certified Sound Healer</li>
              <li className="font-medium">Certified Reiki Healer</li>
            </ul>
            <Button href="/book" className="mt-8">
              Book a Consultation
            </Button>
          </FadeIn>
        </div>
      </Section>

      <Section surface>
        <SectionHeader
          eyebrow="Approach"
          title="A calm, clinical, and compassionate path to wellness"
          description="Every session is grounded in classical wisdom and modern therapeutic care."
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {pillars.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05}>
              <article className="h-full rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{item.text}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
