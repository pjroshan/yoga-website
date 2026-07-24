import { ContactForm } from "@/components/forms/ContactForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { photos } from "@/lib/data/images";
import { siteConfig } from "@/lib/data/site";
import { createMetadata } from "@/lib/seo";
import { InstagramIcon, YoutubeIcon } from "@/components/shared/SocialIcons";
import { Mail, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Reach Transform with Yoga by phone, email, WhatsApp, Instagram, or YouTube. Send a message or visit our studio.",
  path: "/contact",
});

const channels = [
  {
    label: "Phone",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
    icon: Phone,
  },
  {
    label: "Email",
    value: siteConfig.contact.email,
    href: siteConfig.contact.emailHref,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "Chat with us",
    href: siteConfig.contact.whatsapp,
    icon: MessageCircle,
  },
  {
    label: "Instagram",
    value: "@transformwithyoga",
    href: siteConfig.social.instagram,
    icon: InstagramIcon,
  },
  {
    label: "YouTube",
    value: "Transform with Yoga",
    href: siteConfig.social.youtube,
    icon: YoutubeIcon,
  },
];

export default function ContactPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Contact"
        title="We would love to hear from you"
        description="Ask a question, request class details, or begin your consultation journey."
        align="center"
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <FadeIn>
          <Card hover={false} className="h-full">
            <h2 className="text-xl font-semibold text-foreground">Send a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="space-y-5">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:border-primary"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{channel.label}</span>
                    <span className="font-medium text-foreground">{channel.value}</span>
                  </span>
                </a>
              );
            })}

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[16/9]">
                <Image
                  src={photos.map}
                  alt="Map-style aerial view representing the studio location area"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-foreground">Studio location</p>
                <p className="text-sm text-muted">{siteConfig.contact.address}</p>
                <p className="mt-2 text-xs text-muted">
                  Replace this placeholder with your Google Maps embed when ready.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
