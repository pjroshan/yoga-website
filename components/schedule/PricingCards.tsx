import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/shared/FadeIn";
import { pricingPackages } from "@/lib/data/schedule";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function PricingCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {pricingPackages.map((pkg, index) => (
        <FadeIn key={pkg.id} delay={index * 0.06}>
          <Card
            className={cn(
              "flex h-full flex-col",
              pkg.highlighted && "border-primary ring-1 ring-primary/30"
            )}
          >
            {pkg.highlighted ? (
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                Most popular
              </p>
            ) : null}
            <h3 className="text-xl font-semibold text-foreground">{pkg.name}</h3>
            <p className="mt-2 text-sm text-muted">{pkg.description}</p>
            <p className="mt-5">
              <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
              <span className="text-sm text-muted">{pkg.period}</span>
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button href="/book" className="mt-8 w-full" variant={pkg.highlighted ? "primary" : "outline"}>
              Book Now
            </Button>
          </Card>
        </FadeIn>
      ))}
    </div>
  );
}
