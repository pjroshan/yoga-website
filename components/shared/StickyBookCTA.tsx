"use client";

import { Button } from "@/components/ui/Button";
import { usePathname } from "next/navigation";

export function StickyBookCTA() {
  const pathname = usePathname();
  if (pathname === "/book") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <Button href="/book" className="w-full" size="lg">
        Book Appointment
      </Button>
    </div>
  );
}
