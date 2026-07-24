import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { conditions, getConditionBySlug } from "@/lib/data/conditions";
import { getServiceBySlug } from "@/lib/data/services";
import { createMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return conditions.map((condition) => ({ slug: condition.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);
  if (!condition) return {};
  return createMetadata({
    title: condition.title,
    description: condition.summary,
    path: `/conditions/${condition.slug}`,
  });
}

export default async function ConditionDetailPage({ params }: Props) {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);
  if (!condition) notFound();

  const related = condition.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-2">
        <FadeIn>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border">
            <Image
              src={condition.illustration}
              alt={`${condition.title} care`}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <SectionHeader title={condition.title} description={condition.description} />
          <h3 className="text-lg font-semibold text-foreground">Our approach</h3>
          <ul className="mt-3 space-y-2 text-muted">
            {condition.approach.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <Button href="/book" className="mt-8" size="lg">
            Book a consultation
          </Button>
        </FadeIn>
      </div>

      {related.length > 0 ? (
        <div className="mt-14">
          <h3 className="mb-4 text-xl font-semibold text-foreground">Related services</h3>
          <ul className="flex flex-wrap gap-3">
            {related.map((service) =>
              service ? (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ) : null
            )}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
