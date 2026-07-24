import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data/site";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for may have moved. Return home or book a session with{" "}
        {siteConfig.name}.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Go home</Button>
        <Button href="/book" variant="outline">
          Book now
        </Button>
      </div>
      <p className="mt-8 text-sm text-muted">
        Need help?{" "}
        <Link href="/contact" className="text-primary hover:underline">
          Contact us
        </Link>
      </p>
    </div>
  );
}
