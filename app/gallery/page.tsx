import { MasonryGrid } from "@/components/gallery/MasonryGrid";
import { Section, SectionHeader } from "@/components/ui/Section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Gallery",
  description:
    "Moments from yoga sessions, meditation, sound healing, events, nourishing food, and nature.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Gallery"
        title="A glimpse into our practice"
        description="Browse sessions, events, and the calm atmospheres that shape Transform with Yoga."
        align="center"
      />
      <MasonryGrid />
    </Section>
  );
}
