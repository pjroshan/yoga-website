import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { navLinks, siteConfig } from "@/lib/data/site";
import { InstagramIcon, YoutubeIcon } from "@/components/shared/SocialIcons";
import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src="/images/logo.svg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="font-bold text-foreground">{siteConfig.name}</span>
          </Link>
          <p className="text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
          <p className="text-sm text-muted">
            {siteConfig.owner.name} · {siteConfig.owner.credentials}
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
            Quick Links
          </h2>
          <ul className="space-y-2">
            {navLinks.slice(0, 6).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
            Connect
          </h2>
          <ul className="space-y-3 text-sm text-muted">
            <li>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 hover:text-primary"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.emailHref}
                className="inline-flex items-center gap-2 hover:text-primary"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex gap-3 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-xl border border-border bg-card p-2 hover:text-primary"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="rounded-xl border border-border bg-card p-2 hover:text-primary"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
            Newsletter
          </h2>
          <p className="mb-4 text-sm text-muted">
            Gentle wellness tips, class updates, and Ayurvedic insights.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
