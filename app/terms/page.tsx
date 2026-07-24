import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/lib/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Section>
      <SectionHeader
        title="Terms of Service"
        description="Guidelines for using this website and our services."
      />
      <div className="prose-blog max-w-3xl space-y-4 text-muted">
        <p>
          By using the {siteConfig.name} website, you agree to use the content for personal,
          non-commercial informational purposes. Wellness guidance offered here is complementary
          and does not replace professional medical care.
        </p>
        <p>
          Class and consultation bookings are subject to confirmation, availability, and studio
          policies. Please share relevant health information so sessions can be adapted safely.
        </p>
        <p>
          This starter terms page should be customized with your cancellation, payment, and
          liability policies before public launch.
        </p>
      </div>
    </Section>
  );
}
