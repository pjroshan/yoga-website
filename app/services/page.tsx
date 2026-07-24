import { ServiceCard } from "@/components/services/ServiceCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { services } from "@/lib/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Therapeutic yoga, online classes, meditation, Ayurveda, sound healing, Reiki, prenatal and postnatal yoga, and lifestyle coaching.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Services"
        title="Premium wellness offerings"
        description="Choose the support that fits your goals—from therapeutic care to restorative group practices."
        align="center"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ServiceCard key={service.slug} service={service} index={index} />
        ))}
      </div>
    </Section>
  );
}
