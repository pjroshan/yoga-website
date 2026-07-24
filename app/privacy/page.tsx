import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/lib/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Section>
      <SectionHeader
        title="Privacy Policy"
        description="How we collect, use, and protect your information."
      />
      <div className="prose-blog max-w-3xl space-y-4 text-muted">
        <p>
          {siteConfig.name} respects your privacy. Information submitted through contact,
          booking, and newsletter forms is used only to respond to your inquiry, schedule
          sessions, or send requested updates.
        </p>
        <p>
          We do not sell personal data. Form submissions are processed via Formspree according
          to their security practices when configured. You may request access or deletion of
          your information by emailing {siteConfig.contact.email}.
        </p>
        <p>
          This page is a starter policy for launch and should be reviewed by legal counsel for
          your jurisdiction before production use.
        </p>
      </div>
    </Section>
  );
}
