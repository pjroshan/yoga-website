import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type SiteLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  onClick?: () => void;
};

/** Brand logo — includes the Transform with Yoga wordmark in the artwork. */
export function SiteLogo({
  className,
  imageClassName,
  priority = false,
  onClick,
}: SiteLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src="/images/logo.jpg"
        alt={siteConfig.name}
        width={220}
        height={220}
        priority={priority}
        className={cn(
          "h-14 w-14 rounded-2xl object-cover object-center shadow-sm sm:h-16 sm:w-16",
          imageClassName
        )}
      />
    </Link>
  );
}
