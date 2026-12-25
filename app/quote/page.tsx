import { PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { QuoteForm } from "@/components/site/quote-form";

const [title, description] = PAGE_META.quote;
export const metadata = buildPageMetadata(title, description, "/quote");

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Request a tailored logistics quote."
        lead="Tell us what you sell, how orders reach you, how much stock you hold and where your customers are. We review your requirements and prepare a proposal."
      />
      <Section className="pt-0 pb-24">
        <Container size="narrow">
          <QuoteForm />
        </Container>
      </Section>
    </>
  );
}