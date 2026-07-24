import { FadeIn } from "@/components/shared/FadeIn";
import { IconByName } from "@/components/shared/IconByName";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { getServiceBySlug, services } from "@/lib/data/services";
import { createMetadata } from "@/lib/seo";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-2">
        <FadeIn>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
            <Image
              src={service.image}
              alt={`${service.title} practice`}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <IconByName name={service.icon} className="h-6 w-6" />
          </div>
          <SectionHeader title={service.title} description={service.description} />
          <h3 className="text-lg font-semibold text-foreground">Benefits</h3>
          <ul className="mt-3 space-y-2 text-muted">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {benefit}
              </li>
            ))}
          </ul>
          <Button href="/book" className="mt-8" size="lg">
            Book this service
          </Button>
        </FadeIn>
      </div>
    </Section>
  );
}
