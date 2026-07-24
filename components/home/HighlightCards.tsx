import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/shared/FadeIn";
import { IconByName } from "@/components/shared/IconByName";
import { services } from "@/lib/data/services";

const highlightSlugs = [
  "therapeutic-yoga",
  "ayurveda-consultation",
  "meditation",
  "sound-healing",
  "reiki-healing",
];

export function HighlightCards() {
  const items = services.filter((s) => highlightSlugs.includes(s.slug));

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {items.map((service, index) => (
        <FadeIn key={service.slug} delay={index * 0.05}>
          <Card className="flex h-full flex-col">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <IconByName name={service.icon} className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {service.shortDescription}
            </p>
            <Button
              href={`/services/${service.slug}`}
              variant="ghost"
              size="sm"
              className="mt-4 justify-start px-0 text-primary hover:bg-transparent"
            >
              Learn more
            </Button>
          </Card>
        </FadeIn>
      ))}
    </div>
  );
}
