import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export function Card({
  className,
  hover = true,
  ...props
}: HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]",
        hover && "transition-transform duration-300 hover:-translate-y-1",
        className
      )}
      {...props}
    />
  );
}
