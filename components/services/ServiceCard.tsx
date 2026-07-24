import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/shared/FadeIn";
import { IconByName } from "@/components/shared/IconByName";
import type { Service } from "@/lib/data/services";
import Image from "next/image";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <FadeIn delay={index * 0.04}>
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative h-44 w-full">
          <Image
            src={service.image}
            alt={`${service.title} session`}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 33vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <IconByName name={service.icon} className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{service.shortDescription}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-muted">
            {service.benefits.slice(0, 3).map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3">
            <Button href={`/services/${service.slug}`} variant="outline" size="sm">
              Details
            </Button>
            <Button href="/book" size="sm">
              Book
            </Button>
          </div>
        </div>
      </Card>
    </FadeIn>
  );
}
