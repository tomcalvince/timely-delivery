import { PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/site/section";
import { TrackForm } from "@/components/site/stub-forms";

const [title, description] = PAGE_META.track;
export const metadata = buildPageMetadata(title, description, "/track");

export default function TrackPage() {
  return (
    <Section className="pb-24">
      <Container size="narrow" className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Track your shipment.</h1>
        <p className="text-lg text-muted-foreground">
          Enter the tracking or reference number from the sender or the Timely team to see the
          latest available update.
        </p>
        <TrackForm />
      </Container>
    </Section>
  );
}