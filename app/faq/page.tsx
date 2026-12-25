import { FAQ, PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { FaqPageJsonLd } from "@/lib/seo/json-ld";
import { Container, Section } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";

const [title, description] = PAGE_META.faq;
export const metadata = buildPageMetadata(title, description, "/faq");

export default function FaqPage() {
  return (
    <>
      <FaqPageJsonLd />
      <Section>
        <Container size="narrow">
          <h1 className="mb-12 text-4xl font-bold tracking-tight md:text-6xl">
            Frequently asked questions.
          </h1>
          <FaqAccordion items={FAQ} />
        </Container>
      </Section>
    </>
  );
}