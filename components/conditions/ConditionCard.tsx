import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/shared/FadeIn";
import type { Condition } from "@/lib/data/conditions";
import Image from "next/image";

export function ConditionCard({
  condition,
  index = 0,
}: {
  condition: Condition;
  index?: number;
}) {
  return (
    <FadeIn delay={index * 0.03}>
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative h-36 w-full">
          <Image
            src={condition.illustration}
            alt={`${condition.title} wellness support`}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 25vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-foreground">{condition.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
            {condition.summary}
          </p>
          <Button href={`/conditions/${condition.slug}`} variant="outline" size="sm" className="mt-4">
            Learn More
          </Button>
        </div>
      </Card>
    </FadeIn>
  );
}
