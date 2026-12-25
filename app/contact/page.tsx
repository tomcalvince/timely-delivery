import Link from "next/link";
import { PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { ContactCards } from "@/components/site/contact-cards";
import { LinkButton } from "@/components/ui/link-button";

const [title, description] = PAGE_META.contact;
export const metadata = buildPageMetadata(title, description, "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to our logistics team."
        lead="A question about fulfilment, warehousing, delivery coverage or COD? We will help you find the next step."
      />
      <Section variant="muted">
        <Container size="wide">
          <ContactCards />
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="max-w-xl text-lg text-muted-foreground">
              For pricing or a new arrangement, use the quote form so we can collect the
              details we need.
            </p>
            <LinkButton href="/quote" size="lg" className="rounded-full">
              Request a quote
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}